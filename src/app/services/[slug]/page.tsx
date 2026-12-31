import {published} from "@/lib/sections";
import { notFound, permanentRedirect, redirect } from "next/navigation";
import { getService, getServices } from "@/lib/api";
import { fallbackServices } from "@/content/fallbackServices";
import JsonLd from "@/components/seo/JsonLd";
import {
  breadcrumbSchema,
  SITE_URL,
  organizationSchema,
  pageMeta,
  cleanTitle,
  cleanDescription,
} from "@/lib/seo";
import ServiceContent from "@/components/sections/services/ServiceContent";

export const dynamic = "force-dynamic";
export const dynamicParams = true;

type Props = { params: Promise<{ slug: string }> };



export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const s = await getService(slug);
  return s && published(s).length
    ? {
        ...pageMeta(
          cleanTitle(s.seo?.meta_title) || s.title + " | TraceCrate",
          cleanDescription(s.seo?.meta_description) || s.summary,
          "/services/" + s.slug,
          s.seo?.og_image_url || s.media?.banner_image_url, s.seo?.og_image_alt || s.media?.banner_alt,
        ),
        ...(s.uuid.startsWith("preview-")
          ? { robots: { index: false, follow: true } }
          : {}),
      }
    : { title: "Service not found", robots: { index: false, follow: false } };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const service = await getService(slug);
  if (!service) notFound();
  if (!published(service).length) redirect("/services?missing="+encodeURIComponent(service.slug));
  if (service.slug !== slug) {
    permanentRedirect("/services/" + encodeURIComponent(service.slug));
  }
  return (
    <>
      <JsonLd
        data={breadcrumbSchema(
          ["Services", "/services"],
          [service.title, "/services/" + service.slug],
        )}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.title,
          description: service.summary,
          url: SITE_URL + "/services/" + service.slug,
          provider: organizationSchema,
        }}
      />
      <ServiceContent service={service} />
    </>
  );
}