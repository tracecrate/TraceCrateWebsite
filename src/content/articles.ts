import type { Blog } from "@/lib/api";
export const categoryOf = (post: Blog) => post.category?.name || "General";
export const articlePath = (post: Blog) =>
  "/blog/" + encodeURIComponent(post.slug || post.uuid);
