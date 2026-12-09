import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, services } from "@/lib/data";
import SplitText from "@/components/SplitText";
import Reveal from "@/components/Reveal";
import Visual from "@/components/Visual";
import ProjectCover from "@/components/ProjectCover";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: services.find((s) => s.slug === slug)?.title ?? "Service" };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = services.findIndex((s) => s.slug === slug);
  if (i < 0) notFound();
  const s = services[i];
  const next = services[(i + 1) % services.length];
  const match: Record<string, (p: (typeof projects)[number]) => boolean> = {
    "brand-strategy": (p) => p.category === "Branding",
    "web-experiences": (p) => p.kind === "Website",
    "social-media": (p) => p.category === "Social media" || p.tags.includes("Social media"),
    "content-production": (p) => p.kind === "Design",
    "ai-video-ads": (p) => p.category === "AI",
    "performance-marketing": (p) => p.tags.includes("Shopify") || p.category === "WooCommerce",
  };
  const related = projects.filter(match[s.slug] ?? (() => false)).slice(0, 2);

  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">Service 0{i + 1}</p>
        <SplitText as="h1" className="page-title" text={s.title.toUpperCase()} />
        <p className="lead">{s.description}</p>
      </section>
      <section className="section two-col">
        <Reveal>
          <h3 className="h3">What you get</h3>
          <ul className="deliverables">
            {s.deliverables.map((d) => <li key={d}>{d}</li>)}
          </ul>
          <Link href={`/contact?mix=${s.slug}`} className="btn">Talk to us about {s.title}</Link>
        </Reveal>
        <Reveal delay={0.15}>
          <Visual src={`/assets/hf/service-${s.slug}.jpg`} colors={["#c6ff3d", "#14321c"]} className="tall-visual" />
        </Reveal>
      </section>
      {related.length > 0 && (
        <section className="section">
          <p className="eyebrow">Related work</p>
          <div className="grid-2">
            {related.map((p) => (
              <Link key={p.slug} href={`/work/${p.slug}`} className="work-tile" data-cursor="View">
                <ProjectCover p={p} className="zoom" />
                <span>{p.title}</span>
              </Link>
            ))}
          </div>
        </section>
      )}
      <Link href={`/services/${next.slug}`} className="next-link" data-cursor="Next">
        <span className="eyebrow">Next service</span>
        <span className="next-title">{next.title}</span>
      </Link>
    </>
  );
}
