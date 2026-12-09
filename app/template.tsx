"use client";
import { motion } from "framer-motion";

/** Curtain wipe + fade on every route change. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <motion.div
        className="curtain"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        aria-hidden
      />
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.25, ease: [0.2, 0.8, 0.2, 1] }}>
        {children}
      </motion.div>
    </>
  );
}
