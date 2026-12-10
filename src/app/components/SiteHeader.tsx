import Image from "next/image";
import Link from "next/link";

type SiteHeaderProps = {
  active?: "work" | "services" | "about";
};

const SHOW_INSIGHTS_LINK = false;

export default function SiteHeader({ active }: SiteHeaderProps) {
  return (
    <nav className="nav" aria-label="Main navigation">
      <Link className="brand" href="/" aria-label="STELLYX home">
        <img className="brand-mark" src="/favicon.svg" alt="" width="26" height="26" />
        <span>STELLYX</span>
      </Link>

      <div className="nav-links">
        <Link className={active === "work" ? "nav-link active" : "nav-link"} href="/">
          Work
        </Link>
        <Link className={active === "services" ? "nav-link active" : "nav-link"} href="/services">
          Services
        </Link>
        <Link className={active === "about" ? "nav-link active" : "nav-link"} href="/about">
          About
        </Link>
        {SHOW_INSIGHTS_LINK && (
          <Link className="nav-link" href="/#insights">
            Insights
          </Link>
        )}
      </div>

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
