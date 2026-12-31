
import TextSlot from "@/components/ui/TextSlot";
import DetailLink from "@/components/ui/DetailLink";
import {published} from "@/lib/sections";
import type { Service } from "@/lib/api";
import MediaImage from "@/components/ui/MediaImage";
export const themes = {
    green: "bg-[#20c361] text-white",
    dark: "bg-[#424242] text-white",
    teal: "bg-teal-700 text-white",
    light: "bg-neutral-100 text-black",
};
function Highlights({ service }: { service: Service }) {
    const stats=service.highlight_stats ?? [];
    const legacy=stats[0]?.metric && /^lead generation$/i.test(stats[0]?.label?.trim()||"") && !stats[1]?.metric;
    const cards=legacy ? [{...stats[0],label:"High Conversion"},{metric:stats[0].label,label:stats[1]?.label || "High Conversion",theme:"dark" as const,icon_type:"bar-levels"}] : stats;
    return (
        <div className="grid grid-cols-2 gap-4">
            {cards
                ?.filter((stat) => stat.metric || stat.label)
                .map((stat, i) => (
                    <div
                        key={i}
                        className={
                            "flex min-w-0 flex-col rounded-2xl px-4 py-5 [overflow-wrap:anywhere] sm:aspect-[.88] sm:p-5 " +
                            (themes[stat.theme] || themes.dark)
                        }
                    >
                        <b className={stat.icon_type==="bar-levels"?"text-base md:text-xl":"text-2xl md:text-3xl"}>{stat.metric}</b>
                        <p className="text-sm">{stat.label}</p>
                        <svg
                            aria-label={stat.icon_type}
                            className={stat.icon_type==="bar-levels"?"mt-auto h-20 w-full pt-4 opacity-30":"ml-auto mt-auto size-16 pt-4"}
                            viewBox={stat.icon_type==="bar-levels"?"0 10 40 30":"0 0 40 40"} preserveAspectRatio="none"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                        >
{stat.icon_type === "bar-levels" ? [1,3,5,3,1].map((height,x)=><g key={x}>{Array.from({length:height},(_,y)=><rect key={y} x={x*8} y={36-y*5} width="7" height="3.5" rx="1.5" stroke="none" fill="currentColor"/>)}</g>) : <path d="M3 24L14 13L23 19L37 4M24 4H37V17M6 38V31M16 38V23M26 38V27M36 38V20"/>}
                        </svg>
                    </div>
                ))}
        </div>
    );
}
export function ServiceList({ items }: { items: Service[] }) {
    return (
        <section id="service-list" className="scroll-mt-24 bg-white">
            <div className="mx-auto tc-frame divide-y divide-black/10">
                {!items.length && (
                    <p className="py-10 text-center"><TextSlot slot="services.ServiceList.p.1" fallback={"No active services yet."} /></p>
                )}
                {items.map((s, i) => (
                    <article
                        key={s.uuid} id={"service-"+s.slug}
                        className="grid scroll-mt-28 items-center gap-10 py-12 md:grid-cols-2 lg:gap-[12%] lg:py-14 lg:first:pt-12"
                    >
                        <div className={i % 2 ? "md:order-last" : ""}>
                            <span className="font-mono text-4xl font-semibold text-[#1aafaf]">
                                {String(i + 1).padStart(2, "0")}
                            </span>
                            <h2 className="my-5 max-w-[16ch] text-[clamp(26px,2.5vw,36px)] leading-[1.45] font-semibold">
                                {s.title}
                            </h2>
                            <p className="whitespace-pre-line leading-relaxed text-neutral-700">
                                {s.summary || s.description}
                            </p>
                            {!!s.sub_services?.length && (
                                <ul className="mt-5 divide-y divide-black/10">
                                    {[...s.sub_services]
                                        .sort(
                                            (a, b) =>
                                                a.sort_order - b.sort_order,
                                        )
                                        .map((item, j) => (
                                            <li className="flex items-center py-1.5 text-lg text-neutral-700" key={j}>
                                                <span className="mx-3 text-2xl leading-none text-[#1aafaf]">
                                                    •
                                                </span>
                                                {item.title}
                                            </li>
                                        ))}
                                </ul>
                            )}
                            <DetailLink title={s.title} available={published(s).length>0}
                                className="mt-6 inline-flex items-center gap-2"
                                href={"/services/" + s.slug}
                            >
                                <span className="rounded-full bg-black px-5 py-3 text-white shadow-[inset_0_0_9px_#ffffff66]"><TextSlot slot="services.ServiceList.span.2" fallback={"View Details"} /></span><span aria-hidden className="grid size-12 place-items-center rounded-full bg-[#1aafaf] text-3xl text-white">↗</span>
                            </DetailLink>
                        </div>
                        <div className="grid gap-5 lg:max-w-[496px] w-full justify-self-center">
                            <MediaImage
                                src={s.media?.banner_image_url}
                                fallback="/tc/services/hero.webp"
                                alt={s.media?.banner_alt ?? s.title} title={s.media?.banner_title}
                                className="aspect-[2] w-full rounded-3xl object-cover"
                            />
                            <Highlights service={s} />
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
