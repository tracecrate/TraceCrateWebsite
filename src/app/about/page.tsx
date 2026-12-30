import { getTeam } from "@/lib/api";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, managedPageMeta } from "@/lib/seo";

import AboutHero from "@/components/sections/about/AboutHero";
import OurGoal from "@/components/sections/about/OurGoal";
import OurStory from "@/components/sections/about/OurStory";

import OurTeam from "@/components/sections/about/OurTeam";

import { ConsultCta } from "@/components/sections/services/ConsultCta";

export async function generateMetadata() { return managedPageMeta('/about'); }

export default async function Page() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(["About", "/about"])} />

      {/* About Hero */}
      <AboutHero />

      {/* Our Goal */}
      <OurGoal />

      {/* Our Team */}
      <OurTeam team={await getTeam()} />

      {/* Our Story */}
      <OurStory />

      {/* Consultation */}
      <ConsultCta showIntro={false} />
    </>
  );
}
