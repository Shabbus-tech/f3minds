import Hero from "@/components/home/Hero";
import Trust from "@/components/home/Trust";
import Method from "@/components/home/Method";
import ServicesGrid from "@/components/home/ServicesGrid";
import GrowthFinder from "@/components/home/GrowthFinder";
import Portfolio from "@/components/home/Portfolio";
import Why from "@/components/home/Why";
import Engagement from "@/components/home/Engagement";
import FinalCta from "@/components/home/FinalCta";

export default function Home() {
  return (
    <>
      <Hero />
      <Trust />
      <Method />
      <ServicesGrid />
      <GrowthFinder />
      <Portfolio />
      <Why />
      <Engagement />
      <FinalCta />
    </>
  );
}
