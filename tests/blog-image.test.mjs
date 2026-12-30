// Node 22.18+ (native TypeScript type stripping), no additional dependencies.
import { test } from "node:test";
import assert from "node:assert/strict";
import { blogImage } from "../src/lib/blogImage.ts";

const post = {
  title: "Post",
  cover_image_url: "/a.webp", cover_image_alt: "Cover alt", cover_image_title: "Cover title",
  thumbnail_url: "/b.webp", thumbnail_alt: "Thumbnail alt", thumbnail_title: "Thumbnail title",
  hero_image: { url: "/c.webp", alt: "Hero alt", title: "Hero title", caption: "Hero caption" },
};
test("matching image metadata per placement", () => {
  assert.equal(blogImage(post, "cover").title, "Cover title");
  assert.equal(blogImage(post, "thumbnail").title, "Thumbnail title");
  assert.equal(blogImage(post, "hero").title, "Hero title");
  assert.equal(blogImage(post, "hero").caption, "Hero caption");
});
test("same-URL fallback receives cover metadata", () => {
  const image = blogImage({...post, thumbnail_url: "/a.webp", thumbnail_alt: "Post", thumbnail_title: null}, "thumbnail");
  assert.equal(image.title, "Cover title");
  assert.equal(image.alt, "Cover alt");
  assert.equal(blogImage({...post,thumbnail_url:null,hero_image:null},"thumbnail").title,"Cover title");
});
test("no inappropriate title or fabricated image", () => {
  assert.equal(blogImage({...post, thumbnail_title: null}, "thumbnail").title, undefined);
  assert.equal(blogImage({...post, thumbnail_alt: ""}, "thumbnail").alt, "");
  assert.equal(blogImage({ title: "Post" }, "hero"), undefined);
});
