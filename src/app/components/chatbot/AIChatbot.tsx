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

const enquiryServices = [
  "Website Development",
  "UI/UX Design",
  "AI Automations",
  "SEO & GEO Optimisation",
  "Digital Marketing & Social Media Marketing",
  "Website Maintenance & Support",
] as const;

type EnquiryStep =
  | "service"
  | "description"
  | "name"
  | "email"
  | "phone"
  | "budget"
  | "timeline"
  | "review"
  | null;

type EnquiryDraft = {
  service: string;
  description: string;
  name: string;
  email: string;
  phone: string;
  budget: string;
  timeline: string;
};

const emptyEnquiry: EnquiryDraft = {
  service: "",
  description: "",
  name: "",
  email: "",
  phone: "",
  budget: "",
  timeline: "",
};

const optionalSteps = ["phone", "budget", "timeline"];

function getReviewMessage(enquiry: EnquiryDraft) {
  const optionalDetails = [
    enquiry.phone ? `Phone / WhatsApp: ${enquiry.phone}` : "",
    enquiry.budget ? `Budget: ${enquiry.budget}` : "",
    enquiry.timeline ? `Timeline: ${enquiry.timeline}` : "",
  ].filter(Boolean);

  return [
    "Please review your enquiry:",
    "",
    `Service: ${enquiry.service}`,
    `Project: ${enquiry.description}`,
    `Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    ...optionalDetails,
    "",
    "Choose Send enquiry to email this to STELLYX, or start over if you want to change your answers.",
  ].join("\n");
}

function getEnquiryQuestion(
  step: Exclude<EnquiryStep, "service" | null>,
  enquiry: EnquiryDraft,
) {
  switch (step) {
    case "description":
      return "What would you like to build or improve? Share a few details about your project or goal.";
    case "name":
      return "What name should I include in the enquiry?";
    case "email":
      return "What email address should STELLYX use to reply?";
    case "phone":
      return "Would you like to share a phone or WhatsApp number? This is optional.";
    case "budget":
      return "Do you have an approximate budget in mind? This is optional.";
    case "timeline":
      return "Do you have a preferred timeline? This is optional.";
    case "review":
      return getReviewMessage(enquiry);
  }
}

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([welcomeMessage]);
  const [draft, setDraft] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [enquiryStep, setEnquiryStep] = useState<EnquiryStep>(null);
  const [enquiry, setEnquiry] = useState<EnquiryDraft>(emptyEnquiry);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, [isOpen, isLoading, messages, enquiryStep]);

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
        { role: "assistant", content: result.message },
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

  const startEnquiry = () => {
    if (isLoading) {
      return;
    }

    setEnquiry(emptyEnquiry);
    setEnquiryStep("service");
    setDraft("");
    setError("");
    setMessages((currentMessages) => [
      ...currentMessages,
      {
        role: "assistant",
        content: "Sure, I’ll ask a few questions to prepare your enquiry. Which service are you interested in?",
      },
    ]);
  };

  const selectEnquiryService = (service: (typeof enquiryServices)[number]) => {
    const nextEnquiry = { ...enquiry, service };
    setEnquiry(nextEnquiry);
    setEnquiryStep("description");
    setError("");
    setMessages((currentMessages) => [
      ...currentMessages,
      { role: "user", content: service },
      {
        role: "assistant",
        content: "What would you like to build or improve? Share a few details about your project or goal.",
      },
    ]);
  };

  const advanceEnquiry = (answer: string) => {
    if (
      enquiryStep !== "description" &&
      enquiryStep !== "name" &&
      enquiryStep !== "email" &&
      enquiryStep !== "phone" &&
      enquiryStep !== "budget" &&
      enquiryStep !== "timeline"
    ) {
      return;
    }

    const value = answer.trim();
    const optional = optionalSteps.includes(enquiryStep);
    if (!value && !optional) {
      setError("Please answer this question to continue.");
      return;
    }

    if (
      enquiryStep === "email" &&
      (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || value.length > 254)
    ) {
      setError("Please enter a valid email address.");
      return;
    }

    if (value.length > (enquiryStep === "description" ? 2000 : 200)) {
      setError("That answer is too long. Please shorten it and try again.");
      return;
    }

    const nextEnquiry: EnquiryDraft = { ...enquiry, [enquiryStep]: value };
    const nextSteps: Record<Exclude<EnquiryStep, "service" | "review" | null>, Exclude<EnquiryStep, "service" | null>> = {
      description: "name",
      name: "email",
      email: "phone",
      phone: "budget",
      budget: "timeline",
      timeline: "review",
    };
    const nextStep = nextSteps[enquiryStep];
    const nextQuestion = getEnquiryQuestion(nextStep, nextEnquiry);

    setEnquiry(nextEnquiry);
    setEnquiryStep(nextStep);
    setDraft("");
    setError("");
    setMessages((currentMessages) => [
      ...currentMessages,
      { role: "user", content: value || "Skipped" },
      { role: "assistant", content: nextQuestion },
    ]);
  };

  const submitEnquiry = async () => {
    if (isLoading || enquiryStep !== "review") {
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setError("Enquiry email is not configured yet. Please contact STELLYX directly.");
      return;
    }

    setError("");
    setIsLoading(true);

    try {
      const emailMessage = [
        `Service: ${enquiry.service}`,
        `Project details: ${enquiry.description}`,
        `Name: ${enquiry.name}`,
        `Email: ${enquiry.email}`,
        enquiry.phone ? `Phone / WhatsApp: ${enquiry.phone}` : "",
        enquiry.budget ? `Budget: ${enquiry.budget}` : "",
        enquiry.timeline ? `Preferred timeline: ${enquiry.timeline}` : "",
      ].filter(Boolean).join("\n");

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject: "STELLYX | New Client Enquiry",
          from_name: "STELLYX Chatbot",
          name: enquiry.name,
          email: enquiry.email,
          message: emailMessage,
          botcheck: false,
        }),
      });
      const result: unknown = await response.json();

      if (typeof result !== "object" || result === null) {
        throw new Error("Web3Forms returned an unexpected response.");
      }

      if (!response.ok || !("success" in result) || result.success !== true) {
        const message = "message" in result && typeof result.message === "string"
          ? result.message
          : "Your enquiry could not be sent. Please try again.";
        throw new Error(message);
      }

      setEnquiryStep(null);
      setEnquiry(emptyEnquiry);
      setMessages((currentMessages) => [
        ...currentMessages,
        {
          role: "assistant",
          content: "Your enquiry has been sent to STELLYX. Thanks for getting in touch!",
        },
      ]);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Your enquiry could not be sent. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const cancelEnquiry = () => {
    setEnquiryStep(null);
    setEnquiry(emptyEnquiry);
    setDraft("");
    setError("");
    setMessages((currentMessages) => [
      ...currentMessages,
      { role: "assistant", content: "No problem. Your enquiry has not been sent." },
    ]);
  };

  const startOver = () => {
    setEnquiry(emptyEnquiry);
    setEnquiryStep("service");
    setError("");
    setMessages((currentMessages) => [
      ...currentMessages,
      { role: "assistant", content: "Let’s start over. Which service are you interested in?" },
    ]);
  };

  const submitComposer = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (enquiryStep) {
      advanceEnquiry(draft);
      return;
    }
    void sendMessage(draft);
  };

  const startNewChat = () => {
    setMessages([welcomeMessage]);
    setDraft("");
    setError("");
    setEnquiryStep(null);
    setEnquiry(emptyEnquiry);
  };

  const hasEnquiryAnswerInput =
    enquiryStep === "description" ||
    enquiryStep === "name" ||
    enquiryStep === "email" ||
    enquiryStep === "phone" ||
    enquiryStep === "budget" ||
    enquiryStep === "timeline";

  const showComposer = enquiryStep === null || hasEnquiryAnswerInput;
  const composerPlaceholder = enquiryStep === "description"
    ? "Describe your project…"
    : enquiryStep === "name"
      ? "Your name…"
      : enquiryStep === "email"
        ? "Your email address…"
        : enquiryStep === "phone"
          ? "Phone or WhatsApp (optional)…"
          : enquiryStep === "budget"
            ? "Approximate budget (optional)…"
            : enquiryStep === "timeline"
              ? "Preferred timeline (optional)…"
              : "Write a message…";

  return (
    <div className={styles.chatbot}>
      {isOpen && (
        <section className={styles.panel} aria-label="Chat with STELLYX">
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
                disabled={isLoading}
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

            {messages.length === 1 && enquiryStep === null && (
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

            {enquiryStep === null && (
              <button
                className={styles.enquiryStart}
                type="button"
                onClick={startEnquiry}
                disabled={isLoading}
              >
                Send an enquiry
              </button>
            )}

            {enquiryStep === "service" && (
              <div className={styles.enquiryOptions} aria-label="Choose a service">
                {enquiryServices.map((service) => (
                  <button
                    className={styles.enquiryOption}
                    key={service}
                    type="button"
                    onClick={() => selectEnquiryService(service)}
                  >
                    {service}
                  </button>
                ))}
                <button className={styles.enquiryCancel} type="button" onClick={cancelEnquiry}>
                  Cancel
                </button>
              </div>
            )}

            {enquiryStep !== null && optionalSteps.includes(enquiryStep) && (
              <div className={styles.enquiryActions}>
                <button
                  className={styles.enquirySecondary}
                  type="button"
                  onClick={() => advanceEnquiry("")}
                >
                  Skip this question
                </button>
                <button className={styles.enquiryCancel} type="button" onClick={cancelEnquiry}>
                  Cancel enquiry
                </button>
              </div>
            )}

            {enquiryStep !== null &&
              hasEnquiryAnswerInput &&
              !optionalSteps.includes(enquiryStep) && (
              <div className={styles.enquiryActions}>
                <button className={styles.enquiryCancel} type="button" onClick={cancelEnquiry}>
                  Cancel enquiry
                </button>
              </div>
            )}

            {enquiryStep === "review" && (
              <div className={`${styles.enquiryActions} ${styles.reviewActions}`}>
                <button
                  className={styles.enquiryStart}
                  type="button"
                  onClick={() => void submitEnquiry()}
                  disabled={isLoading}
                >
                  Confirm and send enquiry
                </button>
                <button
                  className={styles.enquirySecondary}
                  type="button"
                  onClick={startOver}
                  disabled={isLoading}
                >
                  Start over
                </button>
                <button
                  className={styles.enquiryCancel}
                  type="button"
                  onClick={cancelEnquiry}
                  disabled={isLoading}
                >
                  Cancel
                </button>
              </div>
            )}

            {isLoading && (
              <p className={styles.typing} role="status">
                {enquiryStep === "review" ? "Sending your enquiry…" : "Thinking…"}
              </p>
            )}
            <div ref={bottomRef} />
          </div>

          {error && <p className={styles.error} role="alert">{error}</p>}

          {showComposer && (
            <form className={styles.composer} onSubmit={submitComposer}>
              <label className={styles.visuallyHidden} htmlFor="stelyx-chat-message">
                {enquiryStep === null ? "Your message" : "Your answer"}
              </label>
              <textarea
                id="stelyx-chat-message"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder={composerPlaceholder}
                rows={1}
                maxLength={2000}
                disabled={isLoading}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    if (enquiryStep) {
                      advanceEnquiry(draft);
                    } else {
                      void sendMessage(draft);
                    }
                  }
                }}
              />
              <button
                type="submit"
                disabled={!draft.trim() || isLoading}
                aria-label={enquiryStep === null ? "Send message" : "Submit answer"}
              >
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
          )}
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
          aria-label={isOpen ? "Close STELLYX chat" : "Chat with STELLYX"}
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
