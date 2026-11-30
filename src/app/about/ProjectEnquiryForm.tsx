"use client";

import { useState } from "react";
import type { FormEvent } from "react";

type ProjectEnquiryFormProps = {
  recipient: string;
};

export default function ProjectEnquiryForm({ recipient }: ProjectEnquiryFormProps) {
  const [status, setStatus] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const messageLines: string[] = [];
    formData.forEach((value, key) => {
      messageLines.push(`${key}: ${value}`);
    });

    const subject = encodeURIComponent("Project enquiry");
    const body = encodeURIComponent(messageLines.join("\n"));
    setStatus("Your email app should open with your enquiry ready to send.");
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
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
            <option>Not sure yet</option>
            <option>Under ₹25,000</option>
            <option>₹25,000–₹50,000</option>
            <option>₹50,000–₹1,00,000</option>
            <option>₹1,00,000+</option>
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
        Submitting opens your email app with the enquiry prepared. It won&apos;t be sent until you choose to send it.
      </p>
      <p className="about-form-status" aria-live="polite">{status}</p>
    </form>
  );
}
