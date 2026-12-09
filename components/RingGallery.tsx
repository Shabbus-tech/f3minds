"use client";
import Link from "next/link";
import { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { projects } from "@/lib/data";
import ProjectCover from "./ProjectCover";

const items = [
  ...projects.filter((p) => p.kind === "Design").slice(0, 7),
  ...projects.filter((p) => p.kind === "Website").slice(0, 5),
];

/** A 3D ring of projects that spins with scroll and can be dragged. */
export default function RingGallery() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const drag = useMotionValue(0);
  const dragS = useSpring(drag, { stiffness: 80, damping: 20 });
  const scrollRot = useTransform(scrollYProgress, [0, 1], [20, -340]);
  const rotateY = useTransform([scrollRot, dragS] as const, ([s, d]: number[]) => s + d);
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [-14, -6, -14]);
  const scale = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0.7, 1, 1, 0.85]);
  const titleScale = useTransform(scrollYProgress, [0, 1], [0.9, 1.15]);
  const step = 360 / items.length;

  return (
    <section ref={ref} className="ring">
      <div
        className="ring-sticky"
        onPointerDown={(e) => {
          const startX = e.clientX;
          const start = drag.get();
          const move = (ev: PointerEvent) => drag.set(start + (ev.clientX - startX) * 0.35);
          const up = () => {
            window.removeEventListener("pointermove", move);
            window.removeEventListener("pointerup", up);
          };
          window.addEventListener("pointermove", move);
          window.addEventListener("pointerup", up);
        }}
        data-cursor="Drag"
      >
        <motion.div className="ring-title" style={{ scale: titleScale }}>
          <p className="eyebrow">Selected work</p>
          <h2>OUR<br />WORK</h2>
          <Link href="/work" className="btn btn-sm">All {projects.length} projects</Link>
        </motion.div>
        <motion.div className="ring-stage" style={{ scale }}>
          <motion.div className="ring-spin" style={{ rotateY, rotateX }}>
            {items.map((p, i) => (
              <Link
                key={p.slug}
                href={`/work/${p.slug}`}
                className="ring-card"
                style={{ transform: `rotateY(${i * step}deg) translateZ(var(--ring-r))` }}
                draggable={false}
                onClick={(e) => { if (Math.abs(drag.getVelocity()) > 50) e.preventDefault(); }}
              >
                <ProjectCover p={p} />
                <span className="ring-label">{p.title}</span>
              </Link>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
