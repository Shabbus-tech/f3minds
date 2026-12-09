"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Magnetic from "../Magnetic";

const CubeField = dynamic(() => import("./CubeField"), { ssr: false });

type Mode = "pending" | "full" | "lite" | "static";
function detect(): Mode {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "static";
  try {
    const c = document.createElement("canvas");
    if (!(c.getContext("webgl2") || c.getContext("webgl"))) return "static";
  } catch {
    return "static";
  }
  return window.innerWidth < 900 || (navigator.hardwareConcurrency ?? 8) <= 4 ? "lite" : "full";
}

const words = ["WE TURN", "BIG IDEAS", "INTO BIGGER", "BUSINESSES."];

/** Version B hero: warm-white editorial page, a kinetic block field that builds a staircase as you scroll. */
export default function HeroB() {
  const ref = useRef<HTMLElement>(null);
  const [mode, setMode] = useState<Mode>("pending");
  useEffect(() => setMode(detect()), []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const fieldY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const darken = useTransform(scrollYProgress, [0.7, 1], [0, 1]);

  return (
    <section ref={ref} className="b-hero">
      <div className="b-hero-sticky">
        <header className="b-hero-meta">
          <span>F3 MINDS — Minds That Move Brands.</span>
          <span>Strategy · Creativity · Technology</span>
          <span>India / Worldwide</span>
        </header>
        <motion.div className="b-field" style={{ y: fieldY }} aria-hidden>
          {(mode === "full" || mode === "lite") && <CubeField progress={scrollYProgress} lite={mode === "lite"} />}
          {mode === "static" && <div className="b-field-static">{Array.from({ length: 24 }).map((_, i) => <i key={i} style={{ height: `${10 + i * 3.4}%` }} />)}</div>}
        </motion.div>
        <motion.h1 className="b-title" style={{ y: titleY }}>
          {words.map((w, i) => (
            <span key={w} className="b-line-mask">
              <motion.span
                className={`b-line ${i === 2 ? "o" : ""} ${i % 2 ? "indent" : ""}`}
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.1, delay: 0.1 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </motion.h1>
        <div className="b-hero-foot">
          <p>We combine strategy, creative thinking, digital experiences and AI-powered technology to help ambitious brands get noticed, connect with customers and grow faster.</p>
          <div className="row">
            <Magnetic><Link href="/contact" className="btn btn-dark">Let&apos;s Build Something <span aria-hidden>→</span></Link></Magnetic>
            <Link href="/work" className="btn btn-outline-dark">Explore Our Work</Link>
          </div>
        </div>
        <motion.div className="b-darken" style={{ opacity: darken }} aria-hidden />
      </div>
    </section>
  );
}
