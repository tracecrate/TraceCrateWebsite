import { services } from "./site";
/** Fallback services, used when the API is empty or unreachable. Format: [title, summary, ...points] */
export const defaultServices = [
  [
    "Search Engine Optimisation (SEO)",
    "Visibility is nothing if your customers cannot find you when they need you most. Our industry experts deliver AI-driven and performance-focused strategies that boost your brand visibility.",
    "On-page SEO",
    "Off-page SEO",
    "Local SEO",
    "Technical SEO",
    "E-commerce SEO",
  ],
  [
    "Content marketing",
    "Content marketing is not just about publishing words, but it transforms strangers into loyal customers by building trust, and guiding them toward your brand.",
    "Content strategy planning",
    "Brand storytelling",
    "Content creation (articles, video & infographics)",
    "Cultural and regional language content",
  ],
  ...services.filter((_, index) => index !== 0 && index !== 2),
];
