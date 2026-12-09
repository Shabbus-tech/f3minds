import Link from "next/link";

/** Clarity-first hero: message on the left, a restrained F3 mark on the right. */
export default function Hero() {
  return (
    <section className="h-hero">
      <div className="h-hero-copy">
        <p className="kicker"><span className="kdot" aria-hidden /> F3 MINDS — Minds That Move Brands.</p>
        <h1 className="h-hero-title">
          <span className="hl-line">WE TURN BIG IDEAS</span>
          <span className="hl-line">INTO <em>BIGGER</em> BUSINESSES.</span>
        </h1>
        <p className="h-hero-sub">
          We combine digital marketing, branding, creative design and technology to help businesses attract customers, build stronger brands and grow with confidence.
        </p>
        <div className="h-hero-cta">
          <Link href="#contact" className="btn btn-lg">Let&apos;s Talk About Your Growth <span aria-hidden>→</span></Link>
          <Link href="#services" className="btn btn-line btn-lg">Explore Our Services</Link>
        </div>
        <ul className="h-hero-list" aria-label="What we do">
          <li>Digital Marketing</li><li>Branding</li><li>Websites</li><li>AI Solutions</li><li>Apps</li><li>Creative Production</li>
        </ul>
      </div>
      <div className="h-hero-visual" aria-hidden>
        <svg viewBox="0 0 480 480">
          <circle cx="240" cy="240" r="226" className="r1" />
          <circle cx="240" cy="240" r="170" className="r2" />
          <circle cx="240" cy="240" r="114" className="r3" />
          <path d="M240 14 A226 226 0 0 1 466 240" className="a1" />
          <path d="M240 70 A170 170 0 0 1 410 240" className="a2" />
          <path d="M240 126 A114 114 0 0 1 354 240" className="a3" />
          <circle cx="240" cy="240" r="62" className="core" />
          <text x="240" y="254" textAnchor="middle" className="mono">F3</text>
          <text x="226" y="18" textAnchor="end" className="tag">FLOURISH</text>
          <text x="226" y="74" textAnchor="end" className="tag">FIND</text>
          <text x="226" y="130" textAnchor="end" className="tag">FRAME</text>
        </svg>
      </div>
    </section>
  );
}
