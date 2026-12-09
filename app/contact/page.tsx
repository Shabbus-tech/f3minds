import type { Metadata } from "next";
import { Suspense } from "react";
import SplitText from "@/components/SplitText";
import ContactFlow from "@/components/ContactFlow";

export const metadata: Metadata = { title: "Contact", description: "Tell us about your business and goals. contact@f3minds.com" };

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <p className="label">( Contact )</p>
        <SplitText as="h1" className="page-title" text="YOUR NEXT BIG MOVE STARTS HERE." />
        <p className="lede">Prefer email? Write to <a className="link" href="mailto:contact@f3minds.com">contact@f3minds.com</a></p>
      </section>
      <section className="section">
        <Suspense><ContactFlow /></Suspense>
      </section>
    </>
  );
}
