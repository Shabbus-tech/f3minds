"use client";
import Link from "next/link";
import { useRef, useState, type MouseEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { differentiators, engagementModels, faqs, featuredProjects, industries, processSteps, services } from "@/lib/data";
import Motif from "../home/Motifs";
import ProjectCover from "../ProjectCover";

/* ---------- Thinking: one statement at a time, scroll-controlled ---------- */
const statements = [
  { big: "GOOD IDEAS ARE EVERYWHERE.", small: "Every business has the potential to become something bigger." },
  { big: "GREAT EXECUTION ISN'T.", small: "Growth takes more than just showing up online." },
  { big: "STRATEGY. CREATIVITY. TECHNOLOGY. MARKETING.", small: "It takes the right strategy, compelling creativity, technology that works and marketing that delivers." },
  { big: "THAT'S WHERE F3 MINDS COMES IN.", small: "We bring everything together to turn possibilities into measurable progress." },
];
export function ThinkingB() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [i, setI] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (p) => setI(Math.min(3, Math.floor(p * 4))));
  return (
    <section ref={ref} className="b-think">
      <div className="b-think-sticky">
        <p className="label">( Our thinking ) <span>0{i + 1} / 04</span></p>
        <AnimatePresence mode="wait">
          <motion.div key={i} className="b-think-slide" initial={{ opacity: 0, y: 60, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -60, filter: "blur(8px)" }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
            <h2 className={i === 1 || i === 3 ? "o" : ""}>{statements[i].big}</h2>
            <p>{statements[i].small}</p>
          </motion.div>
        </AnimatePresence>
        <div className="b-think-bars">{statements.map((_, k) => <span key={k} className={k <= i ? "on" : ""} />)}</div>
      </div>
    </section>
  );
}

