"use client";
import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import ScrollVideo from "./ScrollVideo";

const steps = [
  { word: "Find", text: "We dig into your audience, competitors and numbers to find the angle that moves the needle." },
  { word: "Forge", text: "Strategy becomes creative: concepts, Higgsfield-generated visuals, video and copy." },
  { word: "Fly", text: "We launch, measure and keep optimizing, so every campaign learns from the last." },
];

/** Scene 2: an idea pours into the campaign as you scroll. Process steps ride along. */
export default function PourScene() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [noVideo, setNoVideo] = useState(false);
  const [step, setStep] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (p) => setStep(p < 0.36 ? 0 : p < 0.7 ? 1 : 2));

  // Fallback animation values (used until pour.mp4 exists)
  const fill = useTransform(scrollYProgress, [0.15, 0.85], ["0%", "82%"]);
  const stream = useTransform(scrollYProgress, [0.05, 0.15, 0.8, 0.9], [0, 1, 1, 0]);
  const tilt = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, -110, -110, -20]);
  const sourceX = useTransform(scrollYProgress, [0, 0.15], ["-30%", "0%"]);
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section ref={ref} className="scene scene-pour">
      <div className="scene-sticky">
        <ScrollVideo src="/assets/hf/pour.mp4" progress={scrollYProgress} className="scene-video" onMissing={() => setNoVideo(true)} />

        {noVideo && (
          <div className="pour-fallback" aria-hidden>
            <motion.div className="pour-source" style={{ rotate: tilt, x: sourceX }}>
              <div className="pour-bottle" />
            </motion.div>
            <motion.div className="pour-stream" style={{ opacity: stream }} />
            <div className="pour-glass">
              <motion.div className="pour-liquid" style={{ height: fill }}>
                {Array.from({ length: 14 }).map((_, i) => (
                  <span key={i} className="bubble" style={{ left: `${(i * 37) % 90 + 5}%`, animationDelay: `${(i % 7) * 0.4}s` }} />
                ))}
              </motion.div>
            </div>
          </div>
        )}

        <div className="pour-copy">
          <p className="eyebrow">How we work</p>
          <div className="pour-word">
            {steps.map((s, i) => (
              <motion.span key={s.word} animate={{ y: step === i ? "0%" : step > i ? "-110%" : "110%" }} transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}>
                {s.word}.
              </motion.span>
            ))}
          </div>
          <motion.p key={step} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="pour-text">
            {steps[step].text}
          </motion.p>
          <div className="pour-progress"><motion.div style={{ scaleX: bar }} /></div>
        </div>
      </div>
    </section>
  );
}
