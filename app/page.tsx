import Link from "next/link";
import HeroReveal from "@/components/HeroReveal";
import PourScene from "@/components/PourScene";
import MixBuilder from "@/components/MixBuilder";
import Marquee from "@/components/Marquee";
import ServicesHover from "@/components/ServicesHover";
import HorizontalWork from "@/components/HorizontalWork";
import SplitText from "@/components/SplitText";
import Reveal from "@/components/Reveal";
import StudioLoop from "@/components/StudioLoop";

export default function Home() {
  return (
    <>
      <HeroReveal />
      <Marquee items={["Brand Strategy", "AI Video Ads", "Social Media", "Performance", "Content Production", "Web Experiences"]} />
      <PourScene />
      <MixBuilder />

      <section className="section">
        <p className="eyebrow">What we do</p>
        <SplitText as="h2" className="display" text="Everything your brand needs to grow." />
        <ServicesHover />
      </section>

      <HorizontalWork />

      <section className="section studio-teaser">
        <div>
          <p className="eyebrow">F3 AI Studio · powered by Higgsfield</p>
          <SplitText as="h2" className="display" text="Studio-grade visuals in days, not months." />
          <Reveal>
            <p className="lead">
              Product films, campaign imagery and ad variations generated with Higgsfield and finished by our creative team.
              This website&apos;s visuals were made the same way.
            </p>
            <Link href="/studio" className="btn">Enter the studio</Link>
          </Reveal>
        </div>
        <StudioLoop />
      </section>
    </>
  );
}
