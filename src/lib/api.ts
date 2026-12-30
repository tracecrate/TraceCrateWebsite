import { cache } from "react";
import type { Service, Blog, Member, BlogPage } from "./contentTypes";
import { fallbackServices } from "@/content/fallbackServices";
export type { Service, Blog } from "./contentTypes";
export type Faq = { question: string; answer: string };
const BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000/api/v1";
const ENDPOINTS = {
  services: "/services",
  blogs: "/blogs",
  faqs: "/faqs",
  enquiries: "/enquiries",
} as const;

// Do not cache editorial reads. Published edits should be visible on reload.
async function read<T>(path: string): Promise<T | null> {
  try {
    const response = await fetch((process.env.API_URL || BASE) + path, {
      cache: "no-store",
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}
type Page<T> = { data: T[]; last_page: number };
async function collection<T>(path: string) {
  const rows: T[] = [];
  for (let page = 1; page <= 100; page++) {
    const result = await read<Page<T>>(path + "?per_page=50&page=" + page);
    if (!result?.data) break;
    rows.push(...result.data);
    if (!result.last_page || result.last_page <= page) break;
  }
  return rows;
}
const get = async <T>(path: string) =>
  (await read<{ data: T }>(path))?.data ?? null;
function serviceKey(value?: string | null) {
  const key = value?.trim();
  return key && !/^(null|undefined)$/i.test(key) ? key : "";
}

function withServiceKey(service: Service) {
  return { ...service, slug: serviceKey(service.slug) || serviceKey(service.uuid) };
}

export async function getServices(usePreview = true) {
  const response=await read<Page<Service>>("/services?per_page=50&page=1");
  if(!response) return usePreview ? fallbackServices : [];
  if((response.last_page||1)<=1) return response.data.map(withServiceKey).filter(s=>s.slug);
  return (await collection<Service>("/services")).map(withServiceKey).filter(s=>s.slug);
}

export const getService = cache(async (slug: string) => {
  const key = serviceKey(slug);
  if (!key) return null;
  const response=await read<{data:Service}>("/services/" + encodeURIComponent(key));
  if(response?.data) return withServiceKey(response.data);
  // Use design preview only when the API itself is unavailable, not for unpublished records.
  const available=await read<Page<Service>>("/services?per_page=1");
  return available ? null : fallbackServices.find(s=>s.slug===key)||null;
});

export const getTeam = () => collection<Member>("/teams");
export const getBlogs = () => collection<Blog>("/blogs");
export const getBlog = cache((slug: string) =>
  get<Blog>("/blogs/" + encodeURIComponent(slug)));
export const getBlogPage = (category: string, page: number) =>
  read<BlogPage>(
    "/blogs?" +
      new URLSearchParams({ category, page: String(page), limit: "9" }),
  );
// ---- FAQs ----
export const getFaqs = async () =>
  collection<Faq>(ENDPOINTS.faqs);

// ---- Enquiries ----
export const sendEnquiry = (body: Record<string, string>) =>
  fetch(BASE + ENDPOINTS.enquiries, {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
