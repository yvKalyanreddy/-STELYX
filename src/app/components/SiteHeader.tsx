"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

type SiteHeaderProps = {
  active?: "work" | "services" | "about";
};

const SHOW_INSIGHTS_LINK = false;

export default function SiteHeader({ active }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="nav" aria-label="Main navigation">
      <Link className="brand" href="/" aria-label="STELLYX home">
        <img className="brand-mark" src="/favicon.svg" alt="" width="26" height="26" />
        <span>STELLYX</span>
      </Link>

      <div id="primary-navigation" className={`nav-links${menuOpen ? " is-open" : ""}`}>
        <Link className={active === "work" ? "nav-link active" : "nav-link"} href="/" onClick={() => setMenuOpen(false)}>
          Work
        </Link>
        <Link className={active === "services" ? "nav-link active" : "nav-link"} href="/services" onClick={() => setMenuOpen(false)}>
          Services
        </Link>
        <Link className={active === "about" ? "nav-link active" : "nav-link"} href="/about" onClick={() => setMenuOpen(false)}>
          About
        </Link>
        {SHOW_INSIGHTS_LINK && (
          <Link className="nav-link" href="/#insights" onClick={() => setMenuOpen(false)}>
            Insights
          </Link>
        )}
      </div>

      <button
        className={`nav-toggle${menuOpen ? " is-open" : ""}`}
        type="button"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((isOpen) => !isOpen)}
      >
        <span className="nav-toggle__line" aria-hidden="true" />
        <span className="nav-toggle__line" aria-hidden="true" />
        <span className="nav-toggle__line" aria-hidden="true" />
      </button>

      <a
        className="nav-cta"
        href="/about#project-enquiry"
        aria-label="Let's Talk"
      >
        <Image
          src="/collage/nav_bar/lets_talk.png"
          alt=""
          width={724}
          height={344}
          priority
          className="nav-cta__image"
        />
        <span className="nav-cta__text">
          Let&apos;s Talk <span aria-hidden="true">↗</span>
        </span>
      </a>
    </nav>
  );
}
