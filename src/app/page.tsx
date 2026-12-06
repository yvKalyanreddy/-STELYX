/*  */
"use client";
import Link from "next/link";
import Image from "next/image";
import ScrapbookJournal from './ScrapbookJournal';
import StagesSection from './StagesSection';
import type { PointerEvent } from "react";

const SHOW_IMPACT_SECTION = false;
const SHOW_WORK_SECTION = false;

export default function Home() {
  return (
    <main className="page">
      

      <nav className="nav" aria-label="Main navigation">
        <Link className="brand" href="/" aria-label="STELLYX home">
          <span className="brand-mark">✳</span>
          <span>STELLYX</span>
        </Link>

        <div className="nav-links">
          <Link href="/">Work</Link>
          <Link href="/services">Services</Link>
          <Link href="/about">About</Link>
          {SHOW_IMPACT_SECTION && <Link href="/#insights">Insights</Link>}
        </div>

        <a
          className="nav-cta"
          href="/about#project-enquiry"
          aria-label="Let's Talk"
        >
          <Image
            src="/collage/nav_bar/lets_talk.png" // Change image path here if needed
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


      <section className="hero" id="work">
        {/* Static torn-paper background */}
        <div className="hero-paper-bg" aria-hidden="true">
          <Image
            src="/collage/hero/hero_bg.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="hero-paper-bg__image"
          />
        </div>

        {/* HERO TEXT */}
        <div className="hero-copy">
          <p className="eyebrow">A CREATIVE TECHNOLOGY STUDIO</p>

          <h1>
            Ideas into
            <br />
            <span>Intelligent</span>
            <br />
            Experiences.
          </h1>

          <p className="intro">
            From professional business websites to custom web applications and
            software, we build digital solutions tailored to what you actually
            need.
          </p>

          <div className="hero-actions">
            <a className="button-primary" href="#services">
              Explore our work <span aria-hidden="true">→</span>
            </a>

            <a className="text-link" href="/about#project-enquiry">
              Start your project
            </a>
          </div>

          <p className="trust-note">
            ✳ &nbsp; Trusted by ambitious ideas and teams.
          </p>
        </div>

        {/* =========================================================
            HERO COLLAGE ELEMENTS
            Each element has its own CSS class.
            Comment out an individual <Image> or note block to hide it.
            ========================================================= */}

        {/* GROWTH IMAGE — sits above the laptop */}
        
        <Image
          src="/collage/hero/laptop_base.png"
          alt=""
          width={1536}
          height={1024}
          className="hero-laptop-base"
          priority
        />

        <Image
          src="/collage/hero/note_hero.png"
          alt="Hand-drawn growth chart"
          width={851}
          height={768}
          priority
          sizes="(max-width: 768px) 34vw, 22vw"
          className="hero-growth"
        />

        {/* LAPTOP IMAGE — occupies the main code-sheet area */}
        <Image
          src="/collage/hero/laptop_hero.png"
          alt="Laptop displaying code"
          width={683}
          height={576}
          priority
          sizes="(max-width: 768px) 55vw, 36vw"
          className="hero-laptop"
        />

        {/* AI ILLUSTRATION */}
        <Image
          src="/collage/hero/ai_hero.png"
          alt="Hand-drawn artificial intelligence illustration"
          width={916}
          height={826}
          sizes="(max-width: 768px) 30vw, 18vw"
          className="hero-ai"
        />

        {/* BOT ILLUSTRATION */}
        {/* <Image
          src="/collage/hero/bot_hero.png"
          alt="Hand-drawn friendly robot"
          width={467}
          height={474}
          sizes="(max-width: 768px) 22vw, 13vw"
          className="hero-bot"
        /> */}

        {/* BUILD PAPER SCRAP */}
        <Image
          src="/collage/hero/build_hero.png"
          alt="Torn paper scrap reading build"
          width={448}
          height={244}
          sizes="(max-width: 768px) 24vw, 15vw"
          className="hero-build"
        />

        {/* CLOUD / INFRASTRUCTURE ILLUSTRATION */}
        <Image
          src="/collage/hero/cloud_hero.png"
          alt="Hand-drawn cloud and infrastructure illustration"
          width={567}
          height={457}
          sizes="(max-width: 768px) 26vw, 16vw"
          className="hero-cloud"
        />

        {/* CONNECT PAPER SCRAP */}
        <Image
          src="/collage/hero/connect_hero.png"
          alt="Hand-drawn connection and communication diagram"
          width={558}
          height={511}
          sizes="(max-width: 768px) 25vw, 15vw"
          className="hero-connect"
        />

        {/* DATABASE ILLUSTRATION */}
        <Image
          src="/collage/hero/db_hero.png"
          alt="Hand-drawn database illustration"
          width={755}
          height={824}
          sizes="(max-width: 768px) 25vw, 16vw"
          className="hero-db"
        />

        {/* DEVELOPMENT ILLUSTRATION */}
        <Image
          src="/collage/hero/development_hero.png"
          alt="Hand-drawn development and coding illustration"
          width={369}
          height={401}
          sizes="(max-width: 768px) 20vw, 12vw"
          className="hero-development"
        />

        {/* IDEA PAPER SCRAP */}
        <Image
          src="/collage/hero/idea_hero.png"
          alt="Torn paper scrap reading idea"
          width={448}
          height={241}
          sizes="(max-width: 768px) 24vw, 15vw"
          className="hero-idea"
        />

        {/* IMPACT PAPER SCRAP */}
        <Image
          src="/collage/hero/impact_hero.png"
          alt="Torn paper scrap reading impact"
          width={746}
          height={244}
          sizes="(max-width: 768px) 30vw, 20vw"
          className="hero-impact"
        />

        {/* EXISTING PAPER NOTES */}
        <div className="hero-art" aria-label="Decorative paper collage">
          {/* The dotted white sheet has been removed. */}

          {/* ORANGE IDEA NOTE */}
          <div className="idea-note">
            <span>It starts with</span>
            <strong>an idea.</strong>
            <span className="idea-doodle">✳</span>
          </div>

          {/* CODE NOTE — keep this below the orange idea note */}
          <div className="code-sheet">
            <span className="sheet-label">Secret Discount Code</span>
            <pre>{`Enter this code for
              a flat 10% discount!
            ;)`}</pre>
          </div>

          {/* PURPLE CODE NOTE */}
          {/* <div className="purple-scrap">&lt;/&gt;</div> */}

          {/* BLACK CAPTION NOTE */}
          <div className="hero-caption">
            Crafted with
            <br />
            code & creativity
          </div>

          <div className="hero-art-label">IDEAS → EXPERIENCES</div>
        </div>
      </section>

      <section className="journey section" id="about">
        <div className="section-heading">
          <p className="eyebrow">FROM FIRST THOUGHT TO FINISHED PRODUCT</p>
          <h2>Our Journey. <span>Your Success.</span></h2>
        </div>

        <div className="journey-grid">
          {[
            {
              number: "01",
              title: "Discover",
              description:
                "We dive deep to understand your idea, audience and challenges.",
              image: "/collage/journey/discover.png",
            },
            {
              number: "02",
              title: "Define",
              description:
                "We research, analyse and define the right strategy and solution.",
              image: "/collage/journey/define.png",
            },
            {
              number: "03",
              title: "Design",
              description:
                "We shape intuitive experiences that are useful and beautiful.",
              image: "/collage/journey/design.png",
            },
            {
              number: "04",
              title: "Develop",
              description:
                "We build scalable, secure and high-performance digital products.",
              image: "/collage/journey/develop.png",
            },
            {
              number: "05",
              title: "Deliver",
              description:
                "We launch, optimise and scale for measurable impact.",
              image: "/collage/journey/deliver.png",
            },
          ].map((step) => (
            <article className="journey-item" key={step.number}>
              {/* PAPER IMAGE */}
              <div className="journey-image">
                <Image
                  src={step.image}
                  alt={`${step.title} stage`}
                  fill
                  sizes="(max-width: 768px) 80vw, 20vw"
                  className="journey-image__asset"
                />
              </div>

              <p className="step-number">{step.number}</p>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="services section" id="services">
        <div className="services-book-split">
          <div className="services-book-column">
            <ScrapbookJournal />
          </div>
          <div className="services-book-copy">
            <div className="services-heading">
              <p className="eyebrow">WHAT WE DO</p>
              <h2>
                Thoughtfully made. <br />
                <span>Purposefully built.</span>
              </h2>
            </div>
            <p className="services-book-description">
              Every project comes with the essentials needed for a smooth, reliable launch. No unnecessary add-ons, no cutting corners — just quality built into every step.
            </p>
            <ul className="services-book-benefits">
              <li>Responsive &amp; Accessible</li>
              <li>Security &amp; Trust</li>
              <li>Quality &amp; Handover</li>
            </ul>
          </div>
        </div>
        <div className="service-grid">
          {[
            ["▦", "Business Website Development", "Fast, responsive websites crafted to establish credibility and convert."],
            ["✳", "Custom Software Development", "Tailored software engineered to streamline your unique workflows."],
            ["◇", "AI solutions", "Intelligent automation and smart tools that elevate performance."],
            ["⌁", "Web Application Development", "Robust, interactive web apps built for seamless scalability."],
            ["☁", "E-commerce Development", "High-converting online stores optimized for frictionless shopping."]
          ].map(([symbol, title, description]) => (
            <article className="service-card" key={title}>
              <span className="service-icon" aria-hidden="true">{symbol}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="card-arrow" aria-hidden="true">→</span>
            </article>
          ))}
        </div>
      </section>

      {SHOW_IMPACT_SECTION && (
      <section className="impact section" id="insights">
        <div className="impact-copy">
          <p className="eyebrow">AIM HIGH. MAKE IT MATTER.</p>
          <h2>Numbers that<br />speak <span>impact.</span></h2>
          <p>From early-stage ideas to ambitious teams, we build digital solutions that move things forward.</p>
        </div>
        <div className="stats-paper">
          <div><strong>120+</strong><span>Projects delivered</span></div>
          <div><strong>98%</strong><span>Client satisfaction</span></div>
          <div><strong>30+</strong><span>Happy clients</span></div>
          <div><strong>15+</strong><span>Industries served</span></div>
        </div>
        <div className="impact-note">
          <span>GOOD IDEAS DESERVE</span>
          <strong>great execution.</strong>
          <p>Let&apos;s make something meaningful together.</p>
        </div>
      </section>
      )}

      <StagesSection />

      {SHOW_WORK_SECTION && (
      <section className="work section" id="work">
        <div className="work-header">
          <div className="work-title-wrap">
            <p className="eyebrow">SELECTED WORK</p>
            <h2>Some Things We&apos;ve <span>Built</span></h2>
          </div>
          <Link className="all-work-btn" href="/work">
            All work <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="work-clothesline-wrap">
          <div className="clothesline-rope" aria-hidden="true"></div>
          <div className="work-grid">
            {[
              {
                category: "Business Website",
                tag: "Template / Example structure",
                title: "Project Showcase — Business Website",
                description: "Replace this content with a real STELYX project. This template shows the structure a finished website case study should follow.",
                slug: "/work/business-website"
              },
              {
                category: "Custom Internal System",
                tag: "Template / Example structure",
                title: "Project Showcase — Custom Internal System",
                description: "Replace this content with a real STELYX project. This template shows the structure a finished custom software case study should follow.",
                slug: "/work/custom-internal-system"
              },
              {
                category: "Online Store",
                tag: "Template / Example structure",
                title: "Project Showcase — Online Store",
                description: "Replace this content with a real STELYX project. This template shows the structure a finished e-commerce case study should follow.",
                slug: "/work/online-store"
              }
            ].map((item, index) => (
              <div className={`work-hanger work-hanger-${index + 1}`} key={index}>
                <div className="clothespin" aria-hidden="true">
                  <span className="clothespin-wood"></span>
                  <span className="clothespin-spring"></span>
                </div>
                <article className="work-card">
                  <div className="work-card-top">
                    <span className="work-tag">{item.tag}</span>
                    <span className="work-num">0{index + 1}</span>
                  </div>
                  <div className="work-card-body">
                    <span className="work-category">{item.category}</span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                  <div className="work-card-foot">
                    <Link className="work-link" href={item.slug}>
                      View Case Study <span aria-hidden="true">↗</span>
                    </Link>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      <section className="conversation-section" aria-label="Start a conversation">
        <div className="conversation-copy">
          <p className="eyebrow">GOOD WORK STARTS WITH A CONVERSATION</p>
          <h2>Have an idea? <span>Let&apos;s build it.</span></h2>
          <p>Tell us what you&apos;re trying to create, and we&apos;ll help you figure out the right way forward.</p>
        </div>
        <a className="conversation-cta" href="/about#project-enquiry">
          Start a conversation <span aria-hidden="true">↗</span>
        </a>
      </section>

      
      
      <footer className="footer">
        {/* PERMANENT HEXAGON BACKGROUND */}
        <div className="footer-hex-grid" aria-hidden="true">
          {Array.from({ length: 6 }, (_, row) => (
            <div
              className={`footer-hex-row ${row % 2 === 1 ? "offset" : ""}`}
              key={row}
            >
              {Array.from(
                { length: row % 2 === 1 ? 9 : 10 },
                (_, col) => (
                  <div className="footer-hex" key={col}>
                    <svg viewBox="0 0 100 116" preserveAspectRatio="none">
                      <polygon points="50,2 98,30 98,86 50,114 2,86 2,30" />
                    </svg>
                  </div>
                )
              )}
            </div>
          ))}
        </div>
        <div className="footer-main">

          {/* LEFT: BRAND */}
          <div className="footer-brand">
            <Link className="brand" href="/">
              <span className="brand-mark">✳</span>
              <span>STELLYX</span>
            </Link>

            <div className="footer-address">
              <h3>Address</h3>
              <p>Your Office Address</p>
              <p>Bengaluru, Karnataka, India</p>
            </div>
          </div>

          {/* CENTRE: CONTACT */}
          <div className="footer-contact">
            <h3>Get in Touch</h3>

            <a href="mailto:hello@example.com" className="footer-contact-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2.5" y="4" width="19" height="16" rx="1" />
                <path d="m3 5 9 8 9-8" />
              </svg>
              <span>hello@example.com</span>
            </a>

            <a href="tel:+910000000000" className="footer-contact-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" />
              </svg>
              <span>+91 00000 00000</span>
            </a>
          </div>

          {/* RIGHT: SOCIALS */}
          <div className="footer-socials">
            <h3>Follow Us</h3>

            <a href="#" aria-label="Instagram" className="footer-social-link">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="1.7">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
              </svg>
            </a>

            <a href="#" aria-label="LinkedIn" className="footer-social-link">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M5.2 3.5a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4ZM3.4 9.5H7v11H3.4v-11Zm5.8 0h3.5V11h.05c.5-.95 1.7-1.95 3.5-1.95 3.75 0 4.45 2.45 4.45 5.65v5.8h-3.65v-5.15c0-1.25-.02-2.85-1.75-2.85-1.75 0-2 1.35-2 2.75v5.25H9.2v-11Z" />
              </svg>
            </a>

            <a href="#" aria-label="WhatsApp" className="footer-social-link">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.7a8.5 8.5 0 1 1 16.3-3.8Z" />
                <path d="M8.5 8.5c.3-.6.6-.6.9-.6h.5c.2 0 .4.1.5.4l.8 1.8c.1.2.1.4-.1.6l-.6.7c-.2.2-.2.4 0 .7.6 1 1.4 1.7 2.4 2.3.3.2.5.2.7-.1l.8-.9c.2-.2.4-.3.6-.2l1.8.9c.3.1.4.3.4.5 0 .3-.2 1.3-.9 1.8-.6.5-1.4.7-2.3.5-1.1-.3-2.4-.9-3.7-2.1-1.2-1.1-2-2.5-2.3-3.6-.3-1 .1-2 .5-2.7Z" />
              </svg>
            </a>
          </div>

        </div>

        {/* BOTTOM COPYRIGHT */}
        <div className="footer-bottom">
          <Link className="brand" href="/">
            <span className="brand-mark">✳</span>
            <span>STELLYX</span>
          </Link>

          <span>© {new Date().getFullYear()} STELLYX. Built with intention.</span>
        </div>
      </footer>


    </main>
  );
}
