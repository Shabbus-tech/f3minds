"use client";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Magnetic from "./Magnetic";

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-40%", "0%"]);

  return (
    <footer ref={ref} className="footer">
      <motion.div style={{ y }} className="footer-inner">
        <p className="eyebrow">Have a project in mind?</p>
        <Link href="/contact" className="footer-big" data-cursor="Let's talk">
          Let&apos;s make it <em>unforgettable</em>
        </Link>
        <div className="footer-row">
          <Magnetic><Link href="/contact" className="btn">Start a project</Link></Magnetic>
          <nav>
            <Link href="/services">Services</Link>
            <Link href="/work">Work</Link>
            <Link href="/studio">AI Studio</Link>
            <Link href="/about">About</Link>
          </nav>
        </div>
        <div className="footer-base">
          <span>© {new Date().getFullYear()} F3 Minds</span>
          <a href="mailto:contact@f3minds.com">contact@f3minds.com</a>
          <span>Fast ideas · Fearless creative · Future-ready growth</span>
        </div>
      </motion.div>
    </footer>
  );
}
