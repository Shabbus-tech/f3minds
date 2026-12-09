import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/data";
import SplitText from "@/components/SplitText";
import Reveal from "@/components/Reveal";
import ParallaxVisual from "@/components/ParallaxVisual";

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

  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">{p.client} · {p.year}</p>
        <SplitText as="h1" className="page-title" text={p.title.toUpperCase()} />
        <p className="lead">{p.summary}</p>
      </section>
      <ParallaxVisual src={p.image} colors={p.colors} />
      <section className="section case-grid">
        <Reveal>
          <p className="eyebrow">Services</p>
          <ul className="deliverables">{p.services.map((s) => <li key={s}>{s}</li>)}</ul>
        </Reveal>
        <Reveal delay={0.1}>
          <h3 className="h3">The challenge</h3>
          <p className="body-lg">{p.challenge}</p>
          <h3 className="h3">Our approach</h3>
          <p className="body-lg">{p.approach}</p>
        </Reveal>
      </section>
      <Link href={`/work/${next.slug}`} className="next-link" data-cursor="Next">
        <span className="eyebrow">Next project</span>
        <span className="next-title">{next.title}</span>
      </Link>
    </>
  );
}
