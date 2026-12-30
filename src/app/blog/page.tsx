import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, managedPageMeta } from "@/lib/seo";
import BlogDirectory from "@/components/sections/blog/BlogDirectory";

import { getBlogPage } from "@/lib/api";
import BlogHero from "@/components/sections/blog/BlogHero";
export async function generateMetadata({searchParams}:{searchParams:Promise<{category?:string;page?:string}>}) {
 const m=await managedPageMeta("/blog"); const query=await searchParams;
 if(query.category && query.category!=="all") return {...m,robots:{index:false,follow:true}};
 const n=Math.max(1,parseInt(query.page||"1")||1);
 if(n>1) { const title=`${m.title} – Page ${n}`; const path=`/blog?page=${n}`; return {...m,title,alternates:{canonical:path},openGraph:{...m.openGraph,title,url:path},twitter:{...m.twitter,title}}; }
 return m;
}
export default async function Page({
    searchParams,
}: {
    searchParams: Promise<{ category?: string; page?: string }>;
}) {
    const query = await searchParams;
    const category = query.category || "all";
    const number = Math.max(1, parseInt(query.page || "1") || 1);
    const listing = getBlogPage(category, number);
    const [page, overview] = await Promise.all([
        listing,
        category === "all" && number === 1 ? listing : getBlogPage("all", 1),
    ]);
    const highlights = (overview?.blogs || [])
        .filter(
            (post) =>
                (post as typeof post & { is_featured?: boolean }).is_featured,
        )
        .slice(0, 3);
    return (
        <>
            <JsonLd data={breadcrumbSchema(["Blog", "/blog"])} />
            <BlogHero />
            {page ? (
                <BlogDirectory page={page} highlights={highlights} />
            ) : (
                <p className="py-16 text-center">
                    Articles are temporarily unavailable.
                </p>
            )}
        </>
    );
}
