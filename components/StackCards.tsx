"use client";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { services } from "@/lib/data";

const looks: { bg: string; fg: string }[] = [
  { bg: "linear-gradient(135deg,#c6ff3d,#5fd35a)", fg: "#07120a" },
  { bg: "linear-gradient(135deg,#7b5cff,#2b0fa8)", fg: "#f2e8cf" },
  { bg: "linear-gradient(135deg,#ff7ab6,#ff4d4d)", fg: "#1a0610" },
  { bg: "linear-gradient(135deg,#5ec8ff,#1f5bff)", fg: "#03111f" },
  { bg: "linear-gradient(135deg,#f2e8cf,#e6c88a)", fg: "#1a140a" },
  { bg: "linear-gradient(135deg,#111,#2a2a2a)", fg: "#c6ff3d" },
];

function Card({ i, total, progress }: { i: number; total: number; progress: MotionValue<number> }) {
  const s = services[i];
  const start = i / total;
  const scale = useTransform(progress, [start, 1], [1, 1 - (total - i) * 0.04]);
  const rotate = useTransform(progress, [start, 1], [0, (i % 2 ? 1 : -1) * (total - i) * 0.6]);
  const look = looks[i % looks.length];
  return (
    <div className="stack-slot">
      <motion.div className="stack-card" style={{ scale, rotate, background: look.bg, color: look.fg, top: `calc(10vh + ${i * 28}px)` }}>
        <div className="stack-top">
          <span>0{i + 1} / 0{total}</span>
          <span>{s.deliverables.slice(0, 2).join(" · ")}</span>
        </div>
        <h3>{s.title}</h3>
        <div className="stack-bottom">
          <p>{s.description}</p>
          <Link href={`/services/${s.slug}`} className="stack-link" style={{ borderColor: look.fg }} data-cursor="Explore">
            Explore →
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

/** Full-screen service cards that pile up and tilt as you scroll. */
export default function StackCards() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <section className="stack">
      <div className="stack-head">
        <p className="eyebrow">What we do</p>
        <h2 className="display">Six ways we make you unmissable.</h2>
      </div>
      <div ref={ref}>
        {services.map((_, i) => (
          <Card key={i} i={i} total={services.length} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  );
}
