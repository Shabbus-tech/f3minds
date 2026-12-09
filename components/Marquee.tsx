"use client";
import { useRef } from "react";
import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity, wrap } from "framer-motion";

/** Infinite marquee that speeds up and reverses with scroll velocity. */
export default function Marquee({ items, baseVelocity = -2 }: { items: string[]; baseVelocity?: number }) {
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(velocity, [0, 1000], [0, 5], { clamp: false });
  const x = useTransform(base, (v) => `${wrap(-50, 0, v)}%`);
  const dir = useRef(1);

  useAnimationFrame((_, delta) => {
    let move = dir.current * baseVelocity * (delta / 1000);
    const f = factor.get();
    if (f < 0) dir.current = -1;
    else if (f > 0) dir.current = 1;
    move += dir.current * move * f;
    base.set(base.get() + move);
  });

  const row = items.flatMap((t, i) => [<span key={`t${i}`}>{t}</span>, <span key={`s${i}`} className="star">✦</span>]);
  return (
    <div className="marquee" aria-hidden>
      <motion.div className="marquee-track" style={{ x }}>
        {row}
        {row.map((el, i) => (
          <span key={`d${i}`} className={el.props.className}>{el.props.children}</span>
        ))}
      </motion.div>
    </div>
  );
}
