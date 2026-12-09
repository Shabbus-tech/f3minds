"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

const para =
  "Every business has the potential to become something bigger. But growth takes more than just showing up online. It takes the right strategy, compelling creativity, technology that works and marketing that delivers.";
const highlight = new Set(["strategy,", "creativity,", "technology", "marketing"]);

function Word({ w, p, r }: { w: string; p: MotionValue<number>; r: [number, number] }) {
  const o = useTransform(p, r, [0.15, 1]);
  return <motion.span style={{ opacity: o }} className={highlight.has(w) ? "hl" : undefined}>{w} </motion.span>;
}

/** Text-led manifesto on warm white: the headline splits apart, the paragraph lights up as you read. */
export default function Thinking() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x1 = useTransform(scrollYProgress, [0, 0.6], ["-8%", "4%"]);
  const x2 = useTransform(scrollYProgress, [0, 0.6], ["10%", "-4%"]);
  const underline = useTransform(scrollYProgress, [0.25, 0.42], [0, 1]);
  const paraRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: pp } = useScroll({ target: paraRef, offset: ["start 0.85", "end 0.5"] });
  const words = para.split(" ");

  return (
    <section ref={ref} className="thinking" id="thinking">
      <p className="label">( Our thinking )</p>
      <h2 className="thinking-title">
        <motion.span style={{ x: x1 }} className="t-line">GOOD IDEAS ARE <em>EVERYWHERE.</em></motion.span>
        <motion.span style={{ x: x2 }} className="t-line">
          GREAT EXECUTION <span className="isnt">ISN&apos;T.<motion.i style={{ scaleX: underline }} /></span>
        </motion.span>
      </h2>
      <div className="thinking-body" ref={paraRef}>
        <p className="thinking-para">
          {words.map((w, i) => <Word key={i} w={w} p={pp} r={[i / words.length, (i + 1) / words.length]} />)}
        </p>
        <div className="thinking-side">
          <p className="big-quote">That&apos;s where F3 Minds comes in.</p>
          <p>We bring everything together to turn possibilities into measurable progress.</p>
        </div>
      </div>
    </section>
  );
}
