import Link from "next/link";
import type { Blog, BlogPage } from "@/lib/contentTypes";
import BlogGrid, { PostCard } from "./BlogGrid";
export default function BlogDirectory({
    page,
    highlights,
}: {
    page: BlogPage;
    highlights: Blog[];
}) {
    const { categories, active_category, blogs, pagination } = page;
    const href = (category: string, n = 1) =>
        "/blog?" +
        new URLSearchParams({ category, page: String(n) }) +
        "#posts";
    return (
        <section className="bg-[#f6f6f6] pb-20">
            {highlights.length > 0 && (
                <div
                    className={
                        "mx-auto grid max-w-6xl gap-6 px-6 py-10 " +
                        (highlights.length > 1
                            ? "md:grid-cols-[1.25fr_1fr]"
                            : "")
                    }
                >
                    {highlights.map((post, index) => (
                        <PostCard
                            key={post.uuid}
                            post={post}
                            index={index}
                            featured
                        />
                    ))}
                </div>
            )}
            <div
                id="posts"
                className="mt-10 scroll-mt-28 text-center md:scroll-mt-36"
            >
                <span className="inline-flex items-center gap-2 rounded-full border border-black/20 px-4 py-1 font-mono text-sm">
                    <span aria-hidden="true">◆</span> Blogs
                </span>
                <h2 className="mt-5 text-3xl font-semibold tracking-tight md:text-6xl">
                    More Blog Posts
                </h2>
            </div>
            {categories.length > 1 && (
                <nav
                    aria-label="Blog category"
                    className="mx-auto flex max-w-6xl flex-col justify-center gap-2 px-6 pt-8 text-center sm:flex-row sm:flex-wrap md:pt-12"
                >
                    {categories.map((c) => (
                        <Link
                            key={c.slug}
                            href={href(c.slug)}
                            aria-current={
                                c.slug === active_category ? "page" : undefined
                            }
                            className="rounded-full border border-black/15 px-6 py-2 text-base capitalize md:text-xl aria-[current=page]:bg-black aria-[current=page]:text-white"
                        >
                            {c.name}
                        </Link>
                    ))}
                </nav>
            )}
            {!blogs.length && (
                <p className="py-14 text-center">
                    {active_category === "all"
                        ? "No published articles yet."
                        : "No posts in this category."}
                </p>
            )}
            {blogs.length > 0 && <BlogGrid blogs={blogs} />}
            {pagination.total_pages > 1 && (
                <nav className="flex justify-center gap-6" aria-label="Pages">
                    {pagination.page > 1 && (
                        <Link href={href(active_category, pagination.page - 1)}>
                            ← Previous
                        </Link>
                    )}{" "}
                    {pagination.page} / {pagination.total_pages}{" "}
                    {pagination.page < pagination.total_pages && (
                        <Link href={href(active_category, pagination.page + 1)}>
                            Next →
                        </Link>
                    )}
                </nav>
            )}
        </section>
    );
}
