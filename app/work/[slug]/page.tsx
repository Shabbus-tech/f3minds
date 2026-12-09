import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BEHANCE_URL, projects } from "@/lib/data";
import SplitText from "@/components/SplitText";
import Reveal from "@/components/Reveal";
import ProjectCover from "@/components/ProjectCover";
import Magnetic from "@/components/Magnetic";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: projects.find((p) => p.slug === slug)?.title ?? "Project" };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = projects.findIndex((p) => p.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  const isWeb = p.kind === "Website";

  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">{p.kind} · {p.category}</p>
        <SplitText as="h1" className="page-title" text={p.title.toUpperCase()} />
        <p className="lead">{p.summary}</p>
        <div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
        <div className="row">
          {p.url ? (
            <Magnetic>
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn" data-cursor="Open">
                {isWeb ? "Visit live site ↗" : "View full case study on Behance ↗"}
              </a>
            </Magnetic>
          ) : (
            <span className="muted small">{isWeb ? "Live link available on request." : ""}</span>
          )}
          <Link href="/contact" className="btn btn-ghost">Start a similar project</Link>
        </div>
      </section>
      <Reveal className="case-cover">
        <ProjectCover p={p} />
      </Reveal>
      {!isWeb && (
        <section className="section">
          <p className="muted">More design work on <a href={BEHANCE_URL} target="_blank" rel="noopener noreferrer" className="link">Behance ↗</a></p>
        </section>
      )}
      <Link href={`/work/${next.slug}`} className="next-link" data-cursor="Next">
        <span className="eyebrow">Next project</span>
        <span className="next-title">{next.title}</span>
      </Link>
    </>
  );
}
