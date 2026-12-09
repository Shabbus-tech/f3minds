"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/** Counter intro shown once per browser session. */
export default function Preloader() {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(true);

  useEffect(() => {
    if (sessionStorage.getItem("f3-loaded")) return;
    setDone(false);
    let n = 0;
    const id = setInterval(() => {
      n = Math.min(100, n + Math.ceil(Math.random() * 9));
      setCount(n);
      if (n === 100) {
        clearInterval(id);
        setTimeout(() => {
          sessionStorage.setItem("f3-loaded", "1");
          setDone(true);
        }, 400);
      }
    }, 45);
    return () => clearInterval(id);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="preloader"
          exit={{ y: "-100%", transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }}
        >
          <div className="preloader-word">
            {["Fast", "Fearless", "Future"].map((w, i) => (
              <motion.span key={w} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.25 }}>
                {w}.
              </motion.span>
            ))}
          </div>
          <div className="preloader-count">{count}</div>
          <div className="preloader-bar" style={{ transform: `scaleX(${count / 100})` }} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
