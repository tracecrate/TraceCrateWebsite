import {WhyBest} from "./WhyBest";
import Tag from "@/components/ui/Tag";
import ServiceSections, { type PageSection } from "./ServiceSections";
import type { Service } from "@/lib/api";
import { ServiceHero } from "./ServiceHero";
import { ConsultCta } from "./ConsultCta";
import { themes } from "./ServiceList";
import MediaImage from "@/components/ui/MediaImage";

export default function ServiceContent({ service: s }: { service: Service }) {
    const layout = s.detail as Service["detail"] & { sections?: PageSection[] };
    if (Array.isArray(layout?.sections) && layout.sections.length)
        return <>
            <ServiceSections service={s} sections={layout.sections} />
            {!layout.sections.some(x=>x.enabled!==false && x.type==="benefits") && <WhyBest/>}
            {!layout.sections.some(x=>x.enabled!==false && x.type==="cta") && <ConsultCta/>}
        </>;
    const detail = s.detail,
        hero = detail?.hero,
        process = detail?.value_proposition,
        why = detail?.why_choose_us;
    return (
        <>
            <ServiceHero
                kicker={hero?.badge || s.title}
                before={hero?.headline_prefix?.trim() || ""}
                mark={hero?.highlighted_text?.trim() || s.title}
                text={hero?.subheadline || s.summary}
                image={s.media?.banner_image_url || (s.slug==="seo"?"seo-hero.webp":s.slug==="web-development"?"web-hero.webp":"hero.webp")} imageAlt={s.media?.banner_alt ?? s.title} imageTitle={s.media?.banner_title} mobileImage={!s.media?.banner_image_url&&s.slug==="seo"?"seo-hero-mobile.webp":undefined}
            />
            <div
                id="service-list"
                className="mx-auto max-w-6xl scroll-mt-28 px-6"
            >
                <div className="text-center pt-16 pb-8"><Tag>{s.slug==="seo"?"SEO Services":s.slug==="web-development"?"Design & Development":"Our Services"}</Tag></div>
                {s.description && !["seo","web-development"].includes(s.slug) && (
                    <p className="mx-auto max-w-3xl whitespace-pre-line py-10 text-center text-lg">
                        {s.description}
                    </p>
                )}
                {[...(s.sub_services || [])]
                    .sort((a, b) => a.sort_order - b.sort_order)
                    .map((sub, i) => (
                        <article
                            key={i}
                            className="my-8 grid items-center gap-8 rounded-2xl bg-white p-6 md:grid-cols-[42fr_58fr]"
                        >
                            <MediaImage
                                src={sub.image_url || (s.slug==="seo"?["/tc/services/on-page.webp","/tc/services/off-page.webp","/tc/services/technical.webp"][i] : s.slug==="web-development"?["/tc/services/responsive.webp","/tc/services/seo-friendly.webp","/tc/services/structured-data.webp"][i] : undefined)}
                                fallback="/tc/services/hero.webp"
                                className={
                                    "aspect-[1.5] w-full rounded-2xl object-cover " +
                                    ""
                                }
                                alt={sub.image_alt ?? sub.title} title={sub.image_title}
                            />
                            <div>
                                {sub.title?.trim() && <h2 className="text-3xl font-semibold">
                                    {sub.title}
                                </h2>}
                                <p className="my-5 whitespace-pre-line">
                                    {sub.description}
                                </p>
                                <ul className="list-disc space-y-3 pl-5 marker:text-teal-600">
                                    {sub.checklist?.map((x, j) => (
                                        <li key={j}>{x}</li>
                                    ))}
                                </ul>
                            </div>
                        </article>
                    ))}
                {process &&
                    (process.heading ||
                        process.eyebrow ||
                        process.subheading ||
                        process.steps?.some(
                            (t) => t.title || t.description,
                        )) && (
                        <section className="py-12 text-center">
                            <b className="text-teal-700">{process.eyebrow}</b>
                            <h2 className={process.heading?.trim() ? "my-4 text-3xl font-bold" : "sr-only"}>
                                {process.heading?.trim() || "Our process"}
                            </h2>
                            <p>{process.subheading}</p>
                            <ol className="mt-6 grid gap-5 text-left md:grid-cols-2">
                                {[...(process.steps || [])]
                                    .filter((t) => t.title || t.description)
                                    .sort(
                                        (a, b) => a.step_number - b.step_number,
                                    )
                                    .map((t, i) => (
                                        <li
                                            key={i}
                                            className="rounded-3xl bg-white p-7"
                                        >
                                            <span className="text-teal-700 text-3xl" aria-hidden="true">•</span>
                                            {t.title?.trim() && <h3 className="ml-3 inline text-xl font-bold">{t.title}</h3>}
                                            <p className="mt-2 text-neutral-600">{t.description}</p>
                                        </li>
                                    ))}
                            </ol>
                        </section>
                    )}
                {why &&
                    (why.eyebrow ||
                        why.heading_prefix ||
                        why.highlighted_text ||
                        why.cards?.some((c) => c.headline || c.sublabel)) && (
                        <section className="py-10 text-center">
                            <b>{why.eyebrow}</b>
                            <h2 className={why.heading_prefix?.trim() || why.highlighted_text?.trim() ? "my-6 text-3xl font-bold" : "sr-only"}>
                                {why.heading_prefix || (!why.highlighted_text?.trim() ? "Why choose us" : "")}{" "}
                                <span className="text-teal-700">
                                    {why.highlighted_text}
                                </span>
                            </h2>
                            <div className="flex flex-wrap gap-4">
                                {why.cards
                                    ?.filter((c) => c.headline || c.sublabel)
                                    .map((card, i) => (
                                        <div
                                            key={i}
                                            className={
                                                "flex-1 basis-48 rounded-3xl p-8 " +
                                                (themes[card.theme] ||
                                                    themes.dark)
                                            }
                                        >
                                            <b className="text-2xl">
                                                {card.headline}
                                            </b>
                                            <p>{card.sublabel}</p>
                                        </div>
                                    ))}
                            </div>
                        </section>
                    )}
            </div>
            {(!why || !why.cards?.length) && <WhyBest/>}
            <ConsultCta />
        </>
    );
}
