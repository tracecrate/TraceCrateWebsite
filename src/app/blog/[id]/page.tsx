import { notFound, permanentRedirect } from "next/navigation";
import Article from "@/components/sections/blog/Article";
import { getBlog, getBlogs } from "@/lib/api";
import JsonLd from "@/components/seo/JsonLd";
import {
  SITE_URL,
  breadcrumbSchema,
  organizationSchema,
  pageMeta,
  cleanTitle,
  cleanDescription,
  absoluteWebUrl,
} from "@/lib/seo";
import type { Blog } from "@/lib/contentTypes";
import { articlePath } from "@/content/articles";
import { blogImage } from "@/lib/blogImage";

export const dynamic = "force-dynamic";
export const dynamicParams = true;

type Props = { params: Promise<{ id: string }> };



const descriptionOf = (blog: Blog) =>
  cleanDescription(blog.seo?.meta_description) ||
  cleanDescription(blog.excerpt) ||
  cleanDescription(blog.elements?.find((block) => block.type === "paragraph")?.text) ||
  cleanDescription(blog.body?.startsWith("TC1:")?"":blog.body) ||
  cleanTitle(blog.title);

const imageOf = (blog: Blog) => blogImage(blog, "hero")?.src;

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const blog = await getBlog(id);
  if (!blog) {
    return { title: "Blog not found", robots: { index: false, follow: false } };
  }
  const metadata = pageMeta(
    cleanTitle(blog.seo?.meta_title) || cleanTitle(blog.title),
    descriptionOf(blog),
    articlePath(blog),
    blog.seo?.og_image_url || imageOf(blog), blog.seo?.og_image_alt,
  );
  return {
    ...metadata,
    openGraph: { ...metadata.openGraph, type: "article" as const },
  };
}

/** The article and both JSON-LD scripts are resolved together, outside Suspense. */
export default async function Page({ params }: Props) {
  const { id } = await params;
  const blog = await getBlog(id);
  if (!blog) notFound();
  if (blog.slug && id !== blog.slug) permanentRedirect(articlePath(blog));

  const related = (blog.related_blogs || [])
    .filter((b) => b.uuid !== blog.uuid)
    .slice(0, 3);
  const headline = cleanTitle(blog.title);
  const date = blog.published_at || blog.created_at;

  return (
    <>
      <JsonLd
        data={breadcrumbSchema(["Blog", "/blog"], [headline, articlePath(blog)])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline,
          description: descriptionOf(blog),
          image: absoluteWebUrl(imageOf(blog)),
          datePublished: date,
          dateModified: blog.updated_at || date,
          mainEntityOfPage: SITE_URL + articlePath(blog),
          author: blog.author?.name?.trim()
            ? { "@type": "Person", name: blog.author.name.trim() }
            : organizationSchema,
          publisher: organizationSchema,
        }}
      />
      <Article post={blog} related={related} />
    </>
  );
}