import ContactTrigger from "@/components/ui/ContactTrigger";

import MediaImage from "@/components/ui/MediaImage";
import type { Service } from "@/lib/api";
import "./service-sections.css";
type Item = {
    title?: string;
    description?: string;
    image_url?: string; image_alt?: string; image_title?: string;
    theme?: string;
    checklist?: string[];
};
export type PageSection = {
    type: "hero" | "statistics" | "points" | "process" | "benefits" | "cta";
    position: number;
    enabled?: boolean;
    layout?: "left" | "right" | "center";
    source?: "custom" | "company" | "sub_services";
    badge?: string;
    title?: string;
    highlight?: string;
    description?: string;
    image_url?: string; image_alt?: string; image_title?: string;
    button?: string;
    link?: string;
    items?: Item[];
};
const company: Item[] = [
    { title: "15+", description: "Years of Experience" },
    { title: "90%", description: "Client Satisfaction" },
    { title: "70+", description: "Happy clients" },
    { title: "100+", description: "Project we Work" },
];
function Copy({
    s,
    service,
    primary,
}: {
    s: PageSection;
    service: Service;
    primary: boolean;
}) {
    const hero = s.type === "hero",
        Heading = primary ? "h1" : "h2";
    const title = s.title?.trim() || (!s.highlight?.trim() && hero ? service.title : "");
    const highlight = s.highlight?.trim();
    const text = s.description;
    return (
        <div className="sc-copy">
            {s.badge && <span className="sc-label">{s.badge}</span>}
            {(title || highlight) && (
                <Heading>
                    {title} {highlight && <em>{highlight}</em>}
                </Heading>
            )}
            {text && <p>{text}</p>}
            {s.button &&
                (s.type === "cta" || hero) &&
                (s.link && /^(?:https?:\/\/|\/(?![\/\\]))/i.test(s.link) ? (
                    <a className="sc-action" href={s.link}>
                        {s.button} ↗
                    </a>
                ) : (
                    <ContactTrigger className="sc-action">
                        {s.button} ↗
                    </ContactTrigger>
                ))}
        </div>
    );
}
function Section({
    s,
    service,
    primary,
}: {
    s: PageSection;
    service: Service;
    primary: boolean;
}) {
    const items: Item[] =
        s.type === "statistics" && s.source === "company"
            ? company
            : s.type === "points" && s.source === "sub_services"
              ? [...(service.sub_services || [])].sort(
                    (a, b) => a.sort_order - b.sort_order,
                )
              : s.items || [];
    // Statistics are data, not subheadings. A card without a section heading
    // is an H2 itself; never jump directly from H1 to H3.
    const ItemHeading = s.type === "statistics" ? "p" : (s.title?.trim() || s.highlight?.trim()) ? "h3" : "h2";
    const copy = <Copy s={s} service={service} primary={primary} />;
    if (s.type === "hero" || s.type === "cta") {
        const src = s.image_url || (s.type==="hero" ? service.media?.banner_image_url : undefined);
        return (
            <section
                className={
                    "sc-" +
                    s.type +
                    " sc-" +
                    (src ? s.layout || "right" : "center")
                }
            >
                {s.type === "hero" && <span className="hero-ornaments" aria-hidden="true"><i>▷</i><i/><i/><i/></span>}
                {copy}
                {src && <MediaImage src={src} alt={s.image_alt ?? s.title ?? service.title} title={s.image_title} />}
            </section>
        );
    }
    if (!items.length && !s.title && !s.description && !s.highlight)
        return null;
    return (
        <section className={"sc-" + s.type}>
            {copy}
            <div className="sc-items">
                {items.map((item, i) => (
                    <div
                        key={i}
                        className={"sc-item sc-tone-" + (item.theme || "teal")}
                    >
                        {item.image_url && (
                            <MediaImage src={item.image_url} alt={item.image_alt ?? item.title ?? ""} title={item.image_title} />
                        )}
                        <div>
                            {s.type === "process" && (
                                <b aria-hidden="true">•</b>
                            )}
                            {item.title?.trim() && <ItemHeading className="sc-item-title">{item.title}</ItemHeading>}
                            {item.description && <p>{item.description}</p>}
                            {!!item.checklist?.length && (
                                <ul>
                                    {item.checklist.map((line, n) => (
                                        <li key={n}>{line}</li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
export default function ServiceSections({
    service,
    sections,
}: {
    service: Service;
    sections: PageSection[];
}) {
    const visible = sections
        .filter((s) => s.enabled !== false)
        .sort((a, b) => a.position - b.position);
    const first = visible[0]?.type === "hero" ? 0 : -1;
    return (
        <div className="sc-page">
            {first < 0 && (
                <h1 className="sc-page-title mx-auto w-[84%] text-center text-4xl font-bold md:text-5xl">
                    {service.title}
                </h1>
            )}
            {visible.map((s, i) => (
                <Section
                    key={i}
                    s={s}
                    service={service}
                    primary={first === i}
                />
            ))}
        </div>
    );
}
