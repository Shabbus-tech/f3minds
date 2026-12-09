"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { studioPrompts } from "@/lib/data";
import Visual from "./Visual";

/**
 * Pick a prompt (or write one) and "generate". Demo mode reveals our pre-made
 * Higgsfield results; live mode (see app/api/generate) calls Higgsfield for real.
 */
export default function StudioPlayground() {
  const [live, setLive] = useState(false);
  const [sel, setSel] = useState(0);
  const [prompt, setPrompt] = useState("");
  const [typed, setTyped] = useState("");
  const [state, setState] = useState<"idle" | "running" | "done" | "error">("idle");
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState("");
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    fetch("/api/generate").then((r) => r.json()).then((d) => setLive(!!d.live)).catch(() => {});
  }, []);

  // Typewriter for preset prompts
  useEffect(() => {
    const text = studioPrompts[sel].prompt;
    setTyped("");
    let i = 0;
    const id = setInterval(() => {
      i++;
      setTyped(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, 18);
    return () => clearInterval(id);
  }, [sel]);

  const run = async () => {
    setState("running");
    setResult(null);
    setError("");
    setProgress(0);
    timer.current = setInterval(() => setProgress((p) => Math.min(p + Math.random() * (live ? 3 : 12), 95)), 300);

    try {
      if (live && prompt.trim()) {
        const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt }) });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error);
        setResult(data.url);
      } else {
        await new Promise((r) => setTimeout(r, 2600));
      }
      setProgress(100);
      setState("done");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
      setState("error");
    } finally {
      if (timer.current) clearInterval(timer.current);
    }
  };

  const preset = studioPrompts[sel];

  return (
    <div className="playground">
      <div className="pg-controls">
        <p className="eyebrow">Try the studio</p>
        <div className="pg-chips">
          {studioPrompts.map((p, i) => (
            <button key={p.label} className={`filter ${sel === i && !prompt ? "on" : ""}`} onClick={() => { setSel(i); setPrompt(""); setState("idle"); }}>
              {sel === i && !prompt && <motion.span layoutId="pg-pill" className="filter-pill" />}
              <span>{p.label}</span>
            </button>
          ))}
        </div>
        <div className="pg-prompt">
          <span className="pg-label">Prompt</span>
          {live ? (
            <textarea value={prompt || typed} onChange={(e) => setPrompt(e.target.value)} rows={3} maxLength={400} />
          ) : (
            <p className="pg-typed">{typed}<span className="caret" /></p>
          )}
        </div>
        <button className="btn" onClick={run} disabled={state === "running"} data-cursor="Generate">
          {state === "running" ? "Generating…" : "Generate with Higgsfield"}
        </button>
        {!live && <p className="small muted">Demo mode: shows results we generated earlier with these prompts.</p>}
        {error && <p className="small error">{error}</p>}
      </div>

      <div className="pg-canvas">
        <AnimatePresence mode="wait">
          {state === "idle" && (
            <motion.div key="idle" className="pg-empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <span>Your result appears here</span>
            </motion.div>
          )}
          {state === "running" && (
            <motion.div key="run" className="pg-running" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="pg-noise" />
              <div className="pg-bar"><div style={{ width: `${progress}%` }} /></div>
              <span>{Math.round(progress)}%</span>
            </motion.div>
          )}
          {state === "done" && (
            <motion.div key="done" className="pg-result" initial={{ clipPath: "inset(100% 0 0 0)" }} animate={{ clipPath: "inset(0% 0 0 0)" }} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {result ? <img src={result} alt={prompt} /> : <Visual src={preset.image} colors={preset.colors} />}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
