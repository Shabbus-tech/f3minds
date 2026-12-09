import Link from "next/link";
import { featuredProjects } from "@/lib/data";
import ProjectCover from "../ProjectCover";

export default function Portfolio() {
  const [lead, ...rest] = featuredProjects;
  return (
    <section className="portfolio" id="work" aria-labelledby="work-h">
      <header className="sec-head split" data-reveal>
        <div>
          <p className="label">Selected work</p>
          <h2 id="work-h" className="h2">OUR WORK SPEAKS FOR ITSELF.</h2>
        </div>
        <Link href="/work" className="btn btn-line">Explore Our Work</Link>
      </header>
      <article className="p-lead" data-reveal>
        <Link href={`/work/${lead.slug}`} className="p-media" aria-label={`View ${lead.title}`}><ProjectCover p={lead} /></Link>
        <div className="p-info">
          <p className="p-meta">{lead.industry}</p>
          <h3>{lead.title}</h3>
          <p className="p-desc">{lead.summary}</p>
          <p className="p-del"><span>Delivered</span>{lead.delivered?.join(" · ")}</p>
          <Link href={`/work/${lead.slug}`} className="tlink">View project →</Link>
        </div>
      </article>
      <div className="p-grid">
        {rest.map((p) => (
          <article key={p.slug} className="p-item" data-reveal>
            <Link href={`/work/${p.slug}`} className="p-media" aria-label={`View ${p.title}`}><ProjectCover p={p} /></Link>
            <p className="p-meta">{p.industry}</p>
            <h3>{p.title}</h3>
            <p className="p-desc">{p.summary}</p>
            <p className="p-del"><span>Delivered</span>{p.delivered?.join(" · ")}</p>
            <Link href={`/work/${p.slug}`} className="tlink">View project →</Link>
          </article>
        ))}
      </div>
    </section>
  );
}
