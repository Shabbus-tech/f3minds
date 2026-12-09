"use client";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { featuredProjects, type Project } from "@/lib/data";
import ProjectCover from "../ProjectCover";

function Row({ p, i }: { p: Project; i: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const clip = useTransform(scrollYProgress, [0, 0.35], ["inset(18% 12% 18% 12%)", "inset(0% 0% 0% 0%)"]);

  return (
    <Link ref={ref} href={`/work/${p.slug}`} className={`wrow ${i % 2 ? "rev" : ""}`} data-cursor="View">
      <motion.div className="wrow-media" style={{ clipPath: clip }}>
        <motion.div className="wrow-img" style={{ y }}>
          <ProjectCover p={p} />
        </motion.div>
      </motion.div>
      <div className="wrow-info">
        <span className="wrow-n">{String(i + 1).padStart(2, "0")}</span>
        <p className="wrow-cat">{p.kind} — {p.tags.join(" · ")}</p>
        <h3>{p.title}</h3>
        <p className="wrow-desc">{p.summary}</p>
        <span className="arrow-link">View project <span aria-hidden>→</span></span>
      </div>
    </Link>
  );
}

export default function Work() {
  return (
    <section className="work" id="work">
      <header className="work-head">
        <p className="label">( Selected work )</p>
        <h2 className="h-xxl">LESS TALK.<br /><span className="o">MORE WORK.</span></h2>
        <p className="lede">Ideas are only as good as what they become. Explore the digital experiences, brands and solutions we&apos;ve brought to life.</p>
      </header>
      <div className="wrows">
        {featuredProjects.map((p, i) => <Row key={p.slug} p={p} i={i} />)}
      </div>
      <div className="center"><Link href="/work" className="btn btn-line">See all projects</Link></div>
    </section>
  );
}
