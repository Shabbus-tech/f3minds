import type { Metadata } from "next";
import SplitText from "@/components/SplitText";
import Reveal from "@/components/Reveal";
import Thinking from "@/components/home/Thinking";
import Difference from "@/components/home/Difference";
import Process from "@/components/home/Process";
import Industries from "@/components/home/Industries";

export const metadata: Metadata = {
  title: "About",
  description: "F3 Minds is a growth and technology partner bringing strategy, creativity and technology together for ambitious brands.",
};

const traits = ["Creative", "Intelligent", "Bold", "Innovative", "Futuristic", "Strategic", "Confident"];

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <p className="label">( About F3 Minds )</p>
        <SplitText as="h1" className="page-title" text="MINDS THAT MOVE BRANDS." />
        <p className="lede">We are a growth and technology partner for startups, growing businesses and established companies in India and around the world. Strategy, creativity and technology, under one roof.</p>
      </section>
      <section className="section traits">
        {traits.map((t, i) => (
          <Reveal key={t} delay={i * 0.04}><span className={i % 3 === 1 ? "o" : ""}>{t}.</span></Reveal>
        ))}
      </section>
      <Thinking />
      <Difference />
      <Process />
      <Industries />
    </>
  );
}
