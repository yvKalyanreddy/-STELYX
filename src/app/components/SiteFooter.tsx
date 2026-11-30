import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer-bottom">
        <Link className="brand" href="/">
          <span className="brand-mark">✳</span>
          <span>STELLYX</span>
        </Link>
        <span>© {new Date().getFullYear()} STELLYX. Built with intention.</span>
      </div>
    </footer>
  );
}
