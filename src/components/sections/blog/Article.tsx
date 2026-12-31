import Formatted from "@/components/ui/Formatted";
import MediaImage from "@/components/ui/MediaImage";
import Link from "next/link";
import type { Blog } from "@/lib/api";
import { articlePath } from "@/content/articles";
import { blogImage } from "@/lib/blogImage";
import { SITE_URL, cleanTitle } from "@/lib/seo";
import ArticleBlocks from "./ArticleBlocks";
import BlogGrid from "./BlogGrid";
import "./article.css";

const channels = [
    [
        "X",
        "https://x.com/intent/tweet?url=",
        "#000",
        "M3 3h5l13 18h-5L3 3Zm17 0L4 21",
    ],
    [
        "LinkedIn",
        "https://www.linkedin.com/sharing/share-offsite/?url=",
        "#0077b5",
        "M4 8v12M4 4v.1M10 8v12m0-7c0-6 10-7 10 0v7",
    ],
    [
        "WhatsApp",
        "https://wa.me/?text=",
        "#30cd59",
        "M4 17a9 9 0 1 1 3 3l-5 1 2-4Zm4-10c-2 4 6 12 9 9l-3-2-1 1-4-4 1-1-2-3Z",
    ],
    [
        "Facebook",
        "https://www.facebook.com/sharer/sharer.php?u=",
        "#0866ff",
        "M13 22V7Q13 3 18 4M8 11h9",
    ],
];
function Share({ post }: { post: Blog }) {
    const url = encodeURIComponent(SITE_URL + articlePath(post));
    const title = encodeURIComponent(cleanTitle(post.title));
    const shareLinks: Record<string,string> = {
        X: `https://twitter.com/intent/tweet?text=${title}&url=${url}`,
        LinkedIn: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
        WhatsApp: `https://wa.me/?text=${title}%0A%0A${url}`,
        Facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
    };
    return (
        <footer className="story-share" aria-label="Share this article">
            <p className="story-share-label">Share this article</p>

            <div>
                {channels.map(([name, , color, path], i) => (
                    <a
                        key={name}
                        href={shareLinks[name]}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={`Share on ${name}`}
                        aria-label={`Share on ${name}`}
                        style={{ background: color }}
                    >
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="white"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={[1.4, 3.5, 1.6, 4][i]}
                        >
                            <path d={path} />
                        </svg>
                    </a>
                ))}
            </div>
        </footer>
    );
}
export default function Article({
    post,
    related,
}: {
    post: Blog;
    related: Blog[];
}) {
    const image = blogImage(post, "hero");
    const aggregate = post.elements?.map(b=>"text" in b?b.text:"items" in b?b.items.join("\n"):"").filter(Boolean).join("\n\n");
    const mainText = post.body?.trim() !== aggregate?.trim() ? post.body : "";
    const date = post.published_at || post.created_at;
    const url =
        "/blog?category=" +
        encodeURIComponent(post.category?.slug || "general") +
        "#posts";
    const highlight=post.seo?.highlight?.trim()||"";
    const index=highlight?post.title.indexOf(highlight):-1;
    const parts=index>=0?[post.title.slice(0,index),highlight,post.title.slice(index+highlight.length)]:post.title.split(/(\*\*[^*]+\*\*)/gi);
    return (
        <div className="story-shell">
            <div className="story-frame">
                <article>
                    <header className="story-header">
                        <i aria-hidden className="story-triangle">
                            ▷
                        </i>
                        <nav aria-label="Article navigation">
                            <Link href={url}>
                                {post.category?.name || "General"}
                            </Link>
                            <span>→</span>
                            <Link href="/blog">Blog</Link>
                            <Link
                                className="story-arrow"
                                href={
                                    related[1] ? articlePath(related[1]) : url
                                }
                                aria-label={
                                    related[1]
                                        ? "Previous related article"
                                        : "Back to category"
                                }
                            >
                                ←
                            </Link>
                            <Link
                                className="story-arrow"
                                href={
                                    related[0]
                                        ? articlePath(related[0])
                                        : "/blog"
                                }
                                aria-label={
                                    related[0]
                                        ? "Next related article"
                                        : "All blogs"
                                }
                            >
                                →
                            </Link>
                        </nav>
                        <h1>
                            {parts.map((part, i) =>
                                i % 2 ? (
                                    <mark key={i}>
                                        <span>{part.replaceAll("**", "")}</span>
                                    </mark>
                                ) : (
                                    part
                                ),
                            )}
                        </h1>
                        {post.subtitle && <p>{post.subtitle}</p>}
                        <div className="story-date">
                            {date && (
                                <time dateTime={date}>
                                    {new Date(date).toLocaleString(
                                        "en-US",
                                        {
                                            dateStyle: "medium",
                                            timeZone: "Asia/Kolkata", timeStyle:"short",
                                        },
                                    )}
                                </time>
                            )}
                            <span>Update</span>
                            {post.author?.name && (
                                <span>{post.author.name}</span>
                            )}
                        </div>
                    </header>
                    <div className="story-panel">
                        {image && (
                            <figure className="story-hero">
                                <MediaImage
                                    src={image.src}
                                    title={image.title}
                                    alt={image.alt}
                                />
                                {image.caption && (
                                    <figcaption>
                                        {image.caption}
                                    </figcaption>
                                )}
                            </figure>
                        )}
                        {mainText?.startsWith("TC1:")?<div className="story-copy"><Formatted value={mainText}/></div>:mainText && <ArticleBlocks blocks={[{type:'paragraph',text:mainText,sort_order:0}]}/>}
                        {!!post.elements?.length && <ArticleBlocks blocks={post.elements}/>}
                        {!mainText && !post.elements?.length && <p>{post.excerpt}</p>}
                        {post.seo?.link && /^https?:\/\//i.test(post.seo.link) && <a className="article-source" href={post.seo.link}>Related resource ↗</a>}
                        <Share post={post} />
                    </div>
                </article>
                {!!related.length && (
                    <section className="story-related">
                        <h2>Related Blogs</h2>
                        <BlogGrid blogs={related} />
                    </section>
                )}
            </div>
        </div>
    );
}
