/** All SEO helpers live here: site details, page metadata and schema.org data. */
import type { Metadata } from "next";
import { getSiteContent } from "./siteContent";

/** Set NEXT_PUBLIC_SITE_URL to the live domain before deploying. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || (process.env.NODE_ENV === "production" ? "https://tracecrate.com" : "http://localhost:3000")
).replace(/\/$/, "");
export const SITE_NAME = "TraceCrate";

export const cleanTitle = (value?: string | null) => (value || "").replace(/\*\*/g, "").replace(/\s+/g, " ").trim();
export const cleanDescription = (value?: string | null) => cleanTitle(value).slice(0, 320).trim();
export function absoluteWebUrl(value?: string | null): string | undefined {
  if (!value) return undefined;
  try {
    const url = new URL(value, SITE_URL + "/");
    return ["http:", "https:"].includes(url.protocol) ? url.href : undefined;
  } catch { return undefined; }
}


export const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Title, description, canonical URL and social cards for one page. */
export function pageMeta(
  title: string,
  description: string,
  path: string,
  image?: string | null, imageAlt?:string,
): Metadata {
  title = cleanTitle(title) || SITE_NAME;
  description = cleanDescription(description) || `Explore ${title}.`;
  const imageUrl = absoluteWebUrl(image);
  const images = imageUrl ? [{url:imageUrl,alt:imageAlt || title}] : undefined;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "en_IN",
      type: "website",
      images,
    },
    twitter: {
      card: imageUrl ? "summary_large_image" : "summary",
      title,
      description,
      images,
    },
  };
}

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/tc/logo.webp`,
  description: "Digital marketing agency in Kolkata.",
  areaServed: "Kolkata",
};

/** breadcrumbSchema(["Blog", "/blog"], ["Post title", "/blog/1"]) */
export const breadcrumbSchema = (...trail: [string, string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: ([["Home", "/"], ...trail] as [string, string][]).map(
    ([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: SITE_URL + path,
    }),
  ),
});

/** SEO metadata is resolved server-side independently from UI content. */
export async function managedPageMeta(path:string, fallbackTitle?:string, fallbackDescription?:string):Promise<Metadata> {
 const {pages}=await getSiteContent();
 const page=pages[path];
 return pageMeta(cleanTitle(page?.title)||fallbackTitle||SITE_NAME,cleanDescription(page?.description)||fallbackDescription||"TraceCrate digital marketing agency",path,page?.og_image_url);
}