/* ---------- Services: expanding vertical panels ---------- */
export function ServicesB() {
  const [open, setOpen] = useState(0);
  return (
    <section className="b-svc" id="services">
      <div className="b-head">
        <p className="label">( What we do )</p>
        <h2 className="h-lg">ONE PARTNER. <span className="o">EVERYTHING YOUR BRAND NEEDS TO GROW.</span></h2>
        <p className="lede dark">From building your identity to growing your digital presence, we bring strategy, creativity and technology together under one roof.</p>
      </div>
      <div className="b-panels">
        {services.map((s, i) => {
          const on = open === i;
          return (
            <motion.div
              key={s.slug}
              layout
              className={`b-panel ${on ? "on" : ""}`}
              onMouseEnter={() => setOpen(i)}
              onClick={() => setOpen(i)}
              transition={{ layout: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}
            >
              <motion.div layout="position" className="b-panel-tab">
                <span className="n">{s.num}</span>
                <span className="t">{s.short}</span>
              </motion.div>
              <AnimatePresence>
                {on && (
                  <motion.div className="b-panel-body" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.25 } }} exit={{ opacity: 0, transition: { duration: 0.1 } }}>
                    <div className="b-panel-motif"><Motif type={s.motif} /></div>
                    <div className="b-panel-copy">
                      <p className="kick">{s.title}</p>
                      <h3>{s.headline}</h3>
                      <p>{s.description}</p>
                      <ul>{s.capabilities.map((c) => <li key={c}>{c}</li>)}</ul>
                      <Link href={`/services/${s.slug}`} className="arrow-link">Explore <span aria-hidden>→</span></Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

/* ---------- Difference: rows that fill with orange as you pass them ---------- */
function DiffRow({ d, i }: { d: (typeof differentiators)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "start 0.35"] });
  const fill = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <div ref={ref} className="b-diff-row">
      <motion.div className="b-diff-fill" style={{ width: fill }} aria-hidden />
      <span className="b-diff-n">0{i + 1}</span>
      <h3>{d.title}</h3>
      <p>{d.text}</p>
    </div>
  );
}
export function DifferenceB() {
  return (
    <section className="b-diff">
      <div className="b-head">
        <p className="label">( Our difference )</p>
        <h2 className="h-lg">WHY SETTLE FOR A SERVICE PROVIDER <span className="o">WHEN YOU CAN HAVE A GROWTH PARTNER?</span></h2>
        <p className="lede">We don&apos;t believe in disconnected marketing activities. We bring strategy, design, technology and execution together to create a complete growth ecosystem.</p>
      </div>
      <div>{differentiators.map((d, i) => <DiffRow key={d.title} d={d} i={i} />)}</div>
    </section>
  );
}

/* ---------- Process: vertical timeline with a drawn line and sticky counter ---------- */
export function ProcessB() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.6", "end 0.6"] });
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [i, setI] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (p) => setI(Math.min(4, Math.max(0, Math.floor(p * 5)))));
  return (
    <section className="b-proc">
      <div className="b-proc-side">
        <p className="label">( Our process )</p>
        <h2 className="h-lg">FROM FIRST THOUGHT TO <span className="o">REAL-WORLD IMPACT.</span></h2>
        <div className="b-proc-count">
          <AnimatePresence mode="wait">
            <motion.span key={i} initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "-100%" }} transition={{ duration: 0.4 }}>{processSteps[i].n}</motion.span>
          </AnimatePresence>
        </div>
      </div>
      <div ref={ref} className="b-proc-list">
        <div className="b-proc-line"><motion.div style={{ scaleY: line }} /></div>
        {processSteps.map((s, k) => (
          <div key={s.n} className={`b-proc-step ${k <= i ? "on" : ""}`}>
            <span className="dot" />
            <p className="n">{s.n}</p>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Work: big type index with a cursor-following preview ---------- */
export function WorkB() {
  const [hover, setHover] = useState<number | null>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 26 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 26 });
  const move = (e: MouseEvent) => { x.set(e.clientX); y.set(e.clientY); };
  return (
    <section className="b-work" id="work" onMouseMove={move}>
      <div className="b-head">
        <p className="label">( Selected work )</p>
        <h2 className="h-xxl">LESS TALK. <span className="o">MORE WORK.</span></h2>
        <p className="lede">Ideas are only as good as what they become. Explore the digital experiences, brands and solutions we&apos;ve brought to life.</p>
      </div>
      <ul className="b-index" onMouseLeave={() => setHover(null)}>
        {featuredProjects.map((p, i) => (
          <li key={p.slug}>
            <Link href={`/work/${p.slug}`} onMouseEnter={() => setHover(i)} className={hover !== null && hover !== i ? "dim" : ""} data-cursor="View">
              <span className="n">{String(i + 1).padStart(2, "0")}</span>
              <span className="t">{p.title}</span>
              <span className="c">{p.kind} · {p.tags[0]}</span>
              <span className="d">{p.summary}</span>
              <span className="mobile-cover"><ProjectCover p={p} /></span>
            </Link>
          </li>
        ))}
      </ul>
      <AnimatePresence>
        {hover !== null && (
          <motion.div className="b-preview" style={{ x, y }} initial={{ scale: 0.6, opacity: 0, rotate: -6 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} exit={{ scale: 0.6, opacity: 0 }} transition={{ duration: 0.35 }}>
            <ProjectCover p={featuredProjects[hover]} />
          </motion.div>
        )}
      </AnimatePresence>
      <div className="center"><Link href="/work" className="btn btn-dark">See all projects</Link></div>
    </section>
  );
}

/* ---------- Engagement: segmented switch + detail sheet ---------- */
export function EngagementB() {
  const [i, setI] = useState(0);
  const m = engagementModels[i];
  return (
    <section className="b-eng">
      <div className="b-head">
        <p className="label">( Engagement models )</p>
        <h2 className="h-lg">BUILT AROUND <span className="o">YOUR WAY OF WORKING.</span></h2>
        <p className="lede">Different businesses need different kinds of partnerships. Choose an engagement model that matches your goals.</p>
      </div>
      <div className="b-switch" role="tablist">
        {engagementModels.map((e, k) => (
          <button key={e.slug} role="tab" aria-selected={k === i} className={k === i ? "on" : ""} onClick={() => setI(k)}>
            {k === i && <motion.span layoutId="b-switch" className="pill" />}
            <span>{e.name}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={i} className="b-sheet" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }}>
          <div className="b-sheet-lead">
            <span className="n">0{i + 1}</span>
            <h3>{m.name}</h3>
            <p>{m.summary}</p>
            <Link href={`/contact?model=${m.slug}`} className="btn">Find Your Engagement Model <span aria-hidden>→</span></Link>
          </div>
          <dl>
            {Object.entries(m.rows).map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

/* ---------- Industries: tile grid that flips to reveal ---------- */
export function IndustriesB() {
  return (
    <section className="b-ind">
      <div className="b-head">
        <p className="label">( Industries )</p>
        <h2 className="h-lg">DIFFERENT INDUSTRIES. <span className="o">ONE GROWTH MINDSET.</span></h2>
      </div>
      <div className="b-tiles">
        {industries.map((d, i) => (
          <div key={d.name} className="b-tile" tabIndex={0}>
            <div className="b-tile-in">
              <div className="front"><span>{String(i + 1).padStart(2, "0")}</span><h3>{d.name}</h3></div>
              <div className="back"><h3>{d.name}</h3><p>{d.line}</p></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- FAQ: two columns ---------- */
export function FaqB() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="b-faq">
      <div className="b-head">
        <p className="label">( FAQ )</p>
        <h2 className="h-lg">GOOD QUESTIONS. <span className="o">CLEAR ANSWERS.</span></h2>
      </div>
      <div className="b-faq-grid">
        {faqs.map((f, i) => (
          <div key={f.q} className={`b-q ${open === i ? "on" : ""}`}>
            <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
              <span>{f.q}</span><span className="faq-icon" aria-hidden><i /><i /></span>
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div className="faq-a" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                  <p>{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Final: orange takeover ---------- */
export function FinalB() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const radius = useTransform(scrollYProgress, [0, 1], ["120px", "0px"]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.88, 1]);
  return (
    <section ref={ref} className="b-final-wrap">
      <motion.div className="b-final" style={{ borderRadius: radius, scale }}>
        <p className="label">( Let&apos;s talk )</p>
        <h2>YOUR NEXT BIG MOVE<br />STARTS HERE.</h2>
        <p className="sub">Have an idea, a challenge or a business ready for its next chapter? Let&apos;s turn it into something remarkable.</p>
        <div className="row">
          <Link href="/contact" className="btn btn-dark btn-big">LET&apos;S TALK <span aria-hidden>→</span></Link>
          <a href="mailto:contact@f3minds.com" className="b-mail">contact@f3minds.com</a>
        </div>
        <div className="b-final-blocks" aria-hidden>{Array.from({ length: 12 }).map((_, i) => <i key={i} style={{ height: `${18 + i * 6.5}%`, animationDelay: `${i * 0.08}s` }} />)}</div>
      </motion.div>
    </section>
  );
}
