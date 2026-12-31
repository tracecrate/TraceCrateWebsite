
import TextSlot from "@/components/ui/TextSlot";

import MediaImage from "@/components/ui/MediaImage";
import DetailLink from "@/components/ui/DetailLink";
import {published} from "@/lib/sections";
import Reveal from "@/components/ui/Reveal";
import Tag from "@/components/ui/Tag";
import type { Service } from "@/lib/api";

export default function ServiceTimeline({ services }: { services: Service[] }) {
  if (!services.length) return null;
  return (
    <section
      id="services"
      className="
        relative w-full overflow-hidden
        bg-[#F4F4F4]
        pt-10 pb-6 md:pt-14 md:pb-8
      "
    >
      <div
        className="
          mx-auto w-full tc-frame
          px-5 md:px-10 xl:px-[117px]
        "
      >
        {/* =========================================
            SECTION HEADING
        ========================================= */}

        <div
          className="
            relative mx-auto w-full
            max-w-[1206px] text-center
          "
        >
          <Reveal>
            {/* Services Tag */}
            <Tag>Services</Tag>

            {/* Main Heading */}
            <h2
              className="
                mt-3 text-black
                leading-[1.12]
                tracking-[-0.025em]
              "
            >
              {/* First Line */}
              <span
                className="
                  block font-bold
                  text-[clamp(25px,5.3vw,76px)]
                  lg:whitespace-nowrap
                "
              >
                <span
                  className="
                    text-[0.84em]
                    font-medium
                  "
                >
                  The
                </span>{" "}<TextSlot slot="home.ServiceTimeline.span.1" fallback={"Services We Provide"} /></span>

              {/* Second Line */}
              <span
                className="
                  mt-1 flex flex-wrap
                  items-center justify-center
                  gap-x-2 gap-y-1
                  md:mt-0 md:gap-x-3
                "
              >
                <span
                  className="
                    whitespace-nowrap
                    text-[clamp(26px,4.5vw,64px)]
                    font-medium
                  "
                ><TextSlot slot="home.ServiceTimeline.span.2" fallback={"For Your"} /></span>

                {/* Growth Arrow */}
                <span
                  className="
                    inline-flex items-center
                    justify-center
                    rounded-l-[8px]
                    bg-gradient-to-r
                    from-[#219E9F] to-[#147B7C]
                    py-[5px] pl-3 pr-9
                    text-[clamp(30px,5.3vw,76px)]
                    font-bold leading-[1.2]
                    text-white

                    [clip-path:polygon(0_0,80%_0,100%_50%,80%_100%,0_100%)]

                    md:rounded-l-[10px]
                    md:py-[9px]
                    md:pl-5 md:pr-14

                    xl:py-[10px]
                    xl:pl-[30px]
                    xl:pr-[76px]
                  "
                ><TextSlot slot="home.ServiceTimeline.span.3" fallback={"Growth."} /></span>
              </span>
            </h2>

            {/* Section Description */}
            <p
              className="
                mx-auto mt-5
                max-w-[320px]
                text-[13px]
                font-medium leading-[1.3]
                text-[#454545]

                md:max-w-[680px]
                md:text-[18px]

                xl:max-w-[720px]
                xl:text-[22px]
              "
            ><TextSlot slot="home.ServiceTimeline.p.4" fallback={"TraceCrate is a dynamic digital marketing agency dedicated to propelling businesses in the digital realm."} /></p>

            {/* Decorative Black Dot */}
            <span
              aria-hidden="true" data-drift=""
              className="
                pointer-events-none
                absolute left-[13%] top-[43%]
                hidden h-[12px] w-[12px]
                rounded-full bg-black
                lg:block
              "
            />

            {/* Decorative Rounded Square */}
            <span
              aria-hidden="true" data-drift=""
              className="
                pointer-events-none
                absolute right-[9%] top-0
                hidden h-[27px] w-[27px]
                rounded-[7px]
                border-[4px] border-black
                lg:block
              "
            />

            {/* Decorative Diagonal Line */}
            <span
              aria-hidden="true" data-drift=""
              className="
                pointer-events-none
                absolute bottom-[20%] left-[16%]
                hidden h-[42px] w-[4px]
                -rotate-[30deg]
                rounded-full bg-black
                lg:block
              "
            />

            {/* Decorative Circle */}
            <span
              aria-hidden="true" data-drift=""
              className="
                pointer-events-none
                absolute bottom-[18%] right-[10%]
                hidden h-[28px] w-[28px]
                rounded-full
                border-[4px] border-black
                lg:block
              "
            />

            {/* Services Scroll Button */}
            <a
              href="#services-timeline"
              className="
                relative z-10
                mt-7 inline-flex h-[44px]
                items-center justify-center
                gap-3 rounded-full
                border border-black/40
                bg-transparent px-6
                font-mono text-[14px]
                font-semibold text-black

                transition-colors duration-300
                hover:bg-black hover:text-white

                md:mt-10 md:h-[58px]
                md:px-8 md:text-[19px]

                xl:mt-[48px]
                xl:h-[68px]
                xl:w-[224px]
                xl:text-[24px]
              "
            >
              Services
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="
                  animate-bounce
                  motion-reduce:animate-none
                "
              >
                <path
                  d="M12 4V20M5 13L12 20L19 13"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </Reveal>
        </div>

        {/* =========================================
            SERVICES TIMELINE
        ========================================= */}

        <div
          id="services-timeline"
          className="
            relative mx-auto mt-12
            w-full max-w-[340px]
            scroll-mt-28
            pb-12 pt-12

            md:mt-[78px]
            md:max-w-[980px]
            md:pb-[60px]
            md:pt-[60px]
          "
        >
          {/* Central Vertical Line */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute bottom-0 left-1/2 top-0
              w-[1.5px]
              -translate-x-1/2 bg-black
              md:w-[2px]
            "
          />

          {/* Timeline Starting Diamond */}
          <span
            aria-hidden="true"
            className="
              absolute left-1/2 top-0
              h-[9px] w-[9px]
              -translate-x-1/2
              -translate-y-1/2
              rotate-45 bg-black
              md:h-[12px] md:w-[12px]
            "
          />

          {/* =========================================
              SERVICE LIST
          ========================================= */}

          <ol className="relative">
            {services.map(
              ({ title, summary: text, media, slug }, i) => {
                // Alternate visible cards even when sort numbers repeat or have gaps.
                const right = i % 2 === 1;
                const first = i === 0;

                const href = "/services/" + slug;

                return (
                  <li
                    key={slug}
                    className="
                    group/row relative
                    flex flex-col items-center
                    gap-6 pb-16
                    last:pb-0

                    md:grid
                    md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]
                    md:gap-[70px]
                    md:pb-3

                    xl:gap-[84px]
                  "
                  >
                    {/* =====================================
                      DESKTOP TIMELINE DIAMOND
                  ===================================== */}

                    <span
                      aria-hidden="true"
                      className="
                      absolute left-1/2 top-1/2
                      z-20 hidden
                      h-[25px] w-[25px]
                      -translate-x-1/2
                      -translate-y-1/2
                      rotate-45 bg-black

                      items-center justify-center
                      md:flex

                      xl:h-[26px]
                      xl:w-[26px]
                    "
                    >
                      {/* Teal Inner Diamond */}
                      <span
                        className={`
                        h-[45%] w-[45%]
                        bg-[#1BB9B8]
                        transition-opacity duration-300
                        ${
                          first
                            ? "opacity-100"
                            : `
                              opacity-0
                              group-hover/row:opacity-100
                              group-focus-within/row:opacity-100
                            `
                        }
                      `}
                      />
                    </span>

                    {/* =====================================
                      SERVICE CARD
                  ===================================== */}

                    <Reveal
                      from={right ? "translate-x-10" : "-translate-x-10"}
                      className={`
                      relative z-10 w-full
                      ${right ? "md:order-2" : "md:order-1"}
                    `}
                    >
                      <article
                        className={`
                        relative flex w-full
                        flex-col justify-center
                        overflow-hidden

                        rounded-[14px]
                        border border-black/35
                        bg-white px-5 py-6

                        transition-shadow
                        duration-300 ease-out

                        md:min-h-[220px]
                        md:rounded-[20px]
                        md:p-6

                        xl:min-h-[252px]
                        xl:px-[26px]
                        xl:py-[26px]

                        ${
                          first
                            ? `
                              shadow-[0_4px_0_#1BB9B8]
                              md:shadow-[6px_0_0_#1BB9B8]
                            `
                            : right
                              ? `
                                group-hover/row:shadow-[0_4px_0_#1BB9B8]
                                group-focus-within/row:shadow-[0_4px_0_#1BB9B8]

                                md:group-hover/row:shadow-[-6px_0_0_#1BB9B8]
                                md:group-focus-within/row:shadow-[-6px_0_0_#1BB9B8]
                              `
                              : `
                                group-hover/row:shadow-[0_4px_0_#1BB9B8]
                                group-focus-within/row:shadow-[0_4px_0_#1BB9B8]

                                md:group-hover/row:shadow-[6px_0_0_#1BB9B8]
                                md:group-focus-within/row:shadow-[6px_0_0_#1BB9B8]
                              `
                        }
                      `}
                      >
                        {/* Service Icon */}
                        <div
                          className="
                          flex shrink-0
                          h-[64px] w-[64px]
                          items-center justify-center
                          overflow-hidden
                          rounded-[12px]
                          bg-black

                          shadow-[0_4px_8px_rgba(0,0,0,0.25),inset_0_0_5px_rgba(255,255,255,0.25)]

                          md:h-[60px]
                          md:w-[60px]
                          md:rounded-[16px]

                          xl:h-[72px]
                          xl:w-[72px]
                          xl:rounded-[20px]
                        "
                        >
                          <MediaImage
                            style={media?.icon_svg_url ? {filter:"brightness(0) invert(1)"} : undefined}
                            src={media?.icon_svg_url || `/tc/s${i % 6}.webp`}
                            alt={media?.icon_alt || ""} title={media?.icon_title}
                            loading="lazy"
                            className="
                            h-[76%] w-[76%]
                            object-contain
                          "
                          />
                        </div>

                        {/* Service Title */}
                        <h3
                          className="
                          mt-4
                          text-[15px]
                          font-bold leading-[1.25]
                          text-black

                          md:mt-3
                          md:text-[18px]

                          xl:mt-4
                          xl:text-[20px]
                        "
                        >
                          {media?.short_title || title}
                        </h3>

                        {/* Service Description */}
                        <p
                          className="
                          mt-4
                          text-[15px]
                          font-medium leading-[1.4]
                          text-[#454545]

                          md:mt-3
                          md:text-[15px]

                          xl:mt-3
                          xl:text-[16px]
                          xl:leading-[1.3]
                        "
                        >
                          {text}
                        </p>
                      </article>
                    </Reveal>

                    {/* =====================================
                      KNOW MORE BUTTON
                  ===================================== */}

                    <div
                      className={`
                      relative z-10
                      flex w-full
                      items-center justify-center
                      ${right ? "md:order-1" : "md:order-2"}
                    `}
                    >
                      <Reveal from="translate-y-4">
                        <DetailLink title={title} available={published(services[i]).length>0}
                          href={href}
                          aria-label={`Know more about ${title}`}
                          className={`
                          group/button inline-flex
                          min-h-[44px]
                          min-w-[155px]
                          items-center justify-center
                          gap-4 rounded-[12px]

                          border border-black/30
                          px-5 py-3
                          font-mono
                          text-[14px]
                          font-semibold leading-none

                          transition-all duration-300
                          active:scale-95

                          md:min-h-[44px]
                          md:min-w-[146px]
                          md:text-[15px]

                          xl:min-h-[48px]
                          xl:min-w-[158px]
                          xl:rounded-[18px]
                          xl:px-4
                          xl:text-[16px]

                          ${
                            first
                              ? `
                                border-black
                                bg-black text-white

                                shadow-[0_5px_10px_rgba(0,0,0,0.3),inset_0_0_6px_rgba(255,255,255,0.2)]
                              `
                              : `
                                bg-[#F4F4F4]
                                text-black

                                group-hover/row:border-black
                                group-hover/row:bg-black
                                group-hover/row:text-white

                                focus-visible:bg-black
                                focus-visible:text-white

                                group-hover/row:shadow-[0_5px_10px_rgba(0,0,0,0.2)]
                              `
                          }
                        `}
                        >
                          {/* Desktop Left Arrow */}
                          {right && (
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              aria-hidden="true"
                              className="
                              hidden h-5 w-5
                              transition-transform
                              duration-300

                              group-hover/button:-translate-x-1

                              md:block
                              xl:h-6 xl:w-6
                            "
                            >
                              <path
                                d="M20 12H4M11 5L4 12L11 19"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          )}

                          <span className="whitespace-nowrap"><TextSlot slot="home.ServiceTimeline.span.5" fallback={"Know more"} /></span>

                          {/* Desktop and Mobile Right Arrow */}
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            aria-hidden="true"
                            className={`
                            h-5 w-5
                            transition-transform
                            duration-300

                            group-hover/button:translate-x-1

                            xl:h-6 xl:w-6

                            ${right ? "md:hidden" : ""}
                          `}
                          >
                            <path
                              d="M4 12H20M13 5L20 12L13 19"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </DetailLink>
                      </Reveal>
                    </div>

                    {/* =====================================
                      MOBILE TIMELINE DIAMOND
                  ===================================== */}

                    {i < services.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="
                        absolute bottom-6 left-1/2
                        z-20
                        h-[12px] w-[12px]
                        -translate-x-1/2
                        rotate-45 bg-black
                        md:hidden
                      "
                      />
                    )}
                  </li>
                );
              },
            )}
          </ol>

          {/* Timeline Ending Diamond */}
          <span
            aria-hidden="true"
            className="
              absolute bottom-0 left-1/2
              h-[9px] w-[9px]
              -translate-x-1/2
              translate-y-1/2
              rotate-45 bg-black

              md:h-[12px]
              md:w-[12px]
            "
          />
        </div>
      </div>
    </section>
  );
}
