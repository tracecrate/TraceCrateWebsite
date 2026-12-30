
import TextSlot from "@/components/ui/TextSlot";
import Stats from "@/components/sections/shared/Stats";

export default function AboutHero() {
  return (
    <section
      className={`
        
        relative w-full overflow-hidden
        bg-[#F6F6F6] text-black
      `}
    >
      <div
        className="
          relative mx-auto w-full max-w-[1440px]

          px-[8%]
          pb-[40px]
          pt-[90px]

          md:px-0
          md:pb-[60px]
          md:pt-[130px]

          lg:pt-[145px]

          xl:pb-[70px]
          xl:pt-[150px]
        "
      >
        {/* =====================================
            HERO CONTENT
        ===================================== */}

        <div className="relative md:text-center">
          {/* Decorative Triangle */}

          <svg
            aria-hidden="true"
            viewBox="0 0 36 38"
            fill="none"
            className="
              hero-drift absolute left-[12.3%] top-[12px]
              hidden w-[2.5%]
              md:block
            "
          >
            <path
              d="
                M4 9
                Q4 1 12 5
                L30 15
                Q36 19 30 23
                L12 34
                Q4 38 4 30
                Z
              "
              stroke="black"
              strokeWidth="3"
              strokeLinejoin="round"
            />
          </svg>

          {/* Decorative Square */}

          <span
            aria-hidden="true"
            className="
              hero-drift absolute right-[5.3%]
              top-[min(2.2vw,32px)]

              hidden aspect-square
              w-[2%]

              rounded-[25%]
              border-[clamp(2px,0.21vw,3px)]
              border-black

              md:block
            "
          />

          {/* Decorative Diagonal Line */}

          <span
            aria-hidden="true"
            className="
              hero-drift absolute bottom-[20px]
              left-[7.8%]

              hidden
              h-[min(2.8vw,40px)]
              w-[min(0.21vw,3px)]

              -rotate-[32deg]
              rounded-full bg-black

              md:block
            "
          />

          {/* Decorative Circle */}

          <span
            aria-hidden="true"
            className="
              hero-drift absolute bottom-[8px]
              right-[4.75%]

              hidden aspect-square
              w-[2%]

              rounded-full
              border-[clamp(2px,0.21vw,3px)]
              border-black

              md:block
            "
          />

          {/* =====================================
              OUR STORY
          ===================================== */}

          <p
            className="
              text-[14px]
              font-semibold
              leading-[1.25]
              text-[#1AB3B2]

              md:text-[clamp(14px,1.39vw,20px)]
            "
          ><TextSlot slot="about.AboutHero.p.1" fallback={"Our Story"} /></p>

          {/* =====================================
              MAIN HEADING
          ===================================== */}

          <h1
            className="
              mx-auto mt-[10px]

              text-[clamp(28px,8.5vw,46px)]
              font-bold
              leading-[1.32]
              tracking-[-0.025em]

              md:mt-[20px]
              md:text-[min(4.86vw,70px)]
              md:leading-[1.5]
              md:tracking-normal
            "
          ><TextSlot slot="about.AboutHero.h1.2" fallback={"The Digital Titan"} /><br className="md:hidden" /><TextSlot slot="about.AboutHero.h1.3" fallback={" That Drives"} /><br /><TextSlot slot="about.AboutHero.h1.4" fallback={"Your "} />{/* BUSINESS Highlight */}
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
                  -inset-x-[0.13em]
                  inset-y-0

                  rounded-[0.35em]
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
                  font-bold uppercase
                  text-transparent
                "
              ><TextSlot slot="about.AboutHero.span.6" fallback={"Business"} /></span>
            </span>
            <br className="md:hidden" /><TextSlot slot="about.AboutHero.h1.5" fallback={" Forward"} /></h1>

          {/* =====================================
              DESCRIPTION
          ===================================== */}

          <p
            className="
              mx-auto

              mt-[14px]
              pb-[32px]

              text-[clamp(13px,3.5vw,16px)]
              font-medium
              leading-[1.5]
              text-[#303030]

              md:mt-[24px]
              md:max-w-[74%]
              md:pb-[50px]
              md:text-[clamp(13px,1.53vw,22px)]

              lg:pb-[60px]
              xl:pb-[65px]
            "
          ><TextSlot slot="about.AboutHero.p.7" fallback={"Trace Crate is a dynamic digital marketing agency, dedicated to providing top-tier service"} /><br className="hidden lg:block" /><TextSlot slot="about.AboutHero.p.8" fallback={" for the growth of your brand in today’s growing digital world."} /></p>
        </div>

        {/* =====================================
            REUSABLE STATISTICS SECTION
        ===================================== */}

        <div
          className="
            relative mx-auto
            w-full

            md:w-[82%]
            lg:w-[78.5%]
          "
        >
          <Stats />
        </div>
      </div>
    </section>
  );
}
