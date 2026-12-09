"use client";
import { motion } from "framer-motion";

/** Quick orange wipe between pages. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <motion.div className="curtain" initial={{ scaleY: 1 }} animate={{ scaleY: 0 }} transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }} aria-hidden />
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.2 }}>
        {children}
      </motion.div>
    </>
  );
}
