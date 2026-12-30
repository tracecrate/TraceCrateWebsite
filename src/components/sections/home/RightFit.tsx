
import TextSlot from "@/components/ui/TextSlot";
import Reveal from "@/components/ui/Reveal";
import { fit } from "@/content/site";

export default function RightFit() {
  return (
    <section
      id="case-studies"
      className="
        relative w-full overflow-hidden
        bg-[#F4F4F4]
        py-7 md:py-20 xl:py-[110px]
      "
    >
      <div
        className="
          relative mx-auto w-full
          max-w-[1920px]
          overflow-hidden bg-black text-white

          px-[28px] pb-[28px] pt-[150px]

          md:px-[7%]
          md:pb-[70px] md:pt-[90px]

          xl:min-h-[939px]
          xl:px-[156px]
          xl:pb-[100px]
          xl:pt-[145px]
        "
      >
        {/* =====================================
            SECTION HEADING
        ===================================== */}

        <Reveal>
          <h2
            className="
              text-center
              text-[clamp(23px,7.5vw,34px)]
              font-bold
              leading-[1.2]
              tracking-[-0.025em]
              text-white

              md:text-[48px]
              lg:text-[60px]
              xl:text-[80px]
            "
          ><TextSlot slot="home.RightFit.h2.1" fallback={"Are we the right fit?"} /></h2>
        </Reveal>

        {/* =====================================
            CARDS AND CURVED ARROWS
        ===================================== */}

        <div
          className="
            relative mx-auto w-full
            max-w-[1106px]
            mt-[36px]

            md:mt-[100px]
            xl:mt-[135px]
          "
        >
          {/* Top Curved Arrow */}
          <svg
            aria-hidden="true"
            viewBox="0 0 150 65"
            fill="none"
            className="
              pointer-events-none
              absolute left-[25%]
              top-[-70px]
              hidden h-[55px] w-[125px]

              md:block

              xl:top-[-82px]
              xl:h-[65px]
              xl:w-[150px]
            "
          >
            <path
              d="M7 48C27 5 83 5 140 49"
              stroke="white"
              strokeWidth="4"
              strokeLinecap="round"
            />

            <path
              d="M119 49L140 49L135 28"
              stroke="white"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {/* =====================================
              SERVICE FIT CARDS
          ===================================== */}

          <div
            className="
              grid grid-cols-1
              gap-[14px]

              md:grid-cols-3
              md:gap-6

              xl:gap-[49px]
            "
          >
            {fit.map(([title, description], index) => (
              <Reveal key={title} from="translate-y-6" className="h-full">
                <article
                  className="
                    flex h-full
                    min-h-[182px]
                    flex-col justify-center

                    rounded-[24px]
                    bg-white
                    px-[36px] py-[26px]
                    text-left text-black

                    transition-shadow duration-300
                    hover:shadow-[0_0_25px_rgba(255,255,255,0.12)]

                    md:min-h-[220px]
                    md:rounded-[20px]
                    md:px-5 md:py-6

                    lg:px-6

                    xl:min-h-[254px]
                    xl:rounded-[26px]
                    xl:px-[24px]
                    xl:py-[32px]
                  "
                >
                  {/* Card Heading */}
                  <h3
                    className="
                      text-[18px]
                      font-bold uppercase
                      leading-[1.25]
                      tracking-[-0.015em]

                      md:text-[14px]
                      lg:text-[16px]
                      xl:text-[18px]
                    "
                  >
                    {title}
                  </h3>

                  {/* Card Description */}
                  <p
                    className="
                      mt-[14px]
                      text-[17px]
                      font-normal
                      leading-[1.3]
                      text-[#555555]

                      md:mt-4
                      md:text-[16px]

                      lg:text-[18px]

                      xl:mt-[20px]
                      xl:text-[21px]
                      xl:leading-[1.3]
                    "
                  >
                    {description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Bottom Curved Arrow */}
          <svg
            aria-hidden="true"
            viewBox="0 0 150 65"
            fill="none"
            className="
              pointer-events-none
              absolute left-[61%]
              bottom-[-70px]
              hidden h-[55px] w-[125px]

              md:block

              xl:bottom-[-82px]
              xl:h-[65px]
              xl:w-[150px]
            "
          >
            <path
              d="M7 15C28 58 83 58 140 15"
              stroke="white"
              strokeWidth="4"
              strokeLinecap="round"
            />

            <path
              d="M119 13L140 15L135 36"
              stroke="white"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* =====================================
            BOTTOM DESCRIPTION
        ===================================== */}

        <Reveal from="translate-y-6">
          <p
            className="
              mx-auto
              mt-[44px]
              max-w-[1100px]

              text-left
              text-[16px]
              font-normal
              leading-[1.6]
              text-white

              md:mt-[105px]
              md:text-center
              md:text-[18px]
              md:leading-[1.5]

              lg:text-[22px]

              xl:mt-[105px]
              xl:text-[25px]
              xl:leading-[1.5]
            "
          ><TextSlot slot="home.RightFit.p.2" fallback={"However, if you’re looking for a creative partner focused on strategy, positioning, and real business growth, you can schedule a"} />{" "}
            <span
              className="
                font-medium
                text-[#219E9F]
              "
            ><TextSlot slot="home.RightFit.span.4" fallback={"complimentary digital marketing"} /></span>{" "}<TextSlot slot="home.RightFit.p.3" fallback={"audit with our experts to ensure your brand’s optimal growth."} /></p>
        </Reveal>
      </div>
    </section>
  );
}
