import type { Metadata } from "next";
import Image from "next/image";
import CommonFooter from "../components/CommonFooter";
import SiteHeader from "../components/SiteHeader";
import ProjectEnquiryForm from "./ProjectEnquiryForm";

export const metadata: Metadata = {
  title: "About — STELYX",
  description:
    "Meet the people and ideas behind STELYX, a creative technology studio bringing design and technology together.",
};

const projects = [
  {
    number: "01",
    name: "Project name goes here",
    category: "PROJECT TYPE",
    description: "A short introduction to this project will go here once the work is ready to share.",
    preview: "project-preview-one",
    layout: "project-showcase-featured",
  },
  {
    number: "02",
    name: "Another project name",
    category: "PROJECT TYPE",
    description: "A concise note about the idea and experience behind this project.",
    preview: "project-preview-two",
    layout: "",
  },
  {
    number: "03",
    name: "One more project",
    category: "PROJECT TYPE",
    description: "A little context about the work can be added here later.",
    preview: "project-preview-three",
    layout: "",
  },
];

// Dummy copy is intentionally explicit so it can be replaced before publishing.
const testimonials = [
  {
    quote: "This is where a note about the experience and collaboration will go.",
    name: "Name placeholder",
    company: "Business placeholder",
    type: "PROJECT TYPE",
  },
  {
    quote: "Approved feedback about the process and the finished work goes here.",
    name: "Name placeholder",
    company: "Business placeholder",
    type: "PROJECT TYPE",
  },
  {
    quote: "A short, genuine reflection can be added here when one is available.",
    name: "Name placeholder",
    company: "Business placeholder",
    type: "PROJECT TYPE",
  },
];

const SHOW_ABOUT_PROJECTS = false;
const SHOW_ABOUT_TESTIMONIALS = false;

function ProjectShowcase({
  number,
  name,
  category,
  description,
  preview,
  layout,
}: (typeof projects)[number]) {
  return (
    <article className={`project-showcase ${layout}`}>
      <div
        className={`project-preview ${preview}`}
        role="img"
        aria-label={`Placeholder project preview for ${name}`}
      >
        <div className="project-browser" aria-hidden="true">
          <div className="project-browser-bar">
            <span />
            <span />
            <span />
            <small>PROJECT PREVIEW</small>
          </div>
          <div className="project-browser-content">
            <span className="project-preview-kicker">A PLACE FOR YOUR WORK</span>
            <span className="project-preview-heading">Your next<br />big idea.</span>
            <span className="project-preview-shape" />
          </div>
        </div>
        <span className="project-preview-label">IMAGE PLACEHOLDER</span>
      </div>
      <div className="project-showcase-info">
        <div className="project-showcase-meta">
          <span>{category}</span>
          <span>{number}</span>
        </div>
        <h3>{name}</h3>
        <p>{description}</p>
      </div>
    </article>
  );
}

function Testimonial({
  quote,
  name,
  company,
  type,
}: (typeof testimonials)[number]) {
  return (
    <article className="about-testimonial">
      <p className="testimonial-placeholder-label">DUMMY FEEDBACK · REPLACE BEFORE PUBLISHING</p>
      <blockquote>{quote}</blockquote>
      <div className="testimonial-attribution">
        <div>
          <strong>{name}</strong>
          <span>{company}</span>
        </div>
        <span className="testimonial-type">{type}</span>
      </div>
    </article>
  );
}

export default function AboutPage() {
  return (
    <main className="page inner-page about-page">
      <SiteHeader active="about" />

      <section className="about-intro" aria-labelledby="about-title">
        <div className="about-intro-main">
          <div className="about-intro-copy">
            <p className="eyebrow">A CREATIVE TECHNOLOGY STUDIO</p>
            <h1 id="about-title">A Little <span>About Us.</span></h1>
            <p className="about-intro-description">
              We&apos;re a team of designers and builders who enjoy turning ambitious ideas
              into thoughtful digital experiences. We work across strategy, design,
              development and AI to create websites and tools that feel clear, useful and
              distinctly yours.
            </p>
            <p className="about-intro-description about-intro-followup">
              We believe technology should make things simpler. By understanding your
              goals and working closely with you, we build digital experiences with care,
              creativity and purpose from the first idea to the final launch.
            </p>
          </div>
        </div>
        <div className="about-crane-track" aria-hidden="true">
          <Image
            className="about-crane"
            src="/collage/hero/lavender-origami-crane.png"
            alt=""
            width={1536}
            height={1024}
            priority
          />
        </div>
      </section>

      {SHOW_ABOUT_PROJECTS && (
      <section className="about-work" aria-labelledby="about-work-title">
        <div className="about-section-heading">
          <div>
            <p className="eyebrow">A FEW SELECTED IDEAS</p>
            <h2 id="about-work-title">A Few Things <span>We&apos;ve Built.</span></h2>
          </div>
          <p>A look at some of the ideas, projects and digital experiences we&apos;ve brought to life.</p>
        </div>
        <div className="about-project-grid">
          {projects.map((project) => <ProjectShowcase key={project.number} {...project} />)}
        </div>
      </section>
      )}

      {SHOW_ABOUT_TESTIMONIALS && (
      <section className="about-feedback" aria-labelledby="about-feedback-title">
        <div className="about-feedback-heading">
          <p className="eyebrow">A NOTE FROM THE OTHER SIDE</p>
          <h2 id="about-feedback-title">Words From Those<br />We&apos;ve <span>Worked With.</span></h2>
          <p className="about-feedback-notice">Placeholder content for layout only. Replace with approved feedback before publishing.</p>
        </div>
        <div className="about-testimonial-list">
          {testimonials.map((testimonial, index) => (
            <Testimonial key={`${testimonial.name}-${index}`} {...testimonial} />
          ))}
        </div>
      </section>
      )}

      <section id="project-enquiry" className="about-enquiry" aria-labelledby="about-enquiry-title">
        <div className="about-enquiry-inner">
          <div className="about-enquiry-heading">
            <p className="eyebrow">PROJECT ENQUIRY</p>
            <h2 id="about-enquiry-title">Tell Us What You&apos;re <span>Building.</span></h2>
            <p>
              Have an idea, a business problem, or an existing website that needs work?
              Tell us a little about it. We&apos;ll get back to you and discuss what would make sense.
            </p>
          </div>

          <div className="about-enquiry-layout">
            <ProjectEnquiryForm />

            <aside className="about-contact-details" aria-label="Other ways to get in touch">
              <div className="about-whatsapp-note">
                <span className="about-contact-kicker">A QUICKER HELLO</span>
                <h3>Prefer WhatsApp?</h3>
                <p>
                  Send a message and we&apos;ll pick it up. Often the quickest way to get a
                  first answer — no form, no commitment.
                </p>
                <p className="about-contact-unavailable">
                  WhatsApp contact details aren&apos;t configured yet. Email us instead and we&apos;ll be in touch.
                </p>
                <a href="mailto:stellyxtechnologies@gmail.com" className="about-email-cta">
                  Email us instead <span aria-hidden="true">↗</span>
                </a>
              </div>

              <div className="about-contact-info">
                <div>
                  <span className="about-contact-kicker">EMAIL</span>
                  <a href="mailto:stellyxtechnologies@gmail.com">stellyxtechnologies@gmail.com</a>
                </div>
                <div>
                  <span className="about-contact-kicker">PHONE</span>
                  <span className="about-contact-unavailable">Not configured</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <CommonFooter />
    </main>
  );
}
