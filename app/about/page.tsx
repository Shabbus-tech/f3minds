import type { Metadata } from "next";
import Link from "next/link";
import Method from "@/components/home/Method";
import Why from "@/components/home/Why";
import { industries, processSteps } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description: "F3 Minds is a growth and technology partner bringing strategy, creativity and technology together for ambitious brands in India and worldwide.",
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <p className="label">About F3 Minds</p>
        <h1 className="page-title">MINDS THAT MOVE BRANDS.</h1>
        <p className="lede">We are a growth and technology partner for startups, growing businesses and established companies in India and around the world. Digital marketing, branding, creative design and technology, under one roof, so your brand grows in one clear direction.</p>
        <div className="h-hero-cta"><Link href="/contact" className="btn btn-lg">Let&apos;s Talk About Your Growth <span aria-hidden>→</span></Link></div>
      </section>
      <Method />
      <Why />
      <section className="process" aria-labelledby="proc-h">
        <header className="sec-head" data-reveal>
          <p className="label">How a project runs</p>
          <h2 id="proc-h" className="h2">A CLEAR PROCESS, <span className="o">NO SURPRISES.</span></h2>
        </header>
        <ol className="proc-list">
          {processSteps.map((s) => (
            <li key={s.n} data-reveal><span>{s.n}</span><h3>{s.title}</h3><p>{s.text}</p></li>
          ))}
        </ol>
      </section>
      <section className="ind" aria-labelledby="ind-h">
        <header className="sec-head" data-reveal>
          <p className="label">Industries</p>
          <h2 id="ind-h" className="h2">INDUSTRIES WE UNDERSTAND.</h2>
        </header>
        <ul className="ind-grid">
          {industries.map((d) => <li key={d.name} data-reveal><h3>{d.name}</h3><p>{d.line}</p></li>)}
        </ul>
      </section>
    </>
  );
}
