"use client";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projects } from "@/lib/data";
import Visual from "./Visual";

export default function WorkGrid() {
  const cats = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
  const [cat, setCat] = useState("All");
  const list = cat === "All" ? projects : projects.filter((p) => p.category === cat);

  return (
    <>
      <div className="filters">
        {cats.map((c) => (
          <button key={c} onClick={() => setCat(c)} className={`filter ${cat === c ? "on" : ""}`}>
            {cat === c && <motion.span layoutId="filter-pill" className="filter-pill" />}
            <span>{c}</span>
          </button>
        ))}
      </div>
      <motion.div layout className="work-grid">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.div
              layout
              key={p.slug}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5 }}
              className={i % 3 === 0 ? "span-2" : ""}
            >
              <Link href={`/work/${p.slug}`} className="work-tile" data-cursor="View">
                <Visual src={p.image} colors={p.colors} className="zoom" />
                <div className="work-tile-meta">
                  <span>{p.category} · {p.year}</span>
                  <h3>{p.title}</h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
