import Link from "next/link";
import { Suspense } from "react";
import ContactForm from "../ContactForm";

export default function FinalCta() {
  return (
    <section className="final" id="contact" aria-labelledby="final-h">
      <div className="final-copy" data-reveal>
        <p className="label">Get in touch</p>
        <h2 id="final-h" className="h2">READY TO MAKE YOUR <span className="o">NEXT MOVE?</span></h2>
        <p className="sec-sub">Let&apos;s turn your business challenges into meaningful opportunities. Tell us a little about your goals and we&apos;ll come back with ideas.</p>
        <ul className="final-points">
          <li>No-obligation first conversation</li>
          <li>India and international clients</li>
          <li>One partner for marketing, brand and technology</li>
        </ul>
        <Link href="/work" className="tlink">Explore Our Work →</Link>
      </div>
      <div className="final-form" data-reveal>
        <Suspense><ContactForm compact source="Homepage" /></Suspense>
      </div>
    </section>
  );
}
