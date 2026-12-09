"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import ScrollVideo from "./ScrollVideo";
import AssetImage from "./AssetImage";
import Magnetic from "./Magnetic";

const Hero3D = dynamic(() => import("./Hero3D"), { ssr: false });

/** Scene 1: the centerpiece rises out of smoke with giant type behind it. Scroll drives everything. */
export default function HeroReveal() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [noVideo, setNoVideo] = useState(false);

  const leftX = useTransform(scrollYProgress, [0, 0.5], ["0vw", "-22vw"]);
  const rightX = useTransform(scrollYProgress, [0, 0.5], ["0vw", "22vw"]);
  const titleOpacity = useTransform(scrollYProgress, [0.3, 0.5], [1, 0]);
  const objScale = useTransform(scrollYProgress, [0, 0.7], [1, 1.15]);
  const objX = useTransform(scrollYProgress, [0.45, 0.75], ["0%", "35%"]);
  const objY = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);
  const smoke = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const introOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);
  const outro = useTransform(scrollYProgress, [0.5, 0.7], [0, 1]);
  const outroY = useTransform(scrollYProgress, [0.5, 0.7], [40, 0]);

  return (
    <section ref={ref} className="scene scene-hero">
      <div className="scene-sticky">
        <ScrollVideo src="/assets/hf/reveal.mp4" progress={scrollYProgress} className="scene-video" onMissing={() => setNoVideo(true)} />
        {noVideo && <motion.div className="smoke" style={{ opacity: smoke }} aria-hidden />}
        <div className="scene-glow" aria-hidden />

        <h1 className="giant" aria-label="F3 Minds">
          <motion.span style={{ x: leftX, opacity: titleOpacity }}>F3</motion.span>
          <motion.span style={{ x: rightX, opacity: titleOpacity }}>MINDS</motion.span>
        </h1>

        <motion.div className="hero-object" style={{ scale: objScale, y: objY, x: objX }}>
          <AssetImage
            src="/assets/hf/hero-object.png"
            alt="F3 Minds centerpiece"
            className="hero-object-img"
            fallback={<div className="hero-canvas"><Hero3D /></div>}
          />
        </motion.div>

        <motion.div className="hero-intro" style={{ opacity: introOpacity }}>
          <p className="eyebrow">AI-powered marketing agency</p>
          <span className="scroll-cue">Scroll to reveal</span>
        </motion.div>

        <motion.div className="hero-outro" style={{ opacity: outro, y: outroY }}>
          <p>Fast ideas. Fearless creative. Future-ready growth.</p>
          <p className="muted">Strategy, social and performance, with cinematic visuals generated in our Higgsfield studio.</p>
          <div className="row">
            <Magnetic><Link href="/contact" className="btn">Start a project</Link></Magnetic>
            <Link href="/work" className="btn btn-ghost">See the work</Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
