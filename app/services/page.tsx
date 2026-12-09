import type { Metadata } from "next";
import ServicesAccordion from "@/components/ServicesAccordion";
import SplitText from "@/components/SplitText";
import Faq from "@/components/home/Faq";
import Engagement from "@/components/home/Engagement";

export const metadata: Metadata = {
  title: "Services",
  description: "Digital marketing, branding, website development, AI solutions, app development and AI creative production from one growth partner.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <p className="label">( Services )</p>
        <SplitText as="h1" className="page-title" text="ONE PARTNER. EVERYTHING YOUR BRAND NEEDS TO GROW." />
        <p className="lede">From building your identity to growing your digital presence, we bring strategy, creativity and technology together under one roof.</p>
      </section>
      <section className="section"><ServicesAccordion /></section>
      <Engagement />
      <Faq />
    </>
  );
}
