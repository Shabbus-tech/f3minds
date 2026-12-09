"use client";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { services } from "@/lib/data";
import Visual from "./Visual";

const palette: [string, string][] = [
  ["#f2e8cf", "#3d5a40"], ["#c6ff3d", "#1d3b12"], ["#ff7ab6", "#3b1230"],
  ["#5ec8ff", "#0b1f3a"], ["#ffb347", "#4a1f0c"], ["#a18cd1", "#1f1147"],
];

/** Big service rows; a preview card follows the cursor on hover. */
export default function ServicesHover() {
  const [active, setActive] = useState<number | null>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 250, damping: 25 });
  const y = useSpring(useMotionValue(0), { stiffness: 250, damping: 25 });

  return (
    <div
      className="svc-list"
      onPointerMove={(e) => {
        x.set(e.clientX);
        y.set(e.clientY);
      }}
      onPointerLeave={() => setActive(null)}
    >
      {services.map((s, i) => (
        <Link
          key={s.slug}
          href={`/services/${s.slug}`}
          className="svc-row"
          onPointerEnter={() => setActive(i)}
          data-cursor="Explore"
        >
          <span className="svc-num">0{i + 1}</span>
          <span className="svc-title">{s.title}</span>
          <span className="svc-short">{s.short}</span>
        </Link>
      ))}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="svc-preview"
            style={{ x, y }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
          >
            <Visual src={`/assets/hf/service-${services[active].slug}.jpg`} colors={palette[active]} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
