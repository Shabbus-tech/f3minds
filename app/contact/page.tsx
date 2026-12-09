import type { Metadata } from "next";
import { Suspense } from "react";
import SplitText from "@/components/SplitText";
import ContactFlow from "@/components/ContactFlow";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">Contact</p>
        <SplitText as="h1" className="page-title" text="LET'S MIX SOMETHING NEW." />
      </section>
      <section className="section">
        <Suspense>
          <ContactFlow />
        </Suspense>
      </section>
    </>
  );
}
