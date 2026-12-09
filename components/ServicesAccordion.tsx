"use client";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { services } from "@/lib/data";

export default function ServicesAccordion() {
  const [open, setOpen] = useState(0);
  return (
    <div className="acc">
      {services.map((s, i) => (
        <div key={s.slug} className={`acc-item ${open === i ? "open" : ""}`}>
          <button className="acc-head" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
            <span className="acc-n">{s.num}</span>
            <span className="acc-title">{s.title}</span>
            <span className="faq-icon" aria-hidden><i /><i /></span>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div className="acc-body" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
                <div className="acc-inner">
                  <div>
                    <p className="acc-headline">{s.headline}</p>
                    <p className="muted">{s.description}</p>
                    <Link href={`/services/${s.slug}`} className="arrow-link">Explore {s.short} <span aria-hidden>→</span></Link>
                  </div>
                  <ul className="caps">
                    {s.capabilities.map((c, j) => <li key={c}><span>{String(j + 1).padStart(2, "0")}</span>{c}</li>)}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
