import Link from "next/link";
import WordTicker from "./WordTicker";

/** Panel hero: giant three-line headline, the middle line slides through what we do. */
export default function Hero() {
  return (
    <section className="h-hero">
      <div className="h-panel">
        <div className="h-hero-copy">
          <h1 className="h-hero-title">
            <span className="hl-line">We turn big ideas</span>
            <WordTicker />
            <span className="hl-line">into <em>bigger</em> businesses.</span>
          </h1>
          <p className="h-hero-sub">
            We combine digital marketing, branding, creative design and technology to help businesses attract customers, build stronger brands and grow with confidence.
          </p>
          <div className="h-hero-cta">
            <Link href="#contact" className="btn btn-lg btn-pill">Let&apos;s Talk About Your Growth <span aria-hidden>→</span></Link>
            <Link href="#services" className="btn btn-line btn-lg btn-pill">Explore Our Services</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
