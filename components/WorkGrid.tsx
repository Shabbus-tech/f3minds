"use client";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BEHANCE_URL, projects } from "@/lib/data";
import ProjectCover from "./ProjectCover";

const tabs = ["All", "Website", "Design"] as const;
const label = { All: "All work", Website: "Websites", Design: "Design" };

export default function WorkGrid() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("All");
  const list = tab === "All" ? projects : projects.filter((p) => p.kind === tab);

  return (
    <>
      <div className="filters">
        {tabs.map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`filter ${tab === t ? "on" : ""}`}>
            {tab === t && <motion.span layoutId="filter-pill" className="filter-pill" />}
            <span>{label[t]} ({t === "All" ? projects.length : projects.filter((p) => p.kind === t).length})</span>
          </button>
        ))}
        <a href={BEHANCE_URL} target="_blank" rel="noopener noreferrer" className="filter">
          <span>Behance ↗</span>
        </a>
      </div>
      <motion.div layout className="work-grid">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.div
              layout
              key={p.slug}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5 }}
            >
              <Link href={`/work/${p.slug}`} className="work-tile" data-cursor="View">
                <ProjectCover p={p} className="zoom" />
                <div className="work-tile-meta">
                  <span>{p.kind} · {p.category}</span>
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
