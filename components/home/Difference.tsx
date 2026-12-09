"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { differentiators } from "@/lib/data";

// Node positions around the growth core (percent of the stage)
const spots = [
  { x: 50, y: 8 },
  { x: 92, y: 50 },
  { x: 50, y: 92 },
  { x: 8, y: 50 },
];

/** Scroll-driven ecosystem: each differentiator lights up and connects to the growth core. */
export default function Difference() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (p) => setActive(Math.min(3, Math.floor(p * 4.2))));
  const spin = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const coreScale = useTransform(scrollYProgress, [0, 1], [0.85, 1.1]);

  const jump = (i: number) => {
    const el = ref.current!;
    const top = el.offsetTop + ((el.offsetHeight - window.innerHeight) * (i + 0.5)) / 4.2;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <section ref={ref} className="diff">
      <div className="diff-sticky">
        <div className="diff-copy">
          <p className="label">( Our difference )</p>
          <h2 className="h-lg">WHY SETTLE FOR A SERVICE PROVIDER <span className="o">WHEN YOU CAN HAVE A GROWTH PARTNER?</span></h2>
          <p className="lede">We don&apos;t believe in disconnected marketing activities. We bring strategy, design, technology and execution together to create a complete growth ecosystem.</p>
          <div className="diff-detail">
            <AnimatePresence mode="wait">
              <motion.div key={active} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -24 }} transition={{ duration: 0.45 }}>
                <span className="diff-num">0{active + 1}</span>
                <h3>{differentiators[active].title}</h3>
                <p>{differentiators[active].text}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="diff-stage">
          <motion.svg viewBox="0 0 100 100" className="diff-orbit" style={{ rotate: spin }} aria-hidden>
            <circle cx="50" cy="50" r="42" />
            <circle cx="50" cy="50" r="30" className="inner" />
          </motion.svg>
          <svg viewBox="0 0 100 100" className="diff-links" aria-hidden>
            {spots.map((s, i) => (
              <motion.line key={i} x1="50" y1="50" x2={s.x} y2={s.y} initial={false} animate={{ pathLength: i <= active ? 1 : 0, opacity: i <= active ? 1 : 0.15 }} transition={{ duration: 0.6 }} />
            ))}
          </svg>
          <motion.div className="diff-core" style={{ scale: coreScale }}>
            <span>GROWTH</span>
            <small>{active + 1} / 4 connected</small>
          </motion.div>
          {spots.map((s, i) => (
            <button
              key={i}
              className={`diff-node ${i === active ? "on" : ""} ${i < active ? "done" : ""}`}
              style={{ left: `${s.x}%`, top: `${s.y}%` }}
              onClick={() => jump(i)}
              aria-label={differentiators[i].title}
            >
              <span className="dn">0{i + 1}</span>
              <span className="dt">{differentiators[i].title}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
