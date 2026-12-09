"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

const WORDS = ["Marketing", "Branding", "Websites", "AI", "Apps", "Content", "Growth", "Design"];
const LIST = [...WORDS, ...WORDS, ...WORDS];
const START = WORDS.length; // begin in the middle copy so there are faded words on both sides
const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Middle hero line: the highlighted word slides sideways through faded neighbours. */
export default function WordTicker() {
  const [i, setI] = useState(START);
  const [x, setX] = useState(0);
  const [anim, setAnim] = useState(true);
  const refs = useRef<(HTMLSpanElement | null)[]>([]);

  useIso(() => {
    const el = refs.current[i];
    if (el) setX(el.offsetLeft);
  }, [i]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => { setAnim(true); setI((n) => n + 1); }, 2200);
    const onResize = () => { const el = refs.current[i]; if (el) setX(el.offsetLeft); };
    window.addEventListener("resize", onResize);
    return () => { clearInterval(t); window.removeEventListener("resize", onResize); };
  }, [i]);

  // after passing the middle copy, jump back without animation (seamless loop)
  const onEnd = () => {
    if (i >= START + WORDS.length) { setAnim(false); setI(i - WORDS.length); }
  };

  return (
    <span className="tick" aria-hidden>
      <span className="tick-track" style={{ transform: `translateX(${-x}px)`, transition: anim ? undefined : "none" }} onTransitionEnd={(e) => e.target === e.currentTarget && onEnd()}>
        {LIST.map((w, n) => (
          <span key={n} ref={(el) => { refs.current[n] = el; }} className={n === i ? "on" : ""}>{w}</span>
        ))}
      </span>
    </span>
  );
}
