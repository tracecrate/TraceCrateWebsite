import type { Blog } from "./contentTypes";

type Placement = "cover" | "thumbnail" | "hero";
type BlogImage = { src: string; alt: string; title?: string; caption?: string };
type Candidate = { src?: string | null; alt?: string | null; title?: string | null; caption?: string | null };

/** Keep the selected image and its SEO fields together. The API can return
 * the cover URL as a missing thumbnail/hero's fallback. Borrow metadata only
 * when the other field refers to that very same URL, never another picture. */
export function blogImage(post: Blog, placement: Placement): BlogImage | undefined {
    const cover: Candidate = { src: post.cover_image_url, alt: post.cover_image_alt, title: post.cover_image_title };
    const thumbnail: Candidate = { src: post.thumbnail_url, alt: post.thumbnail_alt, title: post.thumbnail_title };
    const hero: Candidate = { src: post.hero_image?.url, alt: post.hero_image?.alt, title: post.hero_image?.title, caption: post.hero_image?.caption };
    const legacy: Candidate = { src: post.image_url };
    // Preserve the existing selection priorities in cards and articles.
    const choices = placement === "hero" ? [hero, cover, legacy, thumbnail]
        : placement === "cover" ? [cover, hero, legacy, thumbnail]
        : [thumbnail, hero, legacy, cover];
    const selected = choices.find(candidate => candidate.src?.trim());
    if (!selected?.src) return undefined;
    const same = choices.filter(candidate => candidate.src === selected.src);
    const title = same.map(candidate => candidate.title?.trim()).find(Boolean);
    // Preserve an explicit empty alt for decorative images. Otherwise prefer
    // descriptive metadata over the generic blog-title fallback from the API.
    const alt = selected.alt === "" ? "" :
        same.find(candidate => candidate.alt?.trim() && candidate.alt !== post.title)?.alt
        ?? selected.alt ?? same.find(candidate => candidate.alt != null)?.alt ?? post.title;
    return { src: selected.src, alt, title, caption: selected.caption || undefined };
}
