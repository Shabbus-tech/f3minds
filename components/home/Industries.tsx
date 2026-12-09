"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { industries } from "@/lib/data";

/** Oversized interactive type: hover or tap an industry to bring it forward. */
export default function Industries() {
  const [active, setActive] = useState(0);
  return (
    <section className="ind">
      <header className="ind-head">
        <p className="label">( Industries )</p>
        <h2 className="h-lg">DIFFERENT INDUSTRIES. <span className="o">ONE GROWTH MINDSET.</span></h2>
      </header>
      <div className="ind-body">
        <ul className="ind-list">
          {industries.map((d, i) => (
            <li key={d.name}>
              <button
                className={i === active ? "on" : ""}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
              >
                {d.name}
              </button>
            </li>
          ))}
        </ul>
        <div className="ind-panel" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div key={active} initial={{ opacity: 0, rotate: -3, y: 30 }} animate={{ opacity: 1, rotate: 0, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }}>
              <span className="ind-num">{String(active + 1).padStart(2, "0")}</span>
              <h3>{industries[active].name}</h3>
              <p>{industries[active].line}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
