import Link from "next/link";
import { clients, industries, projects } from "@/lib/data";

/** Credibility straight after the hero: real clients, real work, real industries. */
export default function Trust() {
  const websites = projects.filter((p) => p.kind === "Website").length;
  const designs = projects.filter((p) => p.kind === "Design").length;
  return (
    <section className="trust" aria-labelledby="trust-h">
      <div className="trust-row">
        <h2 id="trust-h" className="trust-label">Brands we&apos;ve built for</h2>
        <ul className="logos">
          {clients.map((c) => <li key={c}>{c}</li>)}
        </ul>
      </div>
      <div className="trust-grid">
        <div data-reveal>
          <p className="t-num">{websites}</p>
          <p className="t-text">websites designed and developed, from luxury e-commerce to enterprise and SaaS.</p>
        </div>
        <div data-reveal>
          <p className="t-num">{designs}</p>
          <p className="t-text">design projects across apps, landing pages, branding and packaging.</p>
          <a href="https://www.behance.net/ferozshaik665e" target="_blank" rel="noopener noreferrer" className="tlink">See them on Behance ↗</a>
        </div>
        <div data-reveal>
          <p className="t-text strong">Industries we understand</p>
          <ul className="t-ind">{industries.map((d) => <li key={d.name}>{d.name}</li>)}</ul>
        </div>
      </div>
      <div className="trust-cta"><Link href="/work" className="tlink">Browse all {projects.length} projects →</Link></div>
    </section>
  );
}
