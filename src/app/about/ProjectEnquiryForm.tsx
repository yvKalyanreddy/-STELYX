"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import Image from "next/image";

export default function ProjectEnquiryForm() {
  const [status, setStatus] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const isSubmitting = useRef(false);
  const successCloseButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isSuccess) {
      return;
    }

    const previousFocus = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    successCloseButton.current?.focus();

    const handleDialogKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsSuccess(false);
        setStatus("");
      } else if (event.key === "Tab") {
        event.preventDefault();
        successCloseButton.current?.focus();
      }
    };

    document.addEventListener("keydown", handleDialogKeyDown);
    return () => {
      document.removeEventListener("keydown", handleDialogKeyDown);
      previousFocus?.focus();
    };
  }, [isSuccess]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting.current) {
      return;
    }

    const form = event.currentTarget;

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setIsSuccess(false);
      setStatus("The enquiry form is not configured yet. Please email stellyxtechnologies@gmail.com.");
      return;
    }

    const formData = new FormData(event.currentTarget);
    const messageLines: string[] = [];
    formData.forEach((value, key) => {
      messageLines.push(`${key}: ${value}`);
    });

    isSubmitting.current = true;
    setIsSuccess(false);
    setStatus("Sending your enquiry...");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject: "STELLYX | New Client Enquiry",
          from_name: "STELLYX Website Form",
          name: String(formData.get("Full name") || ""),
          email: String(formData.get("Email") || ""),
          message: messageLines.join("\n"),
        }),
      });
      const result: unknown = await response.json();

      if (
        !response.ok ||
        typeof result !== "object" ||
        result === null ||
        !("success" in result) ||
        result.success !== true
      ) {
        const providerMessage =
          typeof result === "object" &&
          result !== null &&
          "message" in result &&
          typeof result.message === "string"
            ? result.message
            : "";
        throw new Error(providerMessage || "Please try again in a moment.");
      }

      form.reset();
      setIsSuccess(true);
      setStatus("Your enquiry has been sent. We’ll be in touch soon.");
    } catch (error) {
      console.error("Could not submit the website enquiry.", error);
      setIsSuccess(false);
      setStatus(
        error instanceof Error && error.message !== "Failed to fetch"
          ? `Your enquiry could not be sent. ${error.message}`
          : "Your enquiry could not be sent. Please check your connection and try again.",
      );
    } finally {
      isSubmitting.current = false;
    }
  };

  return (
    <form className="about-enquiry-form" onSubmit={handleSubmit}>
      <div className="about-form-grid">
        <div className="about-form-field">
          <label htmlFor="enquiry-name">Full name <span aria-hidden="true">*</span></label>
          <input id="enquiry-name" name="Full name" autoComplete="name" required />
        </div>
        <div className="about-form-field">
          <label htmlFor="enquiry-business">Business / organisation</label>
          <input id="enquiry-business" name="Business / organisation" autoComplete="organization" />
        </div>
        <div className="about-form-field">
          <label htmlFor="enquiry-email">Email <span aria-hidden="true">*</span></label>
          <input id="enquiry-email" name="Email" type="email" autoComplete="email" required />
        </div>
        <div className="about-form-field">
          <label htmlFor="enquiry-phone">Phone / WhatsApp</label>
          <input id="enquiry-phone" name="Phone / WhatsApp" type="tel" autoComplete="tel" />
          <small>Optional, but it&apos;s usually the fastest way to reach you.</small>
        </div>
        <div className="about-form-field about-form-field-wide">
          <label htmlFor="enquiry-service">What do you need? <span aria-hidden="true">*</span></label>
          <select id="enquiry-service" name="What do you need?" defaultValue="" required>
            <option value="" disabled>Select a project type</option>
            <option>Website Development</option>
            <option>UI/UX Design</option>
            <option>AI Automations</option>
            <option>SEO &amp; GEO Optimisation</option>
            <option>Digital Marketing &amp; Social Media Marketing</option>
            <option>Website Maintenance &amp; Support</option>
            <option>Something else</option>
          </select>
        </div>
        <div className="about-form-field about-form-field-wide">
          <label htmlFor="enquiry-description">Tell us about the project <span aria-hidden="true">*</span></label>
          <textarea
            id="enquiry-description"
            name="Tell us about the project"
            rows={4}
            required
          />
          <small>What are you trying to build or fix? A couple of sentences is plenty — no specification needed.</small>
        </div>
        <div className="about-form-field">
          <label htmlFor="enquiry-budget">Approximate budget</label>
          <select id="enquiry-budget" name="Approximate budget" defaultValue="">
            <option value="">Choose if you know</option>
            <option>Below ₹5,000</option>
            <option>₹5,000–₹10,000</option>
            <option>₹10,000–₹20,000</option>
            <option>₹20,000–₹30,000</option>
            <option>₹30,000 and above</option>
            <option>Not sure yet</option>
            <option>Prefer to discuss</option>
          </select>
          <small>Genuinely optional. &quot;Not sure yet&quot; is a perfectly good answer.</small>
        </div>
        <div className="about-form-field">
          <label htmlFor="enquiry-timeline">Desired timeline</label>
          <select id="enquiry-timeline" name="Desired timeline" defaultValue="">
            <option value="">Choose if you know</option>
            <option>As soon as possible</option>
            <option>Within 1 month</option>
            <option>1–3 months</option>
            <option>3+ months</option>
            <option>Just exploring</option>
          </select>
        </div>
      </div>

      <div className="about-form-submit">
        <p>We&apos;ll only use your details to reply to this enquiry.</p>
        <button type="submit" className="about-form-button">
          Send Project Enquiry <span aria-hidden="true">↗</span>
        </button>
      </div>
      <p className="about-form-delivery-note">
        Your enquiry will be sent securely to the STELLYX team.
      </p>
      {isSuccess && (
        <div className="about-form-success-overlay">
          <section
            className="about-form-success-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="about-form-success-title"
          >
            <button
              ref={successCloseButton}
              className="about-form-success-close"
              type="button"
              onClick={() => {
                setIsSuccess(false);
                setStatus("");
              }}
            >
              Close
            </button>
            <div className="about-mail-scene" role="img" aria-label="A letter being posted">
              <Image
                className="about-postbox-image"
                src="/collage/chat/enquiry-postbox.png"
                alt=""
                width={567}
                height={484}
              />
              <svg className="about-mail-letter" viewBox="0 0 52 36" aria-hidden="true">
                <rect x=".75" y=".75" width="50.5" height="34.5" rx="2.5" fill="#fffdf8" stroke="#c9bdad" strokeWidth="1.5" />
                <rect x="40" y="4" width="7" height="9" rx=".7" fill="#ded3e4" stroke="#a99ab5" strokeWidth="1" />
                <path d="M41 6h5m-5 2h5m-5 2h5" stroke="#a99ab5" strokeWidth=".7" />
                <path d="M4 5l22 16L48 5M4 32l14-12m30 12L34 20" fill="none" stroke="#bcaec2" strokeWidth="1.5" />
                <path d="M7 25h11m-11 3h8" stroke="#d0c6b8" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
            </div>
            <h3 id="about-form-success-title">Enquiry sent!</h3>
            <p>{status}</p>
          </section>
        </div>
      )}
      <p className="about-form-status" aria-live="polite">{isSuccess ? "" : status}</p>
    </form>
  );
}
