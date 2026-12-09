import Link from "next/link";
import { engagementModels } from "@/lib/data";

export default function Engagement({ toPage = false }: { toPage?: boolean }) {
  return (
    <section className="engage" aria-labelledby="eng-h">
      <header className="sec-head split" data-reveal>
        <div>
          <p className="label">Engagement models</p>
          <h2 id="eng-h" className="h2">FLEXIBLE WAYS TO WORK TOGETHER.</h2>
        </div>
        <p className="sec-sub">Start with a single project or build a long-term partnership. We&apos;ll recommend what fits.</p>
      </header>
      <div className="eng-cols">
        {engagementModels.map((m, i) => (
          <div key={m.slug} className={`eng-col ${i === 1 ? "feat" : ""}`} data-reveal>
            <p className="eng-n">0{i + 1}</p>
            <h3>{m.name}</h3>
            <p className="eng-for"><span>Suitable for</span>{m.suits}</p>
            <dl>
              <div><dt>Scope</dt><dd>{m.rows.Scope}</dd></div>
              <div><dt>Duration</dt><dd>{m.rows.Duration}</dd></div>
              <div><dt>Rhythm</dt><dd>{m.rows.Rhythm}</dd></div>
            </dl>
            <Link href={toPage ? `/contact?model=${m.slug}` : `/contact?model=${m.slug}`} className={`btn ${i === 1 ? "" : "btn-line"}`}>Enquire about {m.name} <span aria-hidden>→</span></Link>
          </div>
        ))}
      </div>
    </section>
  );
}
