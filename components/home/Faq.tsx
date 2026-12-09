"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { faqs } from "@/lib/data";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="faq">
      <header>
        <p className="label">( FAQ )</p>
        <h2 className="h-lg">GOOD QUESTIONS.<br /><span className="o">CLEAR ANSWERS.</span></h2>
      </header>
      <div className="faq-list">
        {faqs.map((f, i) => {
          const on = open === i;
          return (
            <div key={f.q} className={`faq-item ${on ? "on" : ""}`}>
              <h3>
                <button onClick={() => setOpen(on ? null : i)} aria-expanded={on} aria-controls={`faq-${i}`}>
                  <span className="faq-n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="faq-q">{f.q}</span>
                  <span className="faq-icon" aria-hidden><i /><i /></span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div id={`faq-${i}`} className="faq-a" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
                    <p>{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
