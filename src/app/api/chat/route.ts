import { NextResponse } from "next/server";
import { CHATBOT_SYSTEM_PROMPT } from "@/lib/chatbot/knowledge";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

function isChatMessage(value: unknown): value is ChatMessage {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  return (
    "role" in value &&
    (value.role === "user" || value.role === "assistant") &&
    "content" in value &&
    typeof value.content === "string" &&
    value.content.length > 0 &&
    value.content.length <= 2000
  );
}

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Please send a valid chat message." }, { status: 400 });
  }

  if (
    typeof payload !== "object" ||
    payload === null ||
    !("messages" in payload) ||
    !Array.isArray(payload.messages)
  ) {
    return NextResponse.json({ error: "Please send a valid chat message." }, { status: 400 });
  }

  const messages = payload.messages;
  if (
    messages.length === 0 ||
    messages.length > 20 ||
    !messages.every(isChatMessage) ||
    messages[messages.length - 1].role !== "user" ||
    messages.reduce((total, message) => total + message.content.length, 0) > 12000
  ) {
    return NextResponse.json({ error: "This conversation is too long. Please start a new chat." }, { status: 400 });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "The AI assistant is not configured yet. Please email hello@stelyx.com." },
      { status: 503 },
    );
  }

  let providerResponse: Response;
  try {
    providerResponse = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4o-mini",
        messages: [{ role: "system", content: CHATBOT_SYSTEM_PROMPT }, ...messages],
        temperature: 0.6,
        max_tokens: 500,
      }),
    });
  } catch (error) {
    console.error("Could not reach the OpenAI chat service.", error);
    return NextResponse.json(
      { error: "The AI assistant is temporarily unavailable. Please try again shortly." },
      { status: 502 },
    );
  }

  if (!providerResponse.ok) {
    const details = await providerResponse.text();
    console.error(`OpenAI chat request failed (${providerResponse.status}): ${details}`);
    return NextResponse.json(
      { error: "The AI assistant could not reply just now. Please try again shortly." },
      { status: 502 },
    );
  }

  let result: unknown;
  try {
    result = await providerResponse.json();
  } catch {
    return NextResponse.json(
      { error: "The AI assistant returned an unreadable reply. Please try again." },
      { status: 502 },
    );
  }

  if (typeof result !== "object" || result === null || !("choices" in result) || !Array.isArray(result.choices)) {
    return NextResponse.json(
      { error: "The AI assistant returned an unreadable reply. Please try again." },
      { status: 502 },
    );
  }

  const firstChoice: unknown = result.choices[0];
  if (typeof firstChoice !== "object" || firstChoice === null || !("message" in firstChoice)) {
    return NextResponse.json(
      { error: "The AI assistant returned an unreadable reply. Please try again." },
      { status: 502 },
    );
  }

  const assistantMessage: unknown = firstChoice.message;
  if (
    typeof assistantMessage !== "object" ||
    assistantMessage === null ||
    !("content" in assistantMessage) ||
    typeof assistantMessage.content !== "string" ||
    assistantMessage.content.length === 0
  ) {
    return NextResponse.json(
      { error: "The AI assistant returned an unreadable reply. Please try again." },
      { status: 502 },
    );
  }

  return NextResponse.json({ message: assistantMessage.content });
}
