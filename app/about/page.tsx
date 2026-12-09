import type { Metadata } from "next";
import SplitText from "@/components/SplitText";
import Reveal from "@/components/Reveal";
import Marquee from "@/components/Marquee";
import ScrollWords from "@/components/ScrollWords";

export const metadata: Metadata = { title: "About" };

const values = [
  { k: "Fast", d: "AI production means we test ten ideas in the time others make one. Speed is a creative advantage." },
  { k: "Fearless", d: "Safe work gets scrolled past. We pitch the bold version first, then back it with data." },
  { k: "Future-ready", d: "We build with the newest tools, like Higgsfield and Claude, so your brand is never a step behind." },
];

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">About F3 Minds</p>
        <SplitText as="h1" className="page-title" text="THREE F'S. ONE OBSESSION." />
      </section>
      <ScrollWords text="We are a marketing agency for brands that want to be remembered. We mix strategy, social and performance with AI-generated video, so every campaign looks expensive and moves fast." />
      <Marquee items={["Fast", "Fearless", "Future-ready"]} baseVelocity={-3} />
      <section className="section values">
        {values.map((v, i) => (
          <Reveal key={v.k} delay={i * 0.1} className="value">
            <span className="value-f">F</span>
            <h3>{v.k}</h3>
            <p>{v.d}</p>
          </Reveal>
        ))}
      </section>
    </>
  );
}
