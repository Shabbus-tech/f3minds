"use client";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { projects } from "@/lib/data";
import Visual from "./Visual";

/** Vertical scroll moves the case studies sideways. */
export default function HorizontalWork() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-62%"]);

  return (
    <section ref={ref} className="hwork">
      <div className="hwork-sticky">
        <motion.div className="hwork-track" style={{ x }}>
          <div className="hwork-intro">
            <p className="eyebrow">Selected work</p>
            <h2 className="display">Campaigns people stop scrolling for.</h2>
            <Link href="/work" className="btn btn-ghost">All projects</Link>
          </div>
          {projects.map((p, i) => (
            <Link key={p.slug} href={`/work/${p.slug}`} className="hwork-card" data-cursor="View">
              <motion.div className="hwork-media" whileHover={{ scale: 0.97 }} transition={{ duration: 0.5 }}>
                <Visual src={p.image} colors={p.colors} className="zoom" />
              </motion.div>
              <div className="hwork-meta">
                <span>0{i + 1} · {p.category}</span>
                <h3>{p.title}</h3>
              </div>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
