"use client";
import { useLayoutEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/** Giant text filled with living colour. Scroll flies the camera into the "I" until colour fills the screen. */
export default function ZoomThrough() {
  const ref = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const iRef = useRef<HTMLSpanElement>(null);
  const [origin, setOrigin] = useState("50% 50%");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useLayoutEffect(() => {
    const measure = () => {
      const t = textRef.current, i = iRef.current;
      if (!t || !i) return;
      const tr = t.getBoundingClientRect(), ir = i.getBoundingClientRect();
      // getBoundingClientRect includes the current scale; divide it out.
      const s = tr.width / t.offsetWidth || 1;
      setOrigin(`${(ir.left - tr.left + ir.width / 2) / s}px ${(ir.top - tr.top + ir.height * 0.55) / s}px`);
    };
    document.fonts.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const scale = useTransform(scrollYProgress, [0.1, 0.7], [1, 90], { ease: (t) => t * t * t });
  const sub = useTransform(scrollYProgress, [0, 0.1, 0.2], [0, 1, 0]);
  const after = useTransform(scrollYProgress, [0.58, 0.72], [0, 1]);
  const afterY = useTransform(scrollYProgress, [0.58, 0.8], [80, 0]);
  const afterScale = useTransform(scrollYProgress, [0.58, 1], [0.9, 1]);

  return (
    <section ref={ref} className="zoom-sec">
      <div className="zoom-sticky">
        <motion.p className="zoom-sub eyebrow" style={{ opacity: sub }}>Keep scrolling</motion.p>
        <motion.h2 ref={textRef} className="zoom-text" style={{ scale, transformOrigin: origin }}>
          TH<span ref={iRef}>I</span>NK BIGGER
        </motion.h2>
        <motion.div className="zoom-after" style={{ opacity: after, y: afterY, scale: afterScale }}>
          <p className="eyebrow">Then we make it real</p>
          <h2>Strategy. Design. Websites.<br />AI video. <em>All in one mind.</em></h2>
        </motion.div>
      </div>
    </section>
  );
}
