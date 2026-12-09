import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services } from "@/lib/data";
import SplitText from "@/components/SplitText";
import Reveal from "@/components/Reveal";
import Motif from "@/components/home/Motifs";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return { title: s?.title ?? "Service", description: s?.description };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = services.findIndex((s) => s.slug === slug);
  if (i < 0) notFound();
  const s = services[i];
  const next = services[(i + 1) % services.length];

  return (
    <>
      <section className="page-hero">
        <p className="label">( {s.num} — {s.title} )</p>
        <SplitText as="h1" className="page-title" text={s.headline.toUpperCase()} />
        <p className="lede">{s.description}</p>
      </section>
      <section className="section svc-detail">
        <Reveal className={`chapter-visual chapter-${s.motif}`}><Motif type={s.motif} /></Reveal>
        <Reveal delay={0.1}>
          <p className="label">What&apos;s included</p>
          <ul className="caps">
            {s.capabilities.map((c, j) => <li key={c}><span>{String(j + 1).padStart(2, "0")}</span>{c}</li>)}
          </ul>
          <Link href={`/contact?service=${s.slug}`} className="btn">Talk to us about {s.short} <span aria-hidden>→</span></Link>
        </Reveal>
      </section>
      <Link href={`/services/${next.slug}`} className="next-link" data-cursor="Next">
        <span className="label">Next service</span>
        <span className="next-title">{next.title}</span>
      </Link>
    </>
  );
}
