import FaqAccordion from "./FaqAccordion";
import Link from "next/link";
import Tag from "@/components/ui/Tag";
import { faqs } from "@/content/site";

export default function Faq({ items = faqs.filter(([,a])=>a!=="Add answer.") }: { items?: string[][] }) {

  return (
    <section
      id="faqs"
      className="
        relative w-full overflow-hidden
        bg-[#F4F4F4] text-black
      "
    >
      <div
        className="
          mx-auto w-full max-w-[1440px]

          px-[28px] pb-[65px] pt-[55px]

          md:px-[7.5%]
          md:pb-[100px] md:pt-[70px]

          xl:px-[108px]
          xl:pb-[215px] xl:pt-[75px]
        "
      >
        {/* =====================================
            FAQ SECTION TAG
        ===================================== */}

        <div className="flex justify-center">
          <Tag>FAQs</Tag>
        </div>

        {/* =====================================
            MAIN GRID
        ===================================== */}

        <div
          className="
            mt-[40px]
            grid grid-cols-1
            items-start gap-[45px]

            md:mt-[65px]
            md:grid-cols-[minmax(0,59fr)_minmax(0,41fr)]
            md:gap-[28px]

            xl:mt-[80px]
            xl:gap-[30px]
          "
        >
          {/* =====================================
              LEFT SECTION
          ===================================== */}

          <div className="min-w-0">
            {/* Main Heading */}
            <h2
              className="
                mb-[35px]
                text-[clamp(32px,9vw,42px)]
                font-semibold
                leading-[1.2]
                tracking-[-0.035em]

                md:mb-[40px]
                md:text-[clamp(38px,5vw,72px)]

                xl:mb-[48px]
                xl:text-[76px]
              "
            >
              <span className="block">Your questions</span>

              <span className="block text-[#999999]">answered.</span>
            </h2>

            {/* FAQ Accordion List */}
            <FaqAccordion items={items} />
          </div>

          {/* =====================================
              RIGHT SECTION
          ===================================== */}

          <div
            className="
              mx-auto w-full min-w-0
              max-w-[490px]

              md:mx-0 md:max-w-none
            "
          >
            {/* Discovery Call Card */}
            <aside
              className="
                w-full
                rounded-[28px]
                border border-[#DEDEDE]
                bg-white

                px-[25px] py-[28px]
                text-center

                md:rounded-[30px]
                md:px-[24px] md:py-[25px]
                md:text-left

                xl:rounded-[36px]
                xl:px-[30px] xl:py-[28px]
              "
            >
              {/* Profile Icon */}
              <svg
                viewBox="0 0 60 60"
                fill="none"
                aria-hidden="true"
                className="
                  mx-auto
                  h-[55px] w-[55px]

                  md:mx-0
                  xl:h-[60px] xl:w-[60px]
                "
              >
                <circle cx="30" cy="30" r="27" stroke="black" strokeWidth="3" />

                <circle cx="30" cy="23" r="11" fill="black" />

                <path
                  d="M10 47C10 38 19 35 30 35C41 35 50 38 50 47C45 54 38 57 30 57C22 57 15 54 10 47Z"
                  fill="black"
                />
              </svg>

              {/* Card Heading */}
              <div
                className="
                  mt-[20px]
                  md:mt-[20px]
                  xl:mt-[22px]
                "
              >
                <p
                  className="
                    text-[24px]
                    font-semibold
                    leading-[1.2]
                    tracking-[-0.02em]
                    text-[#999999]

                    md:text-[clamp(21px,2.4vw,32px)]
                    xl:text-[34px]
                  "
                >
                  Still not sure?
                </p>

                <h3
                  className="
                    mt-[2px]
                    text-[24px]
                    font-semibold
                    leading-[1.25]
                    tracking-[-0.025em]
                    text-black

                    md:text-[clamp(21px,2.4vw,32px)]
                    xl:text-[34px]
                  "
                >
                  Book a free discovery call.
                </h3>
              </div>

              {/* Card Description */}
              <p
                className="
                  mx-auto mt-[18px]
                  max-w-[380px]

                  text-[14px]
                  font-normal
                  leading-[1.4]
                  text-black

                  md:mx-0
                  md:text-[15px]

                  xl:mt-[20px]
                  xl:text-[17px]
                "
              >
                Learn more about how I work and how I can help you and your
                business take the next step.
              </p>

              {/* Schedule Now Button */}
              <Link
                href="/#contact"
                className="
                  group relative
                  mt-[25px]
                  inline-flex
                  items-center justify-center
                  gap-[12px]

                  rounded-full
                  border border-[#555555]
                  bg-black

                  px-[20px] py-[14px]

                  text-[15px]
                  font-medium text-white

                  shadow-[inset_0_0_10px_2px_rgba(255,255,255,0.4),0_2px_5px_rgba(0,0,0,0.12)]

                  transition-all duration-300
                  hover:bg-neutral-900
                  hover:shadow-[inset_0_0_13px_3px_rgba(255,255,255,0.45)]
                  active:scale-95

                  md:mt-[28px]
                  xl:mt-[30px]
                  xl:px-[20px]
                  xl:py-[16px]
                  xl:text-[19px]
                "
              >
                {/* Calendar Clock Icon */}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="
                    h-[25px] w-[25px]
                    shrink-0

                    xl:h-[32px] xl:w-[32px]
                  "
                >
                  <path d="M8 2V5M16 2V5" />

                  <path d="M3 9H21" />

                  <path d="M11 21H7C4.8 21 3 19.2 3 17V7C3 4.8 4.8 3 7 3H17C19.2 3 21 4.8 21 7V10" />

                  <circle cx="17.5" cy="17.5" r="5" />

                  <path d="M17.5 14.5V17.5L15.5 19" />
                </svg>

                <span>Schedule Now</span>
              </Link>
            </aside>

            {/* =====================================
                DOWNWARD ARROW
                Desktop Only
            ===================================== */}

            <div
              aria-hidden="true"
              className="
                hidden justify-center

                md:mt-[45px] md:flex
                xl:mt-[55px]
              "
            >
              <svg
                viewBox="0 0 30 110"
                fill="none"
                className="
                  h-[85px] w-[25px]
                  xl:h-[100px] xl:w-[30px]
                "
              >
                <path
                  d="M15 3V102"
                  stroke="black"
                  strokeWidth="3"
                  strokeLinecap="round"
                />

                <path
                  d="M4 91L15 102L26 91"
                  stroke="black"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
