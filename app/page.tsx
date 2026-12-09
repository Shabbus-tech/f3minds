import ParticleHero from "@/components/ParticleHero";
import Marquee from "@/components/Marquee";
import StackCards from "@/components/StackCards";
import RingGallery from "@/components/RingGallery";
import ImageTrail from "@/components/ImageTrail";
import ScrollWords from "@/components/ScrollWords";
import ZoomThrough from "@/components/ZoomThrough";
import Skew from "@/components/Skew";

export default function Home() {
  return (
    <>
      <ParticleHero />
      <Skew>
        <Marquee items={["Brand Strategy", "AI Video Ads", "Social Media", "Performance", "Web Experiences", "Design"]} />
        <ScrollWords text="We are F3 Minds. We blend strategy, design, websites and AI-generated video into campaigns that stop the scroll and start conversations." />
      </Skew>
      <ZoomThrough />
      <StackCards />
      <RingGallery />
      <ImageTrail />
    </>
  );
}
