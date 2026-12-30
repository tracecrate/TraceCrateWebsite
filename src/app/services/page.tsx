import { ServiceHero } from "@/components/sections/services/ServiceHero";
import { ServicesIntro } from "@/components/sections/services/ServicesIntro";
import { ServiceList } from "@/components/sections/services/ServiceList";
import { PartnerGrowth } from "@/components/sections/services/PartnerGrowth";
import { WhyBest } from "@/components/sections/services/WhyBest";
import { ConsultCta } from "@/components/sections/services/ConsultCta";
import { getServices } from "@/lib/api";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, managedPageMeta } from "@/lib/seo";
export async function generateMetadata() { return managedPageMeta('/services'); }
export default async function ServicesPage() {
  const items = await getServices();
  return (
    <>
      <JsonLd data={breadcrumbSchema(["Services", "/services"])} />
      <ServiceHero
        kicker="Our Services"
        before="Own the digital attention."
        mark="Dominate"
        after="the market Connect your brand with the people you love."
        text="In the competitive virtual landscape, users are always searching, scrolling, and comparing to decide on their needs."
      />
      <ServicesIntro items={items} />
      <ServiceList items={[...items].sort((a,b)=>Number(!!b.is_featured)-Number(!!a.is_featured))} />
      <PartnerGrowth />
      <WhyBest />
      <ConsultCta />
    </>
  );
}
