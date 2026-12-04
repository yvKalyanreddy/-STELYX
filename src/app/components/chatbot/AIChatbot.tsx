"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import Image from "next/image";
import styles from "./AIChatbot.module.css";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const welcomeMessage: ChatMessage = {
  role: "assistant",
  content: "Hi! I’m STELLYX’s AI assistant. What are you looking to create or improve?",
};

const suggestions = [
  "What services do you offer?",
  "What comes with a website project?",
  "How does your process work?",
];

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([welcomeMessage]);
  const [draft, setDraft] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, [isOpen, isLoading, messages]);

  const sendMessage = async (content: string) => {
    const trimmedContent = content.trim();
    if (!trimmedContent || isLoading) {
      return;
    }

    const nextMessages = [...messages, { role: "user" as const, content: trimmedContent }];
    setMessages(nextMessages);
    setDraft("");
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });
      const result: unknown = await response.json();

      if (typeof result !== "object" || result === null) {
        throw new Error("The assistant returned an unexpected response.");
      }

      if (!response.ok) {
        const message = "error" in result && typeof result.error === "string"
          ? result.error
          : "The assistant could not reply. Please try again.";
        throw new Error(message);
      }

      if (!("message" in result) || typeof result.message !== "string") {
        throw new Error("The assistant returned an unexpected response.");
      }

      setMessages((currentMessages) => [
        ...currentMessages,
        { role: "assistant", content: result.message as string },
      ]);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "The assistant could not reply. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage(draft);
  };

  const startNewChat = () => {
    setMessages([welcomeMessage]);
    setDraft("");
    setError("");
  };

  return (
    <div className={styles.chatbot}>
      {isOpen && (
        <section className={styles.panel} aria-label="Chat with STELYX">
          <header className={styles.header}>
            <div className={styles.identity}>
              <span className={styles.avatar} aria-hidden="true">✳</span>
              <div>
                <h2>STELLYX BOT</h2>
              </div>
            </div>
            <div className={styles.headerActions}>
              <button
                className={styles.headerButton}
                type="button"
                onClick={startNewChat}
                aria-label="Start a new chat"
                title="Start a new chat"
              >
                ↻
              </button>
              <button
                className={styles.headerButton}
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
              >
                ×
              </button>
            </div>
          </header>

          <div className={styles.messages} aria-live="polite" aria-relevant="additions text">
            {messages.map((message, index) => (
              <div
                className={message.role === "user" ? styles.userMessage : styles.assistantMessage}
                key={`${index}-${message.role}`}
              >
                {message.content}
              </div>
            ))}

            {messages.length === 1 && (
              <div className={styles.suggestions} aria-label="Suggested questions">
                {suggestions.map((suggestion) => (
                  <button
                    className={styles.suggestion}
                    key={suggestion}
                    type="button"
                    onClick={() => void sendMessage(suggestion)}
                    disabled={isLoading}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}

            {isLoading && <p className={styles.typing} role="status">Thinking…</p>}
            <div ref={bottomRef} />
          </div>

          {error && <p className={styles.error} role="alert">{error}</p>}

          <form className={styles.composer} onSubmit={handleSubmit}>
            <label className={styles.visuallyHidden} htmlFor="stelyx-chat-message">
              Your message
            </label>
            <textarea
              id="stelyx-chat-message"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Write a message…"
              rows={1}
              maxLength={2000}
              disabled={isLoading}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  void sendMessage(draft);
                }
              }}
            />
            <button type="submit" disabled={!draft.trim() || isLoading} aria-label="Send message">
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M22 2 11 13M22 2 15 22l-4-9-9-4L22 2Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </form>
          <p className={styles.disclaimer}>AI replies may be imperfect. Please don’t share sensitive details.</p>
        </section>
      )}

      <div className={styles.launcherWrap}>
        {!isOpen && (
          <Image
            src="/collage/chat/need-help-bubble.png"
            alt=""
            width={2624}
            height={1618}
            className={styles.speechBubble}
          />
        )}
        <button
          className={styles.launcher}
          type="button"
          aria-label={isOpen ? "Close STELYX chat" : "Chat with STELYX"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((open) => !open)}
        >
          <Image
            src="/collage/chat/chat-icon.png"
            alt=""
            width={957}
            height={768}
            className={styles.launcherImage}
          />
        </button>
      </div>
    </div>
  );
}
