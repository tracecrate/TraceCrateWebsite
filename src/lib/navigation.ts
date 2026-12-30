import { slugify } from "./seo";
export const routes: Record<string, string> = {
  Home: "/",
  Services: "/services",
  About: "/about",
  Blog: "/blog",
  "Case Studies": "/case-studies",
};
// Both the home timeline and service directory must resolve to the same page.
export function servicePath(title: string) {
  if (/\bseo\b|search engine/i.test(title)) return "/seo";
  if (/web(site)? (design|development)/i.test(title)) return "/web-development";
  return "/services/" + slugify(title);
}
