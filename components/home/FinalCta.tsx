"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import Magnetic from "../Magnetic";

const L1 = "YOUR NEXT BIG MOVE";
const L2 = "STARTS HERE.";

/** Kinetic type: letters lean away from the cursor and glow, echoing the hero's orange core. */
export default function FinalCta() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const chars = Array.from(el.querySelectorAll<HTMLSpanElement>(".kc"));
    let rects = chars.map((c) => c.getBoundingClientRect());
    let mx = -9999, my = -9999, raf = 0;
    const measure = () => { chars.forEach((c) => (c.style.transform = "")); rects = chars.map((c) => c.getBoundingClientRect()); };
    const move = (e: PointerEvent) => { mx = e.clientX; my = e.clientY; if (!raf) raf = requestAnimationFrame(tick); };
    const leave = () => { mx = my = -9999; if (!raf) raf = requestAnimationFrame(tick); };
    const tick = () => {
      raf = 0;
      chars.forEach((c, i) => {
        const r = rects[i];
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        const dx = cx - mx, dy = cy - my;
        const d = Math.hypot(dx, dy);
        const f = Math.max(0, 1 - d / 260);
        c.style.transform = `translate(${(dx / (d || 1)) * f * 26}px, ${(dy / (d || 1)) * f * 26}px) rotate(${(dx / (d || 1)) * f * 12}deg)`;
        c.style.color = f > 0.35 ? "var(--orange)" : "";
      });
    };
    const onScroll = () => measure();
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      cancelAnimationFrame(raf);
    };
  }, []);

  const split = (t: string) => t.split("").map((ch, i) => <span key={i} className="kc">{ch === " " ? " " : ch}</span>);

  return (
    <section ref={ref} className="final">
      <div className="final-core" aria-hidden><span /><span /><span /><i /></div>
      <h2 className="final-title" aria-label={`${L1} ${L2}`}>
        <span className="kline" aria-hidden>{split(L1)}</span>
        <span className="kline o" aria-hidden>{split(L2)}</span>
      </h2>
      <p className="final-sub">Have an idea, a challenge or a business ready for its next chapter?<br />Let&apos;s turn it into something remarkable.</p>
      <div className="final-actions">
        <Magnetic strength={0.45}>
          <Link href="/contact" className="talk" data-cursor="Let's go">LET&apos;S TALK</Link>
        </Magnetic>
        <a href="mailto:contact@f3minds.com" className="final-mail">contact@f3minds.com</a>
      </div>
    </section>
  );
}
