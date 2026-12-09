"use client";
import { useEffect, useRef, useState } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*+=/<>0123456789";

/** Text that decodes from random characters, and again on hover. */
export default function Scramble({ text, className }: { text: string; className?: string }) {
  const [out, setOut] = useState(text);
  const raf = useRef(0);

  const run = () => {
    cancelAnimationFrame(raf.current);
    let frame = 0;
    const total = 28;
    const tick = () => {
      frame++;
      setOut(
        text
          .split("")
          .map((ch, i) => (ch === " " || i < (frame / total) * text.length ? ch : CHARS[Math.floor(Math.random() * CHARS.length)]))
          .join("")
      );
      if (frame < total) raf.current = requestAnimationFrame(tick);
    };
    tick();
  };

  useEffect(() => {
    run();
    return () => cancelAnimationFrame(raf.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  return <span className={className} onPointerEnter={run}>{out}</span>;
}
