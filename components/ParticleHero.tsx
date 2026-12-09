"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Magnetic from "./Magnetic";
import Scramble from "./Scramble";

const ParticleField = dynamic(() => import("./ParticleField"), { ssr: false });

/** Particles form F3 MINDS, scatter from the cursor, then morph into a sphere and a galaxy on scroll. */
export default function ParticleHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const a = useTransform(scrollYProgress, [0, 0.12], [1, 0]);
  const b = useTransform(scrollYProgress, [0.25, 0.35, 0.5, 0.6], [0, 1, 1, 0]);
  const bY = useTransform(scrollYProgress, [0.25, 0.6], [60, -60]);
  const c = useTransform(scrollYProgress, [0.72, 0.85], [0, 1]);
  const cY = useTransform(scrollYProgress, [0.72, 0.85], [60, 0]);
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section ref={ref} className="phero">
      <div className="phero-sticky">
        <div className="phero-bg" aria-hidden />
        <div className="phero-canvas"><ParticleField progress={scrollYProgress} /></div>
        <h1 className="sr-only">F3 Minds, an AI-powered marketing agency</h1>

        <motion.div className="phero-a" style={{ opacity: a }}>
          <p className="eyebrow"><Scramble text="AI-POWERED MARKETING AGENCY" /></p>
          <p className="phero-hint">Move through the particles · click for a shockwave · scroll to transform</p>
        </motion.div>

        <motion.div className="phero-b" style={{ opacity: b, y: bY }}>
          <p className="eyebrow">Find · Forge · Fly</p>
          <h2>Ideas that pull<br />the whole world<br /><em>into orbit.</em></h2>
        </motion.div>

        <motion.div className="phero-c" style={{ opacity: c, y: cY }}>
          <h2>We make brands<br /><em>impossible to ignore.</em></h2>
          <div className="row">
            <Magnetic><Link href="/contact" className="btn">Start a project</Link></Magnetic>
            <Link href="/work" className="btn btn-ghost">See our work</Link>
          </div>
        </motion.div>

        <div className="phero-progress"><motion.div style={{ scaleY: bar }} /></div>
      </div>
    </section>
  );
}
