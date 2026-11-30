"use client";

import { useEffect, useRef, useState } from "react";

const audiences = [
  { title: "Small Businesses", icon: "store" },
  { title: "Startups", icon: "spark" },
  { title: "Local Businesses", icon: "pin" },
  { title: "Professionals", icon: "case" },
  { title: "Growing Companies", icon: "growth" },
  { title: "Individuals & Creators", icon: "person" },
] as const;

function AudienceIcon({ name }: { name: (typeof audiences)[number]["icon"] }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.6,
  };

  return (
    <svg viewBox="0 0 28 28" aria-hidden="true" focusable="false" {...common}>
      {name === "store" && (
        <>
          <path d="M5 12.5h18v10H5zM4 12.5l2-7h16l2 7" />
          <path d="M4.5 12.5c0 2 3.5 2 3.5 0 0 2 4 2 4 0 0 2 4 2 4 0 0 2 4 2 4 0 0 2 3.5 2 3.5 0M10 22.5v-6h5v6" />
        </>
      )}
      {name === "spark" && (
        <>
          <path d="M6 20 19 7M14 6l5 1 1 5M5 8v4M3 10h4M21 17v5M18.5 19.5h5" />
          <path d="m7 21 3-3" />
        </>
      )}
      {name === "pin" && (
        <>
          <path d="M22 11.5c0 5.2-8 12-8 12s-8-6.8-8-12a8 8 0 1 1 16 0Z" />
          <circle cx="14" cy="11.5" r="2.6" />
        </>
      )}
      {name === "case" && (
        <>
          <rect x="4" y="9" width="20" height="13" rx="2" />
          <path d="M10 9V6h8v3M4 14h20M12 14v2h4v-2" />
        </>
      )}
      {name === "growth" && (
        <>
          <path d="M5 22V6M5 22h19M9 18l5-5 4 2 6-7" />
          <path d="M18 8h6v6" />
        </>
      )}
      {name === "person" && (
        <>
          <circle cx="13" cy="9" r="4" />
          <path d="M5 23c.5-4.3 3.4-7 8-7s7.5 2.7 8 7M21 5v5M18.5 7.5h5" />
        </>
      )}
    </svg>
  );
}

export default function StagesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`stages section${isVisible ? " is-visible" : ""}`}
      id="stages"
      ref={sectionRef}
    >
      <svg className="stages-background-art" viewBox="0 0 1200 650" preserveAspectRatio="none" aria-hidden="true">
        <path d="M-40 520C180 390 260 590 440 490S730 350 900 440s230 80 350-10" />
        <path d="M-20 545C180 415 280 615 460 515s280-140 450-50 230 80 350-10" />
      </svg>
      <div className="stages-content">
        <div className="stages-heading">
          <p className="eyebrow">TAILORED DIGITAL SOLUTIONS</p>
          <h2>
            Built For Businesses
            <br />
            <span className="stages-title-accent">
              At Different Stages
              <svg className="stages-underline" viewBox="0 0 340 22" aria-hidden="true">
                <path d="M4 15C72 7 125 17 193 11s105-5 143-9M55 19c49-3 93-2 131-5" />
              </svg>
            </span>
          </h2>
          <p className="stages-highlight">
            Your business isn&apos;t like everyone else&apos;s. Your software shouldn&apos;t be either.
          </p>
          <p className="stages-desc">
            Whether taking your first steps or scaling operations, we design and build solutions crafted specifically for where your business stands today.
          </p>
          <svg className="stages-airplane" viewBox="0 0 76 58" aria-hidden="true">
            <path d="m5 26 65-20-24 47-10-19L5 26Z" />
            <path d="m36 34 14-13M5 26l31 8" />
          </svg>
          <svg className="stages-sketch-arrow" viewBox="0 0 78 48" aria-hidden="true">
            <path d="M5 35C22 12 48 10 69 17M57 7l13 10-13 9" />
          </svg>
          <svg className="stages-sparkle" viewBox="0 0 34 34" aria-hidden="true">
            <path d="M17 2c1.7 9 4.7 12 14 15-9.3 2-12.3 5-14 15C15.3 22 12.3 19 3 17 12.3 14 15.3 11 17 2Z" />
          </svg>
        </div>

        <div className="notepad-container">
          <div className="ruled-notepad">
            <svg className="notepad-tape-top" viewBox="0 0 132 42" aria-hidden="true">
              <path d="m6 5 119 2-4 30L8 34 6 5Z" />
              <path d="m11 10 109 1M12 29l106 2" />
            </svg>
            <svg className="notepad-clip" viewBox="0 0 32 66" aria-hidden="true">
              <path d="M21 9v38a9 9 0 0 1-18 0V12a7 7 0 0 1 14 0v34a4 4 0 0 1-8 0V15" />
            </svg>
            <svg className="notepad-texture" viewBox="0 0 360 460" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <pattern id="paper-grain" width="32" height="32" patternUnits="userSpaceOnUse">
                  <circle cx="4" cy="8" r=".7" />
                  <circle cx="23" cy="21" r=".55" />
                  <path d="M10 27h5M26 5h2" />
                </pattern>
              </defs>
              <path d="M5 4 355 8 359 450 12 456 2 440Z" fill="url(#paper-grain)" />
            </svg>
            <svg className="notepad-edge-detail" viewBox="0 0 28 420" preserveAspectRatio="none" aria-hidden="true">
              <path d="m20 0-5 8 5 8-4 9 5 8-5 10 5 8-4 9 5 8-5 10 5 9-4 9 5 9-5 10 5 8-4 10 5 9-5 9 5 9-4 9 5 9-5 10 5 9-4 9 5 9-5 10 5 9-4 9 5 9-5 10 5 9-4 9 5 9-5 10 5 9-4 9 5 9-5 10 5 9-4 9 5 9-5 10 5 9-4 9 5 9-5 10" />
            </svg>
            <ol className="ruled-list">
              {audiences.map((audience, index) => (
                <li className="ruled-item" key={audience.title} style={{ animationDelay: `${index * 100}ms` }}>
                  <span className="ruled-icon"><AudienceIcon name={audience.icon} /></span>
                  <span className="ruled-num">0{index + 1}<span aria-hidden="true"> — </span></span>
                  <span className="ruled-title">{audience.title}</span>
                  <svg className="ruled-arrow" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 12h15m-6-6 6 6-6 6" />
                  </svg>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
