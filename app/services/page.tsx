import type { Metadata } from "next";
import ServicesAccordion from "@/components/ServicesAccordion";
import SplitText from "@/components/SplitText";
import Marquee from "@/components/Marquee";

export const metadata: Metadata = { title: "Services" };

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">Services</p>
        <SplitText as="h1" className="page-title" text="ONE AGENCY. EVERY INGREDIENT." />
        <p className="lead">Strategy, creative, media and AI production under one roof, mixed to fit your goals.</p>
      </section>
      <Marquee items={["Strategy", "AI Video", "Social", "Paid Ads", "Content", "Web"]} baseVelocity={3} />
      <section className="section">
        <ServicesAccordion />
      </section>
    </>
  );
}
