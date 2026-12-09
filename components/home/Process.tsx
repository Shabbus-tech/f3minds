"use client";
import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { processSteps } from "@/lib/data";

/** Horizontal journey: vertical scroll moves through the five stages; the active one lights up. */
export default function Process() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-58%"]);
  const fill = useTransform(scrollYProgress, [0, 1], [0.04, 1]);
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (p) => setActive(Math.min(4, Math.floor(p * 5))));

  return (
    <section ref={ref} className="proc">
      <div className="proc-sticky">
        <div className="proc-head">
          <p className="label">( Our process )</p>
          <h2 className="h-lg">FROM FIRST THOUGHT TO <span className="o">REAL-WORLD IMPACT.</span></h2>
        </div>
        <div className="proc-rail"><motion.div style={{ scaleX: fill }} /></div>
        <motion.ol className="proc-track" style={{ x }}>
          {processSteps.map((s, i) => (
            <li key={s.n} className={`proc-step ${i === active ? "on" : ""} ${i < active ? "done" : ""}`}>
              <span className="proc-n">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </motion.ol>
        <div className="proc-dots" aria-hidden>
          {processSteps.map((s, i) => <span key={s.n} className={i <= active ? "on" : ""} />)}
        </div>
      </div>
    </section>
  );
}
