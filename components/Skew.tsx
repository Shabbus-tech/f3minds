"use client";
import type { ReactNode } from "react";
import { motion, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";

/** Leans its content with scroll speed, so the page feels physical. */
export default function Skew({ children, max = 6 }: { children: ReactNode; max?: number }) {
  const { scrollY } = useScroll();
  const v = useSpring(useVelocity(scrollY), { stiffness: 300, damping: 50 });
  const skewY = useTransform(v, [-3000, 0, 3000], [max, 0, -max], { clamp: true });
  return <motion.div style={{ skewY }}>{children}</motion.div>;
}
