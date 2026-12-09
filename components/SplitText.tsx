"use client";
import { Fragment } from "react";
import { motion } from "framer-motion";

type Props = { text: string; className?: string; as?: "h1" | "h2" | "h3" | "p"; delay?: number };

/** Reveals a heading word by word as it scrolls into view. */
export default function SplitText({ text, className, as = "h2", delay = 0 }: Props) {
  const Tag = motion[as];
  const words = text.split(" ");
  return (
    <Tag className={className} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} aria-label={text}>
      {words.map((w, i) => (
        <Fragment key={i}>
        <span className="split-mask" aria-hidden>
          <motion.span
            className="split-word"
            variants={{
              hidden: { y: "110%", rotate: 4 },
              show: { y: "0%", rotate: 0, transition: { duration: 0.9, ease: [0.2, 0.8, 0.2, 1], delay: delay + i * 0.05 } },
            }}
          >
            {w}
          </motion.span>
        </span>
        {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </Tag>
  );
}
