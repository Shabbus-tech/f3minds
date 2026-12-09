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
            <span className="svc-num">0{i + 1}</span>
            <span className="acc-title">{s.title}</span>
            <motion.span className="acc-plus" animate={{ rotate: open === i ? 45 : 0 }}>+</motion.span>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div
                className="acc-body"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
              >
                <div className="acc-inner">
                  <p>{s.description}</p>
                  <ul>
                    {s.deliverables.map((d, j) => (
                      <motion.li key={d} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + j * 0.06 }}>
                        {d}
                      </motion.li>
                    ))}
                  </ul>
                  <Link href={`/services/${s.slug}`} className="btn btn-sm">Learn more</Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
