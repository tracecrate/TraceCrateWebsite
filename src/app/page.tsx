import Hero from "@/components/sections/home/Hero";
import AboutIntro from "@/components/sections/home/AboutIntro";
import Statement from "@/components/sections/home/Statement";
import ServiceTimeline from "@/components/sections/home/ServiceTimeline";
import WorkCycle from "@/components/sections/home/WorkCycle";
import DontChoose from "@/components/sections/home/DontChoose";
import RightFit from "@/components/sections/home/RightFit";
import Clientele from "@/components/sections/home/Clientele";
import Faq from "@/components/sections/home/Faq";
import { getFaqs, getServices } from "@/lib/api";
import JsonLd from "@/components/seo/JsonLd";
import { managedPageMeta } from "@/lib/seo";

export async function generateMetadata() { return managedPageMeta('/'); }

export default async function Home() {
  const faqs = (await getFaqs()).map((f) => [f.question, f.answer]);
  const answered = faqs.filter(([, a]) => a && a !== "Add answer.");
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: answered.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
  return (
    <>
      {answered.length > 0 && <JsonLd data={faqSchema} />}
      <Hero />
      <AboutIntro />
      <Statement />
      <ServiceTimeline services={await getServices()} />
      <WorkCycle />
      <DontChoose />
      <RightFit />
      <Clientele />
      {!!answered.length && <Faq items={answered} />}
    </>
  );
}
