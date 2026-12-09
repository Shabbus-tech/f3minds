"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Visual from "./Visual";

export default function ParallaxVisual({ src, colors }: { src: string; colors: [string, string] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const clip = useTransform(scrollYProgress, [0, 0.35], ["inset(12% 10% 12% 10% round 32px)", "inset(0% 0% 0% 0% round 0px)"]);
  return (
    <motion.div ref={ref} className="parallax" style={{ clipPath: clip }}>
      <motion.div style={{ y, height: "130%", top: "-15%", position: "absolute", inset: 0 }}>
        <Visual src={src} colors={colors} />
      </motion.div>
    </motion.div>
  );
}
