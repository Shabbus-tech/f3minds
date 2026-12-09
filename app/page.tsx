import Hero from "@/components/home/Hero";
import Thinking from "@/components/home/Thinking";
import Services from "@/components/home/Services";
import Difference from "@/components/home/Difference";
import Process from "@/components/home/Process";
import Work from "@/components/home/Work";
import Engagement from "@/components/home/Engagement";
import Industries from "@/components/home/Industries";
import Faq from "@/components/home/Faq";
import FinalCta from "@/components/home/FinalCta";
import { faqs } from "@/lib/data";

export default function Home() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <Hero />
      <Thinking />
      <Services />
      <Difference />
      <Process />
      <Work />
      <Engagement />
      <Industries />
      <Faq />
      <FinalCta />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
    </>
  );
}
