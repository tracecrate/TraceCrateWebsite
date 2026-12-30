
import TextSlot from "@/components/ui/TextSlot";

import MediaImage from "@/components/ui/MediaImage";
import Link from "next/link";

import type { Service } from "@/lib/api";
// The intro uses outline symbols independently of the dark timeline badges.
function outlineFor(title: string) {
    if (/search engine|\bseo\b/i.test(title)) return "seo";
    if (/product listing|listing optimi/i.test(title)) return "product";
    if (/logo|print design/i.test(title)) return "design";
    if (/website|web design|web development/i.test(title)) return "website";
    if (/marketing/i.test(title)) return "marketing";
    return "";
}

export function ServicesIntro({ items }: { items: Service[] }) {
    const categories = items.map((item) => ({
        title: item.title,
        href: "#service-" + item.slug,
        icon: outlineFor(item.title),
        src: item.media?.icon_svg_url,
        imageAlt: item.media?.icon_alt,
        imageTitle: item.media?.icon_title,
    }));
    return (
        <section
            className="
        relative overflow-hidden
        border-t border-black/[0.06]
        bg-[#f5f5f5]
        pb-10 pt-16
        md:pb-8 md:pt-24
        lg:pt-[110px]
      "
        >
            <div
                className="
          relative mx-auto
          max-w-[1440px]
          px-6 text-center
          md:px-16
          lg:px-24
        "
            >
                {/* Section Badge */}
                <div
                    className="
            inline-flex items-center
            justify-center gap-2
            rounded-full
            border border-black/15
            bg-white px-5 py-[5px]
            font-mono text-[12px]
            font-semibold
            tracking-[0.5px]
            shadow-[inset_0_0_5px_rgba(0,0,0,0.15)]
            md:text-[15px]
          "
                >
                    <span className="h-[9px] w-[9px] rotate-45 bg-black" />
                    Services
                </div>

                {/* Main Heading */}
                <h2
                    className="
            mx-auto mt-5
            max-w-[1240px]
            text-[27px]
            font-medium
            leading-[1.4]
            tracking-[-0.6px]
            text-black
            sm:text-[32px]
            md:text-[38px]
            lg:text-[clamp(36px,3.125vw,45px)]
            lg:leading-[1.45]
          "
                ><TextSlot slot="services.ServicesIntro.h2.1" fallback={"Fuel your"} />{" "}
                    <strong className="font-bold"><TextSlot slot="services.ServicesIntro.strong.3" fallback={"business growth"} /></strong><TextSlot slot="services.ServicesIntro.h2.2" fallback={" with the powerhouse of"} />{" "}
                    <span className="lg:block"><TextSlot slot="services.ServicesIntro.span.4" fallback={"online innovation"} /></span>
                </h2>

                {/* Description */}
                <p
                    className="
            mx-auto mt-6
            max-w-[1050px]
            text-[13px]
            font-normal
            leading-relaxed
            text-black/75
            md:mt-7
            md:text-[16px]
            lg:text-[20px]
          "
                ><TextSlot slot="services.ServicesIntro.p.5" fallback={"Growth is the only goal of every business, and our agency is what turns that into reality."} /></p>

                {/* Core Services Heading */}
                <p
                    className="
            mt-10
            text-[13px]
            font-semibold
            text-[#1AB3B2]
            md:mt-14
            md:text-[17px]
            lg:mt-[60px]
            lg:text-[20px]
          "
                ><TextSlot slot="services.ServicesIntro.p.6" fallback={"Let’s see our core-services:"} /></p>

                {/* Services Categories */}
                <div
                    className="
            mx-auto mt-6
            max-w-[1120px]
            border-t border-black/[0.06]
            pt-6
            md:mt-6 md:pt-[30px]
          "
                >
                    <nav
                        aria-label="Jump to a service"
                        className="mx-auto flex max-w-[1050px] flex-wrap justify-start gap-y-7 text-left"
                    >
                        {categories.map((service, index) => (
                            <Link
                                key={service.href}
                                href={service.href}
                                className={`group flex min-h-[125px] w-1/2 min-w-0 flex-col items-start px-4 text-neutral-700 transition-colors hover:text-[#159a9b] focus-visible:outline-teal-600 md:w-1/5 md:px-5
                  ${index % 2 ? "border-l border-black/15" : ""}
                  ${index % 5 ? "md:border-l md:border-black/15" : "md:border-l-0"}`}
                            >
                                <span className="mb-2 flex text-black size-12 shrink-0 items-center justify-start motion-safe:transition-transform motion-safe:group-hover:-translate-y-1">
                                    {!service.icon && service.src ? (
                                        <MediaImage
                                            width={48}
                                            height={48}
                                            className="size-12 object-contain"
                                            src={service.src}
                                            alt={service.imageAlt ?? ""}
                                            title={service.imageTitle}
                                        />
                                    ) : (
                                        <ServiceIcon type={service.icon || "website"} />
                                    )}
                                </span>
                                <span className="max-w-full capitalize text-sm font-semibold leading-[1.5] [overflow-wrap:anywhere] lg:text-lg">
                                    {service.title}
                                </span>
                                <span
                                    className={`text-xs font-medium transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 ${index === 0 ? "" : "md:opacity-0"}`}
                                ><TextSlot slot="services.ServicesIntro.span.7" fallback={"Jump to section ↓"} /></span>
                            </Link>
                        ))}
                    </nav>
                </div>

                {/* We Provide Button */}
                <div
                    className="
            mt-12 flex justify-center
            md:mt-20
            lg:mt-[136px]
          "
                >
                    <a
                        href="#service-list"
                        className="
              group inline-flex
              h-[48px]
              min-w-[190px]
              items-center justify-center
              gap-3
              rounded-full
              border border-black/35
              bg-transparent
              px-7
              font-mono
              text-[14px]
              font-semibold
              tracking-[0.5px]
              text-black
              transition-all
              duration-300
              hover:border-black
              hover:bg-black
              hover:text-white
              active:scale-[0.97]
              md:h-[58px]
              md:min-w-[230px]
              md:text-[18px]
              lg:h-[66px]
              lg:min-w-[255px]
              lg:text-[20px]
            "
                    >
                        We Provide
                        <svg
                            width="23"
                            height="23"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                            className="
                transition-transform
                duration-300
                group-hover:translate-y-1
              "
                        >
                            <path d="M12 4V20" />
                            <path d="M5 13L12 20L19 13" />
                        </svg>
                    </a>
                </div>
            </div>
        </section>
    );
}

/* =========================================
   CUSTOM SERVICE ICONS
========================================= */

function ServiceIcon({ type }: { type: string }) {
    return (
        <svg
            viewBox="0 0 48 48"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="h-full w-full"
        >
            {/* Search Engine Optimisation */}
            {type === "seo" && (
                <>
                    <circle cx="27" cy="19" r="15" />
                    <circle cx="27" cy="19" r="11.5" />

                    <path d="M16 30L5 41" />
                    <path d="M12 32L3 41L7 45L17 35Z" />

                    <text
                        x="27"
                        y="22"
                        fontSize="9"
                        fontWeight="600"
                        textAnchor="middle"
                        fill="currentColor"
                        stroke="none"
                    >
                        SEO
                    </text>

                    <path d="M21 11L24 9M33 27L35 24" />
                </>
            )}

            {/* Digital Marketing */}
            {type === "marketing" && (
                <>
                    <path d="M8 17L25 12L39 5V34L25 27L8 23Z" />

                    <ellipse cx="39" cy="19.5" rx="5" ry="14.5" />

                    <path d="M8 17H5V23H8" />
                    <path d="M13 25L18 39H24L20 27" />
                    <path d="M25 12V27" />
                    <path d="M29 12L33 10" />
                    <path d="M9 20L19 17" />
                </>
            )}

            {/* Website */}
            {type === "website" && (
                <>
                    <path d="M7 8L34 4L39 34L12 39Z" />
                    <path d="M4 13L7 42L33 39" />

                    <path d="M11 14L35 10" />
                    <path d="M14 20L20 19" />
                    <path d="M15 25L24 23" />
                    <path d="M16 30L22 29" />

                    <path d="M29 21L41 12L45 17L33 27L26 29Z" />

                    <path d="M38 15L42 20" />
                    <path d="M29 21L33 27" />

                    <circle cx="13" cy="10" r="0.7" />
                    <circle cx="17" cy="9" r="0.7" />
                </>
            )}

            {/* Product Listing Optimisation */}
            {type === "product" && (
                <>
                    <circle cx="24" cy="24" r="20" />
                    <circle cx="24" cy="24" r="16" />

                    <path d="M24 12L35 18L24 24L13 18Z" />

                    <path d="M13 18V30L24 36L35 30V18" />
                    <path d="M24 24V36" />
                    <path d="M19 15L30 21" />

                    <path d="M5 14L10 14L10 9" />
                    <path d="M38 34L38 39L43 39" />

                    <path d="M18 5L24 2L30 5" />
                    <path d="M18 43L24 46L30 43" />
                </>
            )}

            {/* Logo and Print Design */}
            {type === "design" && (
                <>
                    <path d="M8 6L40 38" />
                    <path d="M8 6L4 16L16 12Z" />

                    <path d="M17 15L28 17L37 28L28 37L17 28Z" />

                    <path d="M28 37L31 43L43 31L37 28" />
                    <path d="M17 15L27 25" />

                    <circle cx="27" cy="25" r="3" />

                    <path d="M6 30C3 17 17 4 30 7" />
                    <path d="M5 27L5 33L11 33" />
                    <path d="M27 3L33 9L27 12" />
                    <path d="M35 5L42 12" />
                </>
            )}
        </svg>
    );
}
