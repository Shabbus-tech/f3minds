"use client";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { engagementModels } from "@/lib/data";

/** A comparison table, not pricing cards. Hover or tap a model to focus its column. */
export default function Engagement() {
  const [focus, setFocus] = useState(1);
  const rows = Object.keys(engagementModels[0].rows) as (keyof (typeof engagementModels)[0]["rows"])[];

  return (
    <section className="eng">
      <header className="eng-head">
        <p className="label">( Engagement models )</p>
        <h2 className="h-lg">BUILT AROUND <span className="o">YOUR WAY OF WORKING.</span></h2>
        <p className="lede">Different businesses need different kinds of partnerships. Choose an engagement model that matches your goals.</p>
      </header>

      <div className="eng-table" role="table" aria-label="Engagement models compared">
        <div className="eng-row eng-top" role="row">
          <div role="columnheader" />
          {engagementModels.map((m, i) => (
            <button key={m.slug} role="columnheader" className={`eng-col-head ${focus === i ? "on" : ""}`} onMouseEnter={() => setFocus(i)} onClick={() => setFocus(i)}>
              <span className="eng-idx">0{i + 1}</span>
              <span className="eng-name">{m.name}</span>
              <span className="eng-sum">{m.summary}</span>
              {focus === i && <motion.span layoutId="eng-hl" className="eng-hl" />}
            </button>
          ))}
        </div>
        {rows.map((r) => (
          <div key={r} className="eng-row" role="row">
            <div className="eng-label" role="rowheader">{r}</div>
            {engagementModels.map((m, i) => (
              <div key={m.slug} role="cell" className={`eng-cell ${focus === i ? "on" : ""}`} onMouseEnter={() => setFocus(i)}>{m.rows[r]}</div>
            ))}
          </div>
        ))}
      </div>
      <div className="eng-cta">
        <Link href={`/contact?model=${engagementModels[focus].slug}`} className="btn">Find Your Engagement Model <span aria-hidden>→</span></Link>
        <p className="muted small">Not sure which fits? We&apos;ll recommend one after a short conversation.</p>
      </div>
    </section>
  );
}
