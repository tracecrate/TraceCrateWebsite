import Link from "next/link";
import type { Blog } from "@/lib/api";
import { articlePath, categoryOf } from "@/content/articles";
import MediaImage from "@/components/ui/MediaImage";
import { blogImage } from "@/lib/blogImage";

export function PostCard({
    post,
    index,
    featured = false,
}: {
    post: Blog;
    index: number;
    featured?: boolean;
}) {
    const lead = featured && index === 0;
    const CardHeading = featured ? "h2" : "h3";
    const image = blogImage(post, featured ? "cover" : "thumbnail");
    const src = image?.src;
    const date = post.published_at || post.created_at;
    const badge = (
        <span className={(lead ? "relative z-20 " : "") + "pointer-events-none inline-flex w-fit items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-semibold text-black"}>
            <span className="text-teal-700">#</span>
            {categoryOf(post)}
        </span>
    );
    const action = (
        <span className="mt-auto inline-flex items-center gap-1 text-xs font-semibold">
            <span className="rounded-full bg-black px-4 py-2 text-white">
                {post.cta_label || "Read Blog"}
            </span>
            <span className="grid size-8 place-items-center rounded-full bg-teal-500 text-lg text-black transition-transform group-hover:rotate-45">
                ↗
            </span>
        </span>
    );
    if (lead)
        return (
            <Link
                href={articlePath(post)}
                className="group relative isolate flex min-h-72 flex-col items-start justify-between gap-16 overflow-hidden rounded-3xl bg-linear-to-br from-teal-800 to-neutral-950 p-6 text-white md:row-span-2 md:min-h-96 md:p-9"
            >
                {image && (
                    <MediaImage
                        src={image.src}
                        title={image.title}
                        alt={image.alt}
                        className="absolute inset-0 z-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                )}
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 bg-linear-to-t from-black/95 via-black/30 to-transparent" />
                {badge}
                <h2 className="pointer-events-none relative z-20 max-w-2xl text-2xl font-bold text-balance [overflow-wrap:anywhere] md:text-3xl">
                    {post.title}
                </h2>
                <span className="relative z-20">{action}</span>
            </Link>
        );
    return (
        <Link
            href={articlePath(post)}
            className={
                "group flex min-w-0 gap-4 rounded-2xl border border-black/15 p-2 transition-shadow hover:shadow-md " +
                (featured ? "flex-col md:flex-row" : "flex-col")
            }
        >
            {image && (
                <div
                    className={
                        "relative isolate overflow-hidden rounded-2xl " +
                        (featured
                            ? "aspect-video md:aspect-square md:w-[36%]"
                            : "aspect-[1.55]")
                    }
                >
                    <MediaImage
                        src={image.src}
                        title={image.title}
                        alt={image.alt}
                        className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute top-3 left-3">{badge}</div>
                </div>
            )}
            <div className="flex min-w-0 flex-1 flex-col items-start gap-3 px-1 pb-2">
                {!src && badge}
                <CardHeading className="text-[17px] leading-tight font-bold [overflow-wrap:anywhere]">
                    {post.title}
                </CardHeading>
                {featured && date && (
                    <time className="text-xs text-neutral-600">
                        {new Date(date).toLocaleDateString("en-US", {
                            dateStyle: "medium",
                            timeZone: "UTC",
                        })}
                    </time>
                )}
                {!featured && post.excerpt && (
                    <p className="line-clamp-3 text-sm leading-relaxed text-neutral-700">
                        {post.excerpt}
                    </p>
                )}
                {action}
            </div>
        </Link>
    );
}
export default function BlogGrid({ blogs }: { blogs: Blog[] }) {
    return (
        <div className="mx-auto grid max-w-6xl gap-5 px-6 py-10 md:pt-16 sm:grid-cols-2 lg:grid-cols-3">
            {blogs.map((post, index) => (
                <PostCard key={post.uuid} post={post} index={index} />
            ))}
        </div>
    );
}
