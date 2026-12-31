import ContactTrigger from "@/components/ui/ContactTrigger";

import TextSlot from "@/components/ui/TextSlot";

import MediaImage from "@/components/ui/MediaImage";

import Reveal from "@/components/ui/Reveal";
import Stats from "@/components/sections/shared/Stats";

const metrics = [
    { number: "15+", label: "Years of Experience" },
    { number: "90%", label: "Client Satisfaction" },
    { number: "70+", label: "Happy clients" },
    { number: "100+", label: "Project we Work" },
];
const base = "/tc/services/";

const wrap =
    "mx-auto tc-frame px-[8.25%] md:pl-[min(10.4167vw,150px)] md:pr-[min(7.6389vw,110px)]";

type PageHeroProps = {
    image?: string; mobileImage?:string; imageAlt?:string; imageTitle?:string;

    kicker: string;
    before: string;
    mark: string;
    after?: string;
    text: string;
};

export function ServiceHero({
    image = "fig-office.webp", mobileImage, imageAlt="Sunlit office with a desk and plants", imageTitle,

    kicker,
    before,
    mark,
    after = "",
    text,
}: PageHeroProps) {

    return (
        <section className="overflow-hidden bg-[#f5f5f5] text-black pt-[clamp(92px,25.5vw,120px)] md:pt-[clamp(140px,14.3vw,206px)]">
            <div className={wrap}>
                {/* Hero Main Section */}
                <div className="relative grid items-center gap-y-[clamp(28px,9vw,42px)] md:grid-cols-[732fr_410fr] md:gap-x-[3.22034%]">
                    {/* Decorative Square */}
                    <span
                        aria-hidden="true"
                        className="hero-drift absolute bottom-[104.5%] right-[7.6%] hidden size-[clamp(18px,1.94vw,28px)] rounded-[6px] border-[3px] border-black md:block"
                    />

                    {/* Left Content */}
                    <Reveal>
                        <div className="relative min-w-0">
                            {/* Kicker */}
                            <span className="flex w-fit items-center rounded-full bg-black px-2.5 py-2 text-[12px] font-medium uppercase leading-none text-white shadow-md md:text-[clamp(11px,0.9722vw,14px)]">
                                {kicker}
                            </span>

                            {/* Main Heading */}
                            <h1 className="mt-3 text-[clamp(19px,6vw,32px)] font-semibold leading-[1.35] tracking-normal md:mt-[min(0.83vw,12px)] md:text-[clamp(20px,2.2222vw,32px)] md:leading-[1.5]">
                                <span className="block md:inline">
                                    {before}
                                </span>{" "}
                                {/* Gradient Highlighted Text */}
                                <span className="relative break-words rounded-[0.4em] bg-[#1ab3b2]/10 px-[0.12em] text-[1.08em] md:text-[1.25em] leading-none">
                                    <span
                                        className="
                      bg-gradient-to-r
                      from-[#1AB3B2]
                      to-[#0D5D5D]
                      bg-clip-text
                      font-bold uppercase
                      text-transparent
                      drop-shadow-[0_2px_3px_rgba(26,179,178,0.15)]
                    "
                                    >
                                        {mark}
                                    </span>
                                </span>{" "}
                                {after ===
                                "the market Connect your brand with the people you love." ? (
                                    <>
                                        the market{" "}
                                        <span className="block md:inline"><TextSlot slot="services.ServiceHero.span.1" fallback={"Connect your brand with"} /></span>{" "}
                                        the people you love.
                                    </>
                                ) : (
                                    after
                                )}
                            </h1>

                            {/* Description */}
                            <p className="mt-3 md:mt-1 max-w-[590px] text-[clamp(14px,3.75vw,18px)] font-normal leading-[1.5] text-[#333] md:max-w-[81%] md:text-[clamp(13px,1.25vw,18px)]">
                                {text}{" "}
                                <a
                                    href="#service-list"
                                    className="
                    flex w-fit mt-2 md:mt-0 md:inline-flex items-center
                    gap-1 whitespace-nowrap
                    text-[11px]
                    font-semibold text-black
                    transition-colors
                    hover:text-[#159a9b]
                    lg:text-[12px]
                  "
                                >
                                    Read more
                                    <svg
                                        width="11"
                                        height="11"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true"
                                    >
                                        <path d="M5 12H19" />
                                        <path d="M13 6L19 12L13 18" />
                                    </svg>
                                </a>
                            </p>

                            {/* Contact Us Button */}
                            <div className="mt-3 md:mt-[min(1.8vw,26px)]">
                                <ContactTrigger
                                    className="
                    group inline-flex max-md:min-w-[min(52vw,225px)] max-md:h-[clamp(48px,14vw,60px)] max-md:text-[clamp(16px,5vw,21px)] max-md:gap-3 max-md:px-5
                    h-[44px]
                    min-w-[185px]
                    cursor-pointer
                    items-center justify-between
                    gap-7
                    rounded-full
                    border border-black/15
                    bg-white px-6
                    text-[13px]
                    font-semibold text-black
                    shadow-[0_3px_6px_rgba(0,0,0,0.12)]
                    transition-all duration-300
                    hover:bg-black
                    hover:text-white
                    active:scale-[0.97]
                    lg:h-[50px]
                    lg:min-w-[210px]
                    lg:text-[16px]
                  "
                                >
                                    Contact Us
                                    <svg
                                        width="23"
                                        height="23"
                                        viewBox="0 0 24 24"
                                        fill="currentColor"
                                        aria-hidden="true"
                                        className="
                      max-md:size-8 transition-transform
                      duration-300
                      group-hover:-translate-y-0.5
                      group-hover:translate-x-0.5
                    "
                                    >
                                        <path d="M22 2L2 9.5L10 13L13.5 21L22 2Z" />

                                        <path
                                            d="M10 13L22 2"
                                            stroke="white"
                                            strokeWidth="0.8"
                                            className="group-hover:stroke-black"
                                        />
                                    </svg>
                                </ContactTrigger>
                            </div>

                            {/* Happy Clients Card */}
                            <div
                                className="
                  mt-5 md:mt-7 inline-flex max-md:min-h-[64px] max-md:gap-2 max-md:py-2 max-md:px-2
                  items-center gap-3
                  rounded-[16px]
                  border border-black/15
                  px-4 py-3
                  lg:gap-3 lg:px-5
                  lg:py-4
                "
                            >
                                {/* Client Circles */}
                                <div
                                    aria-hidden="true"
                                    className="flex items-center -space-x-3 lg:-space-x-4"
                                >
                                    {[0, 1, 2].map((i) => (
                                        <span
                                            key={i}
                                            className="
                        h-[40px] w-[40px] max-md:size-[clamp(34px,10.7vw,46px)]
                        rounded-full
                        border-[2px]
                        border-[#f5f5f5]
                        bg-black
                        lg:h-[54px]
                        lg:w-[54px]
                      "
                                        />
                                    ))}
                                </div>

                                {/* Client Rating */}
                                <div className="min-w-0">
                                    <p
                                        className="
                      whitespace-nowrap
                      text-[11px] max-md:text-[clamp(12px,3.6vw,16px)]
                      font-semibold
                      leading-tight
                      lg:text-[16px]
                    "
                                    ><TextSlot slot="services.ServiceHero.p.2" fallback={"70+ Happy Clients"} /></p>

                                    <div
                                        className="
                      mt-1 flex items-center
                      gap-[2px]
                    "
                                    >
                                        <div
                                            className="flex items-center"
                                            aria-label="4.5 out of 5 stars"
                                        >
                                            {[0, 1, 2, 3, 4].map((i) => (
                                                <StarIcon
                                                    key={i}
                                                    half={i === 4}
                                                />
                                            ))}
                                        </div>

                                        <span
                                            className="
                        ml-1 text-[10px] max-md:text-[13px]
                        font-semibold
                        lg:text-[13px]
                      "
                                        >
                                            4.5/5
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Decorative Diagonal Line */}
                            <span
                                aria-hidden="true"
                                className="hero-drift absolute -bottom-10 -left-4 hidden h-[42px] w-[4px] -rotate-[32deg] rounded-full bg-black lg:block"
                            />
                        </div>
                    </Reveal>

                    {/* Right Side Hero Image */}
                    <Reveal className="order-first min-w-0 md:order-none">
                        <div className="relative">
                            <div className="relative mx-auto aspect-[167/102] w-full overflow-hidden rounded-[18px] bg-neutral-200 md:aspect-[410/488] md:rounded-[min(1.53vw,22px)]">
                                {mobileImage && <MediaImage src={base+mobileImage} alt={imageAlt} title={imageTitle} className="absolute inset-0 h-full w-full object-cover md:hidden" priority/>}
                                <MediaImage
                                    src={
                                        /^(https?:|\/)/i.test(image)
                                            ? image
                                            : base + image
                                    }
                                    alt={imageAlt} title={imageTitle}
                                    loading="eager"
                                    fetchPriority="high"
                                    className={`
                    ${mobileImage?"hidden md:block":""}
                    absolute inset-0
                    h-full w-full
                    object-cover
                    object-center
                  `}
                                />
                                {image==="fig-office.webp" && <span className="absolute left-[30%] top-[15%] font-semibold leading-[1.4] text-black/30 text-[clamp(14px,4vw,26px)] md:text-[clamp(18px,2vw,34px)]">We Build<br/>Brand That<br/>People Love</span>}
                            </div>
                        </div>
                    </Reveal>

                    {/* Decorative Circle */}
                    <span
                        aria-hidden="true"
                        className="hero-drift absolute top-[115%] right-[0.6%] hidden size-[min(2vw,29px)] rounded-full border-[3px] border-black md:block"
                    />
                </div>

                {/* Reusable Statistics Component */}
                <dl className="mt-10 mb-12 grid grid-cols-2 text-center md:hidden">
                    {metrics.map(({ number: value, label }, index) => (
                        <div
                            key={index}
                            className={`flex min-h-[72px] flex-col-reverse items-center justify-center gap-2 py-3 ${index % 2 ? "border-l border-black/10" : ""} ${index < 2 ? "border-b border-black/10" : ""}`}
                        >
                            <dt className="text-[clamp(11px,3.25vw,15px)] leading-tight">
                                {label}
                            </dt>
                            <dd className="text-[clamp(24px,7.5vw,34px)] font-bold leading-none">
                                {value}
                            </dd>
                        </div>
                    ))}
                </dl>
                <div className="hidden md:block md:mt-[min(7.78vw,112px)]">
                    <Stats items={metrics} />
                </div>
            </div>

            {/* Bottom Section Divider */}
            <div className="h-px w-full bg-black/10" />
        </section>
    );
}

/* =========================================
   Rating Star Icon
========================================= */

function StarIcon({ half = false }: { half?: boolean }) {
    return (
        <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="
        h-[14px] w-[14px] max-md:size-[clamp(14px,4.7vw,20px)]
        shrink-0
        lg:h-[19px] lg:w-[19px]
      "
        >
            <path
                d="
          M12 2
          L15.1 8.3
          L22 9.3
          L17 14.2
          L18.2 21.1
          L12 17.8
          L5.8 21.1
          L7 14.2
          L2 9.3
          L8.9 8.3Z
        "
                fill={half ? "#d4d4d4" : "#1AB3B2"}
            />

            {half && (
                <path
                    d="
            M12 2
            L8.9 8.3
            L2 9.3
            L7 14.2
            L5.8 21.1
            L12 17.8Z
          "
                    fill="#1AB3B2"
                />
            )}
        </svg>
    );
}
