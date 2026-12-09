"use client";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { services } from "@/lib/data";
import Motif from "./Motifs";

/** Sticky index on the left; each service gets a full-height chapter with its own visual. */
export default function Services() {
  const [active, setActive] = useState(0);

  return (
    <section className="svc" id="services">
      <header className="svc-head">
        <p className="label">( What we do )</p>
        <h2 className="h-xl">ONE PARTNER.<br /><span className="o">EVERYTHING YOUR BRAND NEEDS TO GROW.</span></h2>
        <p className="lede">From building your identity to growing your digital presence, we bring strategy, creativity and technology together under one roof.</p>
      </header>

      <div className="svc-body">
        <nav className="svc-index" aria-label="Services">
          {services.map((s, i) => (
            <a key={s.slug} href={`#svc-${s.slug}`} className={active === i ? "on" : ""}>
              <span className="n">{s.num}</span>
              <span className="t">{s.short}</span>
              {active === i && <motion.span layoutId="svc-bar" className="bar" />}
            </a>
          ))}
          <div className="svc-count"><span>{services[active].num}</span>/06</div>
        </nav>

        <div className="svc-chapters">
          {services.map((s, i) => (
            <motion.article
              key={s.slug}
              id={`svc-${s.slug}`}
              className={`chapter chapter-${s.motif}`}
              onViewportEnter={() => setActive(i)}
              viewport={{ amount: 0.5 }}
            >
              <div className="chapter-visual"><Motif type={s.motif} /></div>
              <div className="chapter-copy">
                <p className="chapter-kicker">{s.num} — {s.title}</p>
                <motion.h3
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                  {s.headline}
                </motion.h3>
                <p className="chapter-desc">{s.description}</p>
                <ul className="caps">
                  {s.capabilities.map((c, j) => (
                    <motion.li
                      key={c}
                      initial={{ opacity: 0, x: -16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 + j * 0.05 }}
                    >
                      <span>{String(j + 1).padStart(2, "0")}</span>{c}
                    </motion.li>
                  ))}
                </ul>
                <Link href={`/services/${s.slug}`} className="arrow-link">Explore {s.short} <span aria-hidden>→</span></Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
