import type { Metadata } from "next";
import SplitText from "@/components/SplitText";
import WorkGrid from "@/components/WorkGrid";

export const metadata: Metadata = { title: "Work" };

export default function WorkPage() {
  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">Work</p>
        <SplitText as="h1" className="page-title" text="MADE TO STOP THE SCROLL." />
      </section>
      <section className="section">
        <WorkGrid />
      </section>
    </>
  );
}
