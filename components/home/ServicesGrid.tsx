import Link from "next/link";
import { services } from "@/lib/data";
import Motif from "./Motifs";

export default function ServicesGrid() {
  return (
    <section className="services" id="services" aria-labelledby="svc-h">
      <header className="sec-head split" data-reveal>
        <div>
          <p className="label">Services</p>
          <h2 id="svc-h" className="h2">EVERYTHING YOUR BRAND NEEDS TO GROW.</h2>
        </div>
        <p className="sec-sub">Strategy, creativity and technology under one roof. Use one service, or bring them together.</p>
      </header>
      <div className="svc-grid">
        {services.map((s) => (
          <article key={s.slug} className="svc-tile" data-reveal>
            <div className="svc-vis" aria-hidden><Motif type={s.motif} /></div>
            <div className="svc-body">
              <p className="svc-name"><span>{s.num}</span>{s.title}</p>
              <h3>{s.headline}</h3>
              <p className="svc-desc">{s.description}</p>
              <ul className="chips">{s.capabilities.slice(0, 4).map((c) => <li key={c}>{c}</li>)}</ul>
              <Link href={`/services/${s.slug}`} className="tlink">Learn more about {s.short} <span aria-hidden>→</span></Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
