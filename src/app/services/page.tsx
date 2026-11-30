 "use client";

import type { PointerEvent } from "react";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";

export default function ServicesPage() {
  const handleCardPointerMove = (event: PointerEvent<HTMLElement>) => {
    const card = event.currentTarget;
    const now = performance.now();
    const previousX = Number(card.dataset.pointerX ?? event.clientX);
    const previousY = Number(card.dataset.pointerY ?? event.clientY);
    const previousTime = Number(card.dataset.pointerTime ?? now);
    const elapsed = Math.max(now - previousTime, 8);
    const distance = Math.hypot(event.clientX - previousX, event.clientY - previousY);
    const pointerSpeed = distance / elapsed;
    const strength = Math.min(2.2, Math.max(0.35, 0.35 + pointerSpeed * 1.05));
    const duration = Math.min(1.45, Math.max(0.72, 1.45 - pointerSpeed * 0.42));

    card.style.setProperty("--dangle-strength", strength.toFixed(2));
    card.style.setProperty("--dangle-duration", `${duration.toFixed(2)}s`);
    card.dataset.pointerX = String(event.clientX);
    card.dataset.pointerY = String(event.clientY);
    card.dataset.pointerTime = String(now);
  };

  const handleCardPointerEnter = (event: PointerEvent<HTMLElement>) => {
    const card = event.currentTarget;
    card.classList.remove("is-dangling-out");
    card.dataset.pointerX = String(event.clientX);
    card.dataset.pointerY = String(event.clientY);
    card.dataset.pointerTime = String(performance.now());
  };

  const handleCardPointerLeave = (event: PointerEvent<HTMLElement>) => {
    const card = event.currentTarget;
    card.classList.add("is-dangling-out");
    window.setTimeout(() => {
      card.classList.remove("is-dangling-out");
    }, 2250);
  };

  const services = [
    {
      title: "Website Development",
      description: "We build fast, responsive and purposeful websites that help businesses establish a strong digital presence and turn visitors into customers.",
      tone: "paper-1",
    },
    {
      title: "UI/UX Design",
      description: "We design intuitive, thoughtful and visually engaging digital experiences that make interacting with your brand effortless.",
      tone: "paper-3",
    },
    {
      title: "AI Automations",
      description: "We use AI to simplify repetitive tasks, streamline workflows and help businesses work smarter with practical automation solutions.",
      tone: "paper-1",
    },
    {
      title: "SEO & GEO Optimisation",
      description: "We optimise digital experiences to improve search visibility and help businesses get discovered across traditional search engines and AI-powered search platforms.",
      tone: "paper-3",
    },
    {
      title: "Digital Marketing & Social Media Marketing",
      description: "We help brands strengthen their online presence through digital strategies, engaging content and social media marketing.",
      tone: "paper-2",
    },
  ];

  const includedItems = [
    {
      title: "Responsive & Accessible Design",
      description: "",
    },
    {
      title: "Tested & Reliable",
      description: "",
    },
    {
      title: "Search & Performance Foundations",
      description: "",
    },
    {
      title: "Secure Setup & Handover",
      description: "",
    },
  ];

  return (
    <main className="page inner-page">
      <SiteHeader active="services" />

      <section className="services-hero" aria-labelledby="services-title">
        <div className="services-hero-copy">
          <h1 id="services-title">What We <span>Build</span></h1>
          <p>
            From thoughtfully designed websites to intelligent AI solutions and digital growth,
            we help businesses turn ideas into experiences that work.
          </p>
        </div>

        <div className="services-offering-list ruled-services-board">
          {services.map((service) => (
            <article
              className={`service-feature service-feature-${service.tone}`}
              key={service.title}
              onPointerEnter={handleCardPointerEnter}
              onPointerMove={handleCardPointerMove}
              onPointerLeave={handleCardPointerLeave}
            >
              <span className="service-pin" aria-hidden="true" />
              <div className="service-feature-copy">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="ongoing-support section" aria-labelledby="support-title">
        <div className="ongoing-support-intro">
          <p className="eyebrow">AFTER LAUNCH</p>
          <h2 id="support-title">Beyond <span>the Build</span></h2>
          <p>Good digital experiences need care beyond launch. We help keep your website updated, reliable and running smoothly.</p>
        </div>

        <div className="ongoing-support-panel">
          <div className="ongoing-support-copy">
            <span className="support-note">ONGOING / OPTIONAL</span>
            <h3>Website Maintenance &amp; Support</h3>
            <p>Ongoing updates, fixes, improvements and technical upkeep to keep your website running smoothly.</p>
          </div>
          <ul className="support-items" aria-label="Website maintenance support items">
            <li>Content Updates</li>
            <li>Security Patching</li>
            <li>Performance Fixes</li>
            <li>Small Feature Enhancements</li>
          </ul>
          <a className="support-cta" href="mailto:hello@stelyx.com">
            Discuss Ongoing Support <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      <section className="included-section section" aria-labelledby="included-title">
        <div className="included-heading">
          <p className="eyebrow">WEBSITE PROJECT ESSENTIALS</p>
          <h2 id="included-title">Included, <span>Not Upsold.</span></h2>
          <p>The essentials that make a website ready for the real world come standard with every website project.</p>
        </div>

        <ol className="included-grid">
          {includedItems.map((item, index) => (
            <li key={item.title}>
              <span className="included-number">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <strong>{item.title}</strong>
                {item.description && <p>{item.description}</p>}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="services-final-cta" aria-labelledby="services-cta-title">
        <div className="services-final-copy">
          <p className="eyebrow">GOOD WORK STARTS WITH A CONVERSATION</p>
          <h2 id="services-cta-title">Not Sure Where <span>to Start?</span></h2>
          <p>Tell us what you&apos;re trying to solve, not just what you think you need. We&apos;ll help figure out the right approach together.</p>
        </div>
        <div className="services-final-actions">
          <a className="services-primary-cta" href="/about#project-enquiry">
            Discuss Your Requirement <span aria-hidden="true">↗</span>
          </a>
          <a className="services-whatsapp-cta" href="/about#project-enquiry">
            Chat on WhatsApp <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
