
import TextSlot from "@/components/ui/TextSlot";

import MediaImage from "@/components/ui/MediaImage";


const goals = [
  {
    title: "SEO",
    icon: "seo",
  },
  {
    title: "Content Marketing",
    icon: "content",
  },
  {
    title: "Social Media Promotion",
    icon: "social",
  },
  {
    title: "Paid Ads",
    icon: "ads",
  },
  {
    title: "Strategies",
    icon: "strategy",
  },
];

export default function OurGoal() {
  return (
    <section
      id="our-goal"
      className={`
        
        relative w-full overflow-hidden
        bg-white text-black

        pt-[12px] pb-[24px]

        md:py-[40px]
        lg:py-[50px]
        xl:py-[55px]
      `}
    >
      <div
        className="
          mx-auto w-full max-w-[1440px]

          px-[8.5%]

          md:px-[6.5%]
          xl:px-[94px]
        "
      >
        {/* =====================================
            MAIN LAYOUT
        ===================================== */}

        <div
          className="
            grid grid-cols-1
            items-center
            gap-[24px]

            md:grid-cols-[34.5%_minmax(0,1fr)]
            md:gap-[4%]
          "
        >
          {/* =====================================
              LEFT IMAGE
          ===================================== */}

          <div
            className="
              relative order-2
              aspect-[1.53/1]
              w-full overflow-hidden

              rounded-[15px]

              md:order-1
              md:aspect-[1.04/1]
              md:rounded-[12px]

              lg:rounded-[15px]
            "
          >
            <MediaImage
              src="/tc/our-goal.webp"
              alt="TraceCrate team planning digital marketing strategies"
              fill
              sizes="
                (max-width: 767px) 83vw,
                (max-width: 1440px) 30vw,
                432px
              "
              className="
                object-cover
                object-center
              "
            />
          </div>

          {/* =====================================
              RIGHT CONTENT
          ===================================== */}

          <div
            className="
              order-1 min-w-0
              md:order-2
            "
          >
            {/* Heading */}

            <h2
              className="
                text-[clamp(24px,6.5vw,30px)]
                font-semibold
                leading-[1.2]
                tracking-[-0.02em]
                text-[#1AB3B2]

                md:text-[clamp(24px,2.22vw,32px)]
              "
            ><TextSlot slot="about.OurGoal.h2.1" fallback={"Our Goal"} /></h2>

            {/* Description */}

            <p
              className="
                mt-[10px]
                w-full

                text-[clamp(14px,3.75vw,17px)]
                font-normal
                leading-[1.45]
                text-[#282828]

                md:mt-[12px]
                md:max-w-[92%]
                md:text-[clamp(13px,1.25vw,18px)]
                md:leading-[1.5]

                xl:max-w-[670px]
              "
            ><TextSlot slot="about.OurGoal.p.2" fallback={"Our goal is not only to establish an online presence but also to drive the growth of your business through increased visibility, leads, and sales. We creatively help your products to reach the right audiences by focusing on:"} /></p>

            {/* =====================================
                SERVICES GRID
            ===================================== */}

            <ul
              className="
                mt-[24px]
                grid grid-cols-1
                gap-y-[14px]

                md:mt-[26px]
                md:grid-flow-col
                md:grid-cols-[58%_42%]
                md:grid-rows-3
                md:gap-y-[18px]

                lg:mt-[30px]
                lg:gap-y-[22px]

                xl:gap-y-[24px]
              "
            >
              {goals.map((goal) => (
                <li
                  key={goal.icon}
                  className="
                    group
                    flex min-w-0
                    items-center
                    gap-[14px]

                    md:gap-[10px]
                    lg:gap-[14px]
                    xl:gap-[16px]
                  "
                >
                  {/* Black Icon Container */}

                  <span
                    className="
                      relative
                      flex shrink-0
                      items-center justify-center

                      h-[clamp(42px,11.5vw,50px)]
                      w-[clamp(42px,11.5vw,50px)]

                      rounded-[11px]
                      bg-black text-white

                      shadow-[inset_0_0_7px_2px_rgba(255,255,255,0.32),0_3px_7px_rgba(0,0,0,0.24)]

                      transition-transform
                      duration-300
                      group-hover:scale-105

                      md:h-[clamp(36px,3.47vw,50px)]
                      md:w-[clamp(36px,3.47vw,50px)]

                      md:rounded-[10px]
                      lg:rounded-[13px]
                    "
                  >
                    <GoalIcon type={goal.icon} />
                  </span>

                  {/* Service Title */}

                  <span
                    className="
                      text-[clamp(16px,5.5vw,23px)]
                      font-medium
                      leading-[1.2]
                      tracking-[-0.025em]
                      text-black

                      md:text-[clamp(13px,1.85vw,27px)]
                      md:font-semibold
                      md:tracking-[-0.035em]
                    "
                  >
                    {goal.title}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================
   CUSTOM SERVICE ICONS
========================================= */

function GoalIcon({ type }: { type: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-[64%] w-[64%]"
    >
      {/* =====================================
          SEO
      ===================================== */}

      {type === "seo" && (
        <>
          <circle cx="10" cy="10" r="7.5" />

          <circle cx="10" cy="10" r="5.5" />

          <path d="M15.5 15.5L21 21" />

          <path d="M17 16L21.5 20.5" />

          <path d="M6.5 12L9 9L11 11L14 7" />

          <path d="M11 7H14V10" />
        </>
      )}

      {/* =====================================
          CONTENT MARKETING
      ===================================== */}

      {type === "content" && (
        <>
          <path
            d="
              M13 3H5
              A2 2 0 0 0 3 5
              V19
              A2 2 0 0 0 5 21
              H13
              V3Z
            "
            fill="white"
            stroke="white"
          />

          <path d="M13 3V8H18L13 3Z" fill="white" />

          <path d="M18 8V10" />

          <path d="M6 8H10M6 11H11M6 14H10M6 17H9" stroke="black" />

          <path
            d="M12 17L19 10L22 13L15 20L11 21Z"
            fill="black"
            stroke="white"
          />

          <path d="M17 12L20 15" />

          <path d="M14 17L19 12" />
        </>
      )}

      {/* =====================================
          SOCIAL MEDIA PROMOTION
      ===================================== */}

      {type === "social" && (
        <>
          <circle cx="12" cy="12" r="3" />

          <circle cx="4" cy="4" r="2.3" fill="white" />

          <circle cx="20" cy="4" r="2.3" fill="white" />

          <circle cx="4" cy="20" r="2.3" fill="white" />

          <circle cx="20" cy="20" r="2.3" fill="white" />

          <path d="M6 6L10 10" />

          <path d="M18 6L14 10" />

          <path d="M6 18L10 14" />

          <path d="M18 18L14 14" />

          <circle cx="12" cy="12" r="1" fill="white" />
        </>
      )}

      {/* =====================================
          PAID ADS
      ===================================== */}

      {type === "ads" && (
        <>
          <rect x="2" y="4" width="20" height="16" rx="2" />

          <path d="M2 8H22" />

          <path d="M5 6H5.1M8 6H8.1M11 6H11.1" />

          <path d="M5 17L8 11L11 17" />

          <path d="M6 15H10" />

          <path
            d="
              M14 11
              V17H16
              A3 3 0 0 0 16 11
              Z
            "
          />

          <path d="M17 2L21 6" />
        </>
      )}

      {/* =====================================
          STRATEGIES
      ===================================== */}

      {type === "strategy" && (
        <>
          <circle cx="11" cy="13" r="9" />

          <circle cx="11" cy="13" r="6" />

          <circle cx="11" cy="13" r="3" />

          <circle cx="11" cy="13" r="1" fill="white" />

          <path d="M11 13L21 3" strokeWidth="1.8" />

          <path d="M17 7V3L20 1V5H23L21 7Z" fill="white" />
        </>
      )}
    </svg>
  );
}
