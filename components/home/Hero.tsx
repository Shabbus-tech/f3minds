"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Magnetic from "../Magnetic";

const Sculpture = dynamic(() => import("./Sculpture"), { ssr: false });

type Mode = "pending" | "full" | "lite" | "static";

function detect(): Mode {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "static";
  try {
    const c = document.createElement("canvas");
    if (!(c.getContext("webgl2") || c.getContext("webgl"))) return "static";
  } catch {
    return "static";
  }
  const small = window.innerWidth < 900 || (navigator.hardwareConcurrency ?? 8) <= 4;
  return small ? "lite" : "full";
}

const lines = ["WE TURN", "BIG IDEAS", "INTO BIGGER", "BUSINESSES."];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [mode, setMode] = useState<Mode>("pending");
  useEffect(() => setMode(detect()), []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const copyY = useTransform(scrollYProgress, [0, 0.5], ["0%", "-30%"]);
  const copyO = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const wipe = useTransform(scrollYProgress, [0.55, 1], ["circle(0% at 62% 50%)", "circle(150% at 62% 50%)"]);
  const statement = useTransform(scrollYProgress, [0.3, 0.45, 0.55, 0.62], [0, 1, 1, 0]);

  return (
    <section ref={ref} className="hero">
      <div className="hero-sticky">
        <div className="hero-grain" aria-hidden />
        <div className="hero-3d" aria-hidden>
          {(mode === "full" || mode === "lite") && <Sculpture progress={scrollYProgress} lite={mode === "lite"} />}
          {mode === "static" && <div className="hero-fallback"><span /><span /><span /><i /></div>}
        </div>

        <motion.div className="hero-copy" style={{ y: copyY, opacity: copyO }}>
          <p className="kicker"><span className="dot" /> F3 MINDS — Minds That Move Brands.</p>
          <h1 className="hero-title">
            {lines.map((l, i) => (
              <span key={l} className="line-mask">
                <motion.span
                  className={i === 2 ? "line accent-line" : "line"}
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.1, delay: 0.15 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                >
                  {l}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.div className="hero-bottom" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.8 }}>
            <p>We combine strategy, creative thinking, digital experiences and AI-powered technology to help ambitious brands get noticed, connect with customers and grow faster.</p>
            <div className="row">
              <Magnetic><Link href="/contact" className="btn">Let&apos;s Build Something <span aria-hidden>→</span></Link></Magnetic>
              <Link href="/work" className="btn btn-line">Explore Our Work</Link>
            </div>
          </motion.div>
        </motion.div>

        <motion.p className="hero-statement" style={{ opacity: statement }} aria-hidden>
          Strategy · Creativity · Technology
        </motion.p>

        <div className="hero-scroll" aria-hidden><span>Scroll</span></div>
        <motion.div className="hero-wipe" style={{ clipPath: wipe }} aria-hidden />
      </div>
    </section>
  );
}
