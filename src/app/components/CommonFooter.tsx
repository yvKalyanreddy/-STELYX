import Link from "next/link";
import styles from "./CommonFooter.module.css";

const hexagonRows = Array.from({ length: 6 }, (_, row) => row);
const hexagonsPerRow = Array.from({ length: 40 }, (_, column) => column);

export default function CommonFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.hexGrid} aria-hidden="true">
        {hexagonRows.map((row) => (
          <div
            className={`${styles.hexRow} ${row % 2 === 1 ? styles.offset : ""}`}
            key={row}
          >
            {hexagonsPerRow.map((column) => (
              <span className={styles.hexagon} data-tone={column % 3} key={column}>
                <svg viewBox="0 0 100 115.47" focusable="false">
                  <polygon points="50,0 100,28.8675 100,86.6025 50,115.47 0,86.6025 0,28.8675" />
                </svg>
              </span>
            ))}
          </div>
        ))}
      </div>

      <div className={styles.footerContent}>
        <div className={styles.getInTouch}>
          <p className={styles.eyebrow}>GET IN TOUCH</p>
          <div className={styles.contactList}>
            <div className={styles.contactItem}>
              <span className={styles.contactEmoji} aria-hidden="true">☎</span>
              <div>
                <span className={styles.contactLabel}>CONTACT</span>
                <span className={styles.contactValue}>Details coming soon</span>
              </div>
            </div>
            <div className={styles.contactItem}>
              <span className={styles.contactEmoji} aria-hidden="true">✉</span>
              <div>
                <span className={styles.contactLabel}>EMAIL</span>
                <span className={styles.contactValue}>stellyxtechnologies@gmail.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.socials}>
          <span className={styles.socialLabel}>FOLLOW US</span>
          <div className={styles.socialButtons}>
            <a
              className={styles.socialButton}
              href="https://www.instagram.com/stellyxtechnologies/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit STELLYX on Instagram"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle className={styles.instagramDot} cx="17.5" cy="6.5" r="0.8" />
              </svg>
            </a>
            <button type="button" className={styles.socialButton} aria-label="LinkedIn (coming soon)">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5.2 3.5a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4ZM3.4 9.5H7v11H3.4v-11Zm5.8 0h3.5V11h.05c.5-.95 1.7-1.95 3.5-1.95 3.75 0 4.45 2.45 4.45 5.65v5.8h-3.65v-5.15c0-1.25-.02-2.85-1.75-2.85-1.75 0-2 1.35-2 2.75v5.25H9.2v-11Z" />
              </svg>
            </button>
            <button type="button" className={styles.socialButton} aria-label="WhatsApp (coming soon)">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.7a8.5 8.5 0 1 1 16.3-3.8Z" />
                <path d="M8.5 8.5c.3-.6.6-.6.9-.6h.5c.2 0 .4.1.5.4l.8 1.8c.1.2.1.4-.1.6l-.6.7c-.2.2-.2.4 0 .7.6 1 1.4 1.7 2.4 2.3.3.2.5.2.7-.1l.8-.9c.2-.2.4-.3.6-.2l1.8.9c.3.1.4.3.4.5 0 .3-.2 1.3-.9 1.8-.6.5-1.4.7-2.3.5-1.1-.3-2.4-.9-3.7-2.1-1.2-1.1-2-2.5-2.3-3.6-.3-1 .1-2 .5-2.7Z" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <Link className={styles.brand} href="/">
          <img className={styles.brandMark} src="/favicon.svg" alt="" width="28" height="28" />
          <span>STELLYX</span>
        </Link>
        <span>© {new Date().getFullYear()} STELLYX. Built with intention.</span>
      </div>
    </footer>
  );
}
