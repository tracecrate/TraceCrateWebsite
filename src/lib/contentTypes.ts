type Theme = "teal" | "green" | "dark" | "light";
type Step = { step_number: number; title: string; description: string };
export type Service = {
  uuid: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  sort_order: number;
  is_featured: boolean;
  media?: { short_title?: string; icon_svg_url?: string; icon_alt?: string; icon_title?: string; banner_image_url?: string; banner_alt?: string; banner_title?: string };
  seo?: { meta_title?: string; meta_description?: string; og_image_alt?: string; og_image_title?: string; og_image_url?: string };
  highlight_stats?: {
    metric: string;
    label: string;
    theme: Theme;
    icon_type: string;
  }[];
  sub_services?: {
    sort_order: number;
    title: string;
    description: string;
    image_url: string; image_alt?: string; image_title?: string;
    checklist: string[];
  }[];
  detail?: {
    hero?: {
      badge: string;
      headline_prefix: string;
      highlighted_text: string;
      subheadline: string;
    };
    metrics_bar?: { value: string; label: string }[];
    value_proposition?: {
      eyebrow: string;
      heading: string;
      subheading: string;
      steps: Step[];
    };
    why_choose_us?: {
      eyebrow: string;
      heading_prefix: string;
      highlighted_text: string;
      cards: { headline: string; sublabel: string; theme: Theme }[];
    };
  };
};
export type Member = {
  uuid: string;
  name: string;
  designation: string;
  image_url: string; image_alt?: string; image_title?: string;
};
export type Category = { slug: string; name: string };
export type Block = { id?: string; sort_order: number } & (
  | { type: "paragraph"; text: string }
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "quote"; text: string; author?: string }
  | { type: "image"; url: string; alt: string; image_title?: string; caption?: string }
  | { type: "list"; style: "ordered" | "unordered"; items: string[] }
);
export type Blog = {
  id: string | undefined;
  uuid: string;
  slug?: string;
  title: string;
  subtitle?: string;
  excerpt: string;
  body?: string;
  created_at: string;
  published_at?: string;
  updated_at?: string;
  category?: Category;
  tags?: string[];
  image_url: string | null;
  thumbnail_url?: string;
  thumbnail_alt?: string; thumbnail_title?: string;
  cover_image_url?: string;
  cover_image_alt?: string; cover_image_title?: string;
  hero_image?: { url: string; alt: string; title?: string; caption?: string };
  elements?: Block[];
  cta_label?: string;
  author?: { name: string; role: string; avatar_badge: string };
  related_blogs?: Blog[];
  featured_spotlight?: Blog;
  share?: { channels: { label: string; share_url: string }[] };
  seo?: { highlight?:string; link?:string; meta_title: string; meta_description: string; og_image_alt?: string; og_image_title?: string; og_image_url: string };
};
export type BlogPage = {
  hero_featured_post: Blog | null;
  more_blog_posts: Blog[];
  blogs: Blog[];
  categories: Category[];
  active_category: string;
  pagination: { page: number; total_pages: number; total_items: number };
};
