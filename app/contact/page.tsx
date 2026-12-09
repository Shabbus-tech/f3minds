import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = { title: "Contact", description: "Tell us about your business and goals and we'll come back with ideas. contact@f3minds.com" };

export default function ContactPage() {
  return (
    <section className="final contact-page" aria-labelledby="contact-h">
      <div className="final-copy">
        <p className="label">Contact</p>
        <h1 id="contact-h" className="page-title">READY TO MAKE YOUR <span className="o">NEXT MOVE?</span></h1>
        <p className="sec-sub">Let&apos;s turn your business challenges into meaningful opportunities. Tell us a little about your goals and we&apos;ll reply with ideas and next steps.</p>
        <ul className="final-points">
          <li>No-obligation first conversation</li>
          <li>India and international clients</li>
          <li>One partner for marketing, brand and technology</li>
        </ul>
        <p className="muted">Prefer email? <a className="link" href="mailto:contact@f3minds.com">contact@f3minds.com</a></p>
        <p className="muted">Not sure where to start? <Link className="link" href="/#growth-check">Try the Growth Opportunity Finder</Link></p>
      </div>
      <div className="final-form">
        <Suspense><ContactForm source="Contact page" /></Suspense>
      </div>
    </section>
  );
}
