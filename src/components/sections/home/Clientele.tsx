
import TextSlot from "@/components/ui/TextSlot";

import MediaImage from "@/components/ui/MediaImage";
import Reveal from "@/components/ui/Reveal";

export default function Clientele() {
  const hi = "font-semibold text-[#209FA0]";

  const mobileLogos = [
    { id: 1, x: 0, y: 0 },
    { id: 2, x: 1, y: 0 },
    { id: 3, x: 2, y: 0 },
    { id: 4, x: 1, y: 1 },
    { id: 5, x: 2, y: 1 },
    { id: 6, x: 0, y: 1 },
    { id: 7, x: 1, y: 2 },
    { id: 8, x: 2, y: 2 },
  ];

  return (
    <section className="relative w-full overflow-hidden bg-[#F4F4F4] text-black">
      <div
        className="
          mx-auto w-full max-w-[1440px]
          px-[7.5%] pb-[35px] pt-[55px]

          md:px-[7%]
          md:pb-[80px] md:pt-[90px]

          xl:px-[116px]
          xl:pb-[90px] xl:pt-[115px]
        "
      >
        {/* MAIN CONTENT */}

        <div
          className="
            grid grid-cols-1 gap-[32px]
            md:grid-cols-[58%_42%]
            md:items-start md:gap-0
          "
        >
          {/* LEFT SECTION */}

          <Reveal from="-translate-x-10">
            <div className="min-w-0 md:pr-[45px] xl:pr-[80px]">
              {/* Label */}

              <div
                className="
                  flex items-center gap-[10px]
                  text-[14px] font-normal
                  md:text-[16px]
                  xl:text-[18px]
                "
              >
                <span><TextSlot slot="home.Clientele.span.1" fallback={"Our Partners"} /></span>

                <span className="h-px w-[50px] bg-black/60 xl:w-[60px]" />
              </div>

              {/* Heading */}

              <h2
                className="
                  mt-[14px]
                  text-[clamp(36px,11vw,48px)]
                  font-extrabold uppercase
                  leading-[1.1]
                  tracking-[-0.035em]

                  md:mt-[20px]
                  md:text-[55px]
                  lg:text-[68px]
                  xl:text-[80px]
                "
              ><TextSlot slot="home.Clientele.h2.2" fallback={"Clientele"} /></h2>

              {/* Underline */}

              <div
                className="
                  mt-[10px]
                  h-[3px] w-[105px]
                  rounded-full bg-black

                  md:mt-[12px]
                  md:h-[4px] md:w-[140px]

                  xl:h-[5px] xl:w-[160px]
                "
              />

              {/* Description */}

              <div
                className="
                  mt-[24px]
                  space-y-[16px]
                  text-[clamp(15px,4.35vw,18px)]
                  font-normal
                  leading-[1.5]

                  md:mt-[30px]
                  md:space-y-[24px]
                  md:text-[18px]

                  lg:text-[20px]

                  xl:mt-[32px]
                  xl:space-y-[25px]
                  xl:text-[21px]
                  xl:leading-[1.48]
                "
              >
                <p><TextSlot slot="home.Clientele.p.3" fallback={"This isn’t the showcase of our big client names and logos. Building a presentation filled with famous brand names does not truly matter."} /></p>

                <p><TextSlot slot="home.Clientele.p.4" fallback={"Clients should"} />{" "}
                  <span className={hi}><TextSlot slot="home.Clientele.span.7" fallback={"not be treated as trophies"} /></span><TextSlot slot="home.Clientele.p.5" fallback={" to display for attention. For us, they are our partners who"} />{" "}
                  <span className={hi}><TextSlot slot="home.Clientele.span.8" fallback={"trust"} /></span><TextSlot slot="home.Clientele.p.6" fallback={" us with their vision, growth and brand value."} /></p>

                <p><TextSlot slot="home.Clientele.p.9" fallback={"We have positioned unknown names into"} />{" "}
                  <span className={hi}><TextSlot slot="home.Clientele.span.11" fallback={"recognisable brands"} /></span><TextSlot slot="home.Clientele.p.10" fallback={", but we never use their logos for our advertisement."} /></p>

                <p><TextSlot slot="home.Clientele.p.12" fallback={"We prioritise long-term partnerships built on"} />{" "}
                  <span className={hi}><TextSlot slot="home.Clientele.span.14" fallback={"trust"} /></span><TextSlot slot="home.Clientele.p.13" fallback={", driven by committed effort, proven outcomes, and complete respect for privacy."} /></p>
              </div>
            </div>
          </Reveal>

          {/* RIGHT SECTION */}

          <Reveal
            from="translate-x-10"
            className="
              relative w-full min-w-0
              md:mt-[40px]
              md:pl-[30px]
              xl:pl-[34px]
            "
          >
            {/* Vertical Divider */}

            <div
              aria-hidden="true"
              className="
                absolute bottom-[-80px] left-0 top-[12px]
                hidden w-px bg-black/30
                md:block
              "
            />

            {/* PRIVACY CARD */}

            <div
              className="
                flex w-full items-center justify-center
                gap-[10px]
                rounded-[5px]
                border border-[#CECECE]
                bg-transparent
                px-[12px] py-[7px]

                md:justify-start
                md:gap-[14px]
                md:px-[18px] md:py-[10px]

                xl:gap-[18px]
                xl:px-[40px]
              "
            >
              <MediaImage
                src="/tc/shield.webp"
                alt=""
                className="
                  h-[clamp(40px,13vw,54px)]
                  w-[clamp(40px,13vw,54px)]
                  shrink-0 object-contain

                  md:h-[60px] md:w-[60px]
                  xl:h-[80px] xl:w-[80px]
                "
              />

              <div className="min-w-0">
                <h3
                  className="
                    text-[clamp(12px,3.8vw,16px)]
                    font-semibold uppercase
                    leading-[1.2]

                    md:text-[16px]
                    xl:text-[21px]
                  "
                ><TextSlot slot="home.Clientele.h3.15" fallback={"Privacy is promise"} /></h3>

                <p
                  className="
                    mt-[4px]
                    text-[clamp(11px,3.45vw,14px)]
                    font-normal
                    leading-[1.45]
                    text-[#555555]

                    md:text-[14px]
                    xl:text-[19px]
                  "
                ><TextSlot slot="home.Clientele.p.16" fallback={"We respect our partners."} /><br /><TextSlot slot="home.Clientele.p.17" fallback={"Their trust is our responsibility."} /></p>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2" aria-label="Partner logo placeholders">
              {[0,1,2,4,5,3,7,8,6].map((i) => (
                <div key={i} className="flex aspect-[1.5] items-center justify-center rounded-md border border-white bg-[#f4f4f4]">
                  <MediaImage src={`/tc/client-${i}.webp`} alt="" className="h-[60%] w-[60%] object-contain blur-[2px]" />
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* BOTTOM QUOTATION */}

        <Reveal from="translate-y-6">
          <blockquote
            className="
              mx-auto mt-[48px]
              flex w-fit max-w-full
              items-center justify-center
              gap-[16px]
              px-[14px] py-[9px]

              bg-gradient-to-r
              from-transparent
              via-black/[0.035]
              to-transparent

              md:mt-[95px]
              md:gap-[25px]
              md:px-[45px]

              xl:mt-[125px]
              xl:px-[70px]
            "
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 40 34"
              fill="currentColor"
              className="
                h-[17px] w-[17px]
                shrink-0

                md:h-[28px] md:w-[28px]
                xl:h-[32px] xl:w-[32px]
              "
            >
              <path d="M4 17C4 9 8 4 15 1L18 6C13 9 11 12 11 17H18V32H4V17Z" />

              <path d="M23 17C23 9 27 4 34 1L37 6C32 9 30 12 30 17H37V32H23V17Z" />
            </svg>

            <p
              className="
                text-center
                text-[clamp(10px,3.15vw,14px)]
                font-medium italic
                leading-[1.4]

                md:text-[18px]
                xl:text-[21px]
              "
            ><TextSlot slot="home.Clientele.p.18" fallback={"Outcome speaks louder, not clientele."} /></p>
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}
