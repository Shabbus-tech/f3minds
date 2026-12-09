import ParticleHero from "@/components/ParticleHero";
import Marquee from "@/components/Marquee";
import StackCards from "@/components/StackCards";
import RingGallery from "@/components/RingGallery";
import ImageTrail from "@/components/ImageTrail";
import ScrollWords from "@/components/ScrollWords";

export default function Home() {
  return (
    <>
      <ParticleHero />
      <Marquee items={["Brand Strategy", "AI Video Ads", "Social Media", "Performance", "Web Experiences", "Design"]} />
      <ScrollWords text="We are F3 Minds. We blend strategy, design, websites and AI-generated video into campaigns that stop the scroll and start conversations." />
      <StackCards />
      <RingGallery />
      <ImageTrail />
    </>
  );
}
