import defaults from "@/content/site-content.json";
import { cache } from "react";
export type Slot = { key: string; page: string; label: string; url: string; alt: string; title: string; decorative: boolean };
export type SeoPage = { label: string; title: string; description: string; og_image_url: string };
export type SiteContent = { images: Record<string, Slot>; pages: Record<string, SeoPage>; text: Record<string,{key:string;page:string;label:string;value:string;heading?:boolean}> };
export const initialContent = defaults as SiteContent;
export const getSiteContent = cache(async (): Promise<SiteContent> => initialContent);
