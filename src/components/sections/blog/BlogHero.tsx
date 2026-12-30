
import TextSlot from "@/components/ui/TextSlot";
import Reveal from "@/components/ui/Reveal";

export default function BlogHero() {
    return (
        <section
            id="blog-hero"
            className={`
        
        relative w-full overflow-hidden
        bg-[#F6F6F6] text-black
      `}
        >
            <div
                className="
          relative mx-auto
          w-full max-w-[1440px]

          px-[8.5%]
          pt-[95px]

          md:px-0
          md:pt-[145px]

          lg:pt-[165px]
          xl:pt-[190px]
        "
            >
                {/* =====================================
            HERO CONTENT
        ===================================== */}

                <div
                    className="
            relative
            text-left
            md:text-center
          "
                >
                    {/* OUR BLOGS LABEL */}

                    <Reveal from="translate-y-4">
                        <p
                            className="
                text-[14px]
                font-semibold
                leading-[1.25]
                text-[#1AB3B2]

                md:text-[16px]
                lg:text-[18px]
                xl:text-[20px]
              "
                        ><TextSlot slot="blog.BlogHero.p.1" fallback={"Our Blogs"} /></p>
                    </Reveal>

                    {/* =====================================
              MAIN HEADING
          ===================================== */}

                    <Reveal from="translate-y-6">
                        <h1
                            className="
                mx-auto mt-[12px]

                text-[clamp(22px,6.1vw,34px)]
                font-semibold
                leading-[1.45]
                tracking-[-0.025em]

                md:mt-[28px]
                md:max-w-[90%]
                md:text-[min(4.86vw,70px)]
                md:font-bold
                md:leading-[1.5]
                md:tracking-[-0.015em]

                lg:mt-[35px]
                xl:mt-[40px]
              "
                        ><TextSlot slot="blog.BlogHero.h1.2" fallback={"Discover The Latest"} /><br className="md:hidden" /><TextSlot slot="blog.BlogHero.h1.3" fallback={" Trends And"} /><br className="hidden md:block" /><TextSlot slot="blog.BlogHero.h1.4" fallback={" Strategies in"} /><br className="md:hidden" />{" "}
                            {/* DIGITAL HIGHLIGHT */}
                            <span
                                className="
                  relative inline-block
                  whitespace-nowrap
                  align-baseline
                  leading-[1.18]
                "
                            >
                                {/* Highlight Background */}

                                <span
                                    aria-hidden="true"
                                    className="
                    absolute
                    -inset-x-[0.18em]
                    inset-y-0

                    rounded-[0.3em]
                    bg-[#1AB3B2]/10

                    shadow-[inset_0_0_12px_rgba(26,179,178,0.10)]
                  "
                                />

                                {/* Gradient Text */}

                                <span
                                    className="
                    relative
                    bg-gradient-to-r
                    from-[#1AB3B2]
                    to-[#0D5D5D]

                    bg-clip-text
                    text-[0.9em]
                    font-extrabold uppercase
                    tracking-[-0.015em]
                    text-transparent
                  "
                                ><TextSlot slot="blog.BlogHero.span.6" fallback={"Digital"} /></span>
                            </span>{" "}<TextSlot slot="blog.BlogHero.h1.5" fallback={"Marketing"} /></h1>
                    </Reveal>

                    {/* =====================================
              DESCRIPTION
          ===================================== */}

                    <Reveal from="translate-y-6">
                        <p
                            className="
                mx-auto mt-[14px]

                text-[clamp(13px,3.6vw,16px)]
                font-medium
                leading-[1.5]
                text-[#303030]

                md:mt-[20px]
                md:max-w-[74%]
                md:text-[clamp(14px,1.53vw,22px)]

                lg:mt-[25px]
                xl:mt-[30px]
              "
                        ><TextSlot slot="blog.BlogHero.p.7" fallback={"Trace Crate is a dynamic digital marketing agency, dedicated to providing top-tier service"} /><br className="hidden lg:block" /><TextSlot slot="blog.BlogHero.p.8" fallback={" for the growth of your brand in today’s growing digital world."} /></p>
                    </Reveal>
                </div>

                {/* =====================================
            BOTTOM SPACING AND DIVIDER
        ===================================== */}

                <div
                    className="
            mx-auto
            mt-[55px]
            w-full

            md:mt-16
            md:w-[78.5%]

            
            
          "
                >
                    <div
                        aria-hidden="true"
                        className="
              hidden h-px w-full
              bg-black/[0.10]
              md:block
            "
                    />
                </div>
            </div>
        </section>
    );
}
