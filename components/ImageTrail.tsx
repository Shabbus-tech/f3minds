"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projects } from "@/lib/data";
import Magnetic from "./Magnetic";

const covers = projects.filter((p) => p.kind === "Design");
type Drop = { id: number; x: number; y: number; i: number; r: number };

/** Moving the cursor leaves a trail of project covers behind a giant call to action. */
export default function ImageTrail() {
  const [drops, setDrops] = useState<Drop[]>([]);
  const last = useRef({ x: 0, y: 0 });
  const n = useRef(0);
  const box = useRef<HTMLElement>(null);

  return (
    <section
      ref={box}
      className="trail"
      onPointerMove={(e) => {
        const r = box.current!.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        if (Math.hypot(x - last.current.x, y - last.current.y) < 90) return;
        last.current = { x, y };
        const id = n.current++;
        const d: Drop = { id, x, y, i: id % covers.length, r: (Math.random() - 0.5) * 24 };
        setDrops((p) => [...p.slice(-9), d]);
        setTimeout(() => setDrops((p) => p.filter((q) => q.id !== id)), 900);
      }}
    >
      <AnimatePresence>
        {drops.map((d) => {
          const p = covers[d.i];
          return (
            <motion.div
              key={d.id}
              className="trail-img"
              style={{ left: d.x, top: d.y, background: `linear-gradient(135deg, ${p.colors[0]}, ${p.colors[1]})` }}
              initial={{ scale: 0, rotate: d.r - 20, opacity: 1 }}
              animate={{ scale: 1, rotate: d.r }}
              exit={{ scale: 0.4, opacity: 0, y: 80 }}
              transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt="" draggable={false} />
            </motion.div>
          );
        })}
      </AnimatePresence>
      <div className="trail-content">
        <p className="eyebrow">Ready when you are</p>
        <h2>LET&apos;S MAKE<br />PEOPLE SAY <em>WOW.</em></h2>
        <Magnetic strength={0.5}>
          <Link href="/contact" className="trail-btn" data-cursor="Let's go">Start a project</Link>
        </Magnetic>
      </div>
    </section>
  );
}
