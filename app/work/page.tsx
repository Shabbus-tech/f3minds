import type { Metadata } from "next";
import SplitText from "@/components/SplitText";
import WorkGrid from "@/components/WorkGrid";

export const metadata: Metadata = { title: "Work" };

export default function WorkPage() {
  return (
    <>
      <section className="page-hero">
        <p className="label">( Work )</p>
        <p className="lede">Ideas are only as good as what they become. Websites we have built and design work we have crafted.</p>
        <SplitText as="h1" className="page-title" text="LESS TALK. MORE WORK." />
      </section>
      <section className="section">
        <WorkGrid />
      </section>
    </>
  );
}
