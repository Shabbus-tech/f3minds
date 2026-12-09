import Link from "next/link";
import { services } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <Link href="/" className="footer-logo">F3 MINDS</Link>
          <p className="footer-tag">Minds That Move Brands.</p>
          <p className="muted">We turn strategy, creativity and technology into meaningful business growth.</p>
          <Link href="/contact" className="btn btn-sm">Start a Conversation</Link>
          <a href="mailto:contact@f3minds.com" className="footer-mail">contact@f3minds.com</a>
        </div>
        <nav aria-label="Footer navigation">
          <p className="label">Navigation</p>
          <Link href="/">Home</Link>
          <Link href="/services">Services</Link>
          <Link href="/work">Work</Link>
          <Link href="/about">About</Link>
          <Link href="/#growth-check">Growth Opportunity Finder</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <nav aria-label="Services">
          <p className="label">Services</p>
          {services.map((s) => <Link key={s.slug} href={`/services/${s.slug}`}>{s.short}</Link>)}
        </nav>
      </div>
      <div className="footer-base">
        <span>Copyright © 2026 F3 Minds. All rights reserved.</span>
        <span>India · Worldwide</span>
      </div>
    </footer>
  );
}
