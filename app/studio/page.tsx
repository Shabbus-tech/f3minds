import type { Metadata } from "next";
import SplitText from "@/components/SplitText";
import StudioPlayground from "@/components/StudioPlayground";
import Reveal from "@/components/Reveal";
import StudioLoop from "@/components/StudioLoop";

export const metadata: Metadata = { title: "AI Studio" };

const pipeline = [
  { n: "01", t: "Brief", d: "We define the product, the mood and the story each frame needs to tell." },
  { n: "02", t: "Generate", d: "Higgsfield creates hero images, cut-outs and image edits for every state of the product." },
  { n: "03", t: "Animate", d: "The best frames become camera-moving video: reveals, pours, orbits and loops." },
  { n: "04", t: "Build", d: "Claude turns the media into interactive, scroll-driven experiences like this site." },
  { n: "05", t: "Ship", d: "Our team reviews every asset, then we launch across web, social and ads." },
];

export default function StudioPage() {
  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">F3 AI Studio · powered by Higgsfield</p>
        <SplitText as="h1" className="page-title" text="WHO SAID WEBSITES ARE ONLY FOR BROWSING?" />
        <p className="lead">We generate cinematic product media with Higgsfield and turn it into sites, ads and content people play with.</p>
      </section>

      <section className="section">
        <StudioPlayground />
      </section>

      <section className="section two-col">
        <div>
          <p className="eyebrow">The pipeline</p>
          <SplitText as="h2" className="display" text="From prompt to experience." />
          <ol className="pipeline">
            {pipeline.map((p, i) => (
              <Reveal key={p.n} delay={i * 0.06}>
                <li>
                  <span className="svc-num">{p.n}</span>
                  <div><h3>{p.t}</h3><p>{p.d}</p></div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
        <div className="sticky-col"><StudioLoop /></div>
      </section>
    </>
  );
}
