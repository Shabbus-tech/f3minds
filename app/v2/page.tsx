import type { Metadata } from "next";
import HeroB from "@/components/v2/Hero";
import { DifferenceB, EngagementB, FaqB, FinalB, IndustriesB, ProcessB, ServicesB, ThinkingB, WorkB } from "@/components/v2/Sections";

export const metadata: Metadata = { title: "Home (Version B)", robots: { index: false } };

export default function HomeB() {
  return (
    <div className="vb">
      <HeroB />
      <ThinkingB />
      <ServicesB />
      <DifferenceB />
      <ProcessB />
      <WorkB />
      <EngagementB />
      <IndustriesB />
      <FaqB />
      <FinalB />
    </div>
  );
}
