"use client";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import AssetImage from "./AssetImage";
import SplitText from "./SplitText";

const ingredients = [
  { id: "strategy", name: "Strategy", color: "#f2e8cf", icon: "♞", line: "Positioning and a plan built on real data" },
  { id: "video", name: "AI Video", color: "#c6ff3d", icon: "▶", line: "Cinematic Higgsfield ads, edited by humans" },
  { id: "social", name: "Social", color: "#ff7ab6", icon: "♥", line: "Reels and shorts on a weekly rhythm" },
  { id: "ads", name: "Paid Ads", color: "#5ec8ff", icon: "◎", line: "Meta, Google and TikTok, scaled on results" },
] as const;

type Id = (typeof ingredients)[number]["id"];

/** Scene 3: tap ingredients to drop them into your growth mix (the reel's "Make it masala"). */
export default function MixBuilder() {
  const [added, setAdded] = useState<Id[]>([]);
  const [dropping, setDropping] = useState<Id | null>(null);
  const last = added[added.length - 1];

  const add = (id: Id) => {
    if (added.includes(id) || dropping) return;
    setDropping(id);
    setTimeout(() => {
      setAdded((a) => [...a, id]);
      setDropping(null);
    }, 650);
  };

  const query = added.join(",");

  return (
    <section className="mix">
      <div className="mix-head">
        <SplitText as="h2" text="MAKE IT GROW" className="mix-title" />
        <p>Tap the ingredients to build your growth mix. Every brand&apos;s recipe is different.</p>
      </div>

      <div className="mix-stage">
        <div className="mix-vessel">
          <AnimatePresence>
            {dropping && (
              <motion.div
                key={dropping}
                className="mix-drop"
                initial={{ y: -220, opacity: 0, scale: 1.2 }}
                animate={{ y: 60, opacity: [0, 1, 1, 0], scale: 0.5, rotate: 180 }}
                transition={{ duration: 0.65, ease: "easeIn" }}
                style={{ color: ingredients.find((i) => i.id === dropping)!.color }}
              >
                {ingredients.find((i) => i.id === dropping)!.icon}
              </motion.div>
            )}
          </AnimatePresence>

          <AssetImage
            key={last ?? "base"}
            src={`/assets/hf/vessel-${last ?? "base"}.png`}
            alt="Your growth mix"
            className="mix-vessel-img"
            fallback={
              <div className="glass">
                <div className="glass-fill">
                  {added.map((id) => {
                    const ing = ingredients.find((i) => i.id === id)!;
                    return (
                      <motion.div
                        key={id}
                        className="glass-layer"
                        initial={{ height: 0 }}
                        animate={{ height: `${80 / ingredients.length}%` }}
                        transition={{ type: "spring", stiffness: 120, damping: 14 }}
                        style={{ background: `linear-gradient(180deg, ${ing.color}, ${ing.color}cc)` }}
                      />
                    );
                  })}
                </div>
                <div className="glass-shine" />
              </div>
            }
          />
        </div>

        <div className="mix-bowls">
          {ingredients.map((ing) => {
            const used = added.includes(ing.id);
            return (
              <motion.button
                key={ing.id}
                className={`bowl ${used ? "used" : ""}`}
                onClick={() => add(ing.id)}
                whileHover={{ y: -8 }}
                whileTap={{ scale: 0.92 }}
                data-cursor={used ? "Added" : "Add"}
                aria-pressed={used}
              >
                <AssetImage
                  src={`/assets/hf/ing-${ing.id}.png`}
                  alt={ing.name}
                  className="bowl-img"
                  fallback={<span className="bowl-icon" style={{ color: ing.color }}>{ing.icon}</span>}
                />
                <span className="bowl-name">{ing.name}</span>
              </motion.button>
            );
          })}
        </div>
      </div>

      <div className="mix-result">
        <AnimatePresence mode="popLayout">
          {added.length === 0 ? (
            <motion.p key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="muted">
              Your mix is empty. Start with any ingredient.
            </motion.p>
          ) : (
            <motion.div key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mix-list">
              {added.map((id) => {
                const ing = ingredients.find((i) => i.id === id)!;
                return (
                  <motion.span key={id} initial={{ scale: 0 }} animate={{ scale: 1 }} className="chip" style={{ borderColor: ing.color }}>
                    {ing.name} <small>{ing.line}</small>
                  </motion.span>
                );
              })}
              <div className="row">
                <Link href={`/contact?mix=${query}`} className="btn">Get this mix</Link>
                <button className="btn btn-ghost" onClick={() => setAdded([])}>Reset</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
