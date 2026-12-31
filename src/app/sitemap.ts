import {published} from "@/lib/sections";
import type { MetadataRoute } from "next";
import { getBlogs, getServices } from "@/lib/api";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = [
    "/",
    "/about",
    "/services",

    "/blog",
    "/contact",
    "/case-studies",
    "/career",
    "/terms-of-service",
    "/privacy-policy",
  ];
  const services = (await getServices(false)).filter(s=>published(s).length).map((s) => "/services/" + s.slug);
  const blogs = (await getBlogs()).map((b) => ({
    url: `${SITE_URL}/blog/${b.slug || b.uuid}`,
    lastModified: b.updated_at || b.published_at || b.created_at,
  }));
  return [
    ...[...pages, ...services].map((p) => ({ url: SITE_URL + p })),
    ...blogs,
  ];
}
