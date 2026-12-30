
import TextSlot from "@/components/ui/TextSlot";
import Tag from "@/components/ui/Tag";

const wrap = "mx-auto max-w-[1440px] px-6 md:px-16 lg:px-24";

export function WhyBest() {
  return (
    <section className="overflow-hidden bg-black py-14 text-white md:py-20 lg:py-24">
      <div className={wrap}>
        {/* Section Heading */}
        <div className="relative mb-8 text-center md:mb-10">
          <div
            className="
              absolute left-[3%] top-2
              hidden h-[4px] w-[26%]
              rounded-full bg-[#28a5ad]
              lg:block
            "
          />

          <Tag>Why Choose Us</Tag>

          <h2
            className="
              mt-4 text-[30px]
              font-semibold leading-tight
              tracking-[-1px]
              md:text-[42px]
              lg:text-[56px]
            "
          >
            <span className="text-[#777777]">Why</span><TextSlot slot="services.WhyBest.h2.1" fallback={" we are the best"} /></h2>
        </div>

        {/* Bento Grid */}
        <div
          className="
            grid grid-cols-2 gap-[5px]
            md:grid-cols-[1fr_1fr_0.62fr_0.68fr]
            md:grid-rows-[440px_170px]
            lg:grid-rows-[clamp(440px,45vw,650px)_220px]
          "
        >
          {/* 01 — Projects Delivered */}
          <article
            className="
              flex min-h-[250px] min-w-0
              flex-col justify-between
              overflow-hidden rounded-[8px]
              bg-gradient-to-b
              from-[#080e0e]
              via-[#10292c]
              to-[#185458]
              p-3 text-[#28a5ad]
              md:p-4 lg:p-5
            "
          >
            <div>
              <div className="mb-2 h-[4px] rounded-full bg-[#28a5ad]" />

              <h3
                className="
                  whitespace-nowrap
                  text-[clamp(40px,7.8vw,138px)]
                  font-extrabold leading-none
                  tracking-[-3px]
                  lg:tracking-[-6px]
                "
              >
                100
                <span
                  className="
                    relative -top-[0.3em]
                    text-[0.7em]
                    font-medium
                  "
                >
                  +
                </span>
              </h3>

              <p className="mt-2 text-[10px] font-medium md:text-[13px] lg:text-[16px]"><TextSlot slot="services.WhyBest.p.2" fallback={"Projects Delivered"} /></p>
            </div>

            <div>
              <div className="mb-2 h-[4px] rounded-full bg-[#28a5ad]" />

              <div className="flex items-center justify-between">
                <p className="text-[12px] font-medium lg:text-[17px]"><TextSlot slot="services.WhyBest.p.3" fallback={"In India"} /></p>

                <CardIcon type="handshake" />
              </div>
            </div>
          </article>

          {/* 02 — Qualified Specialists */}
          <article
            className="
              flex min-h-[250px] min-w-0
              flex-col justify-between
              overflow-hidden rounded-[8px]
              bg-gradient-to-b
              from-[#0b0b0b]
              via-[#282828]
              to-[#505050]
              p-3 md:p-4 lg:p-5
            "
          >
            <div>
              <div className="flex items-center justify-between">
                <p className="text-[12px] font-medium md:text-[16px] lg:text-[20px]"><TextSlot slot="services.WhyBest.p.4" fallback={"Qualified"} /></p>

                <CardIcon type="specialist" />
              </div>

              <div className="my-2 h-[2px] bg-white/80" />

              <h3
                className="
                  text-right
                  text-[clamp(16px,2.6vw,40px)]
                  font-bold leading-tight
                  tracking-[-0.5px]
                "
              ><TextSlot slot="services.WhyBest.h3.5" fallback={"Specialists"} /></h3>
            </div>

            <p
              className="
                text-[10px]
                font-medium leading-[1.4]
                text-white/90
                md:text-[12px]
                lg:text-[14px]
              "
            ><TextSlot slot="services.WhyBest.p.6" fallback={"We have a team of some of the best experts to streamline your business with proven optimisation strategies."} /></p>
          </article>

          {/* 03 — Latest Techniques */}
          <article
            className="
              col-span-2 flex min-h-[320px]
              min-w-0 flex-col justify-between
              overflow-hidden rounded-[8px]
              bg-gradient-to-b
              from-[#080e08]
              via-[#0b230c]
              to-[#104509]
              p-4 text-[#48df29]
              md:min-h-0 lg:p-6
            "
          >
            <div>
              <h3 className="text-[16px] font-semibold md:text-[20px] lg:text-[23px]"><TextSlot slot="services.WhyBest.h3.7" fallback={"Latest Techniques"} /></h3>

              <div className="mt-3 h-[2px] bg-[#48df29]" />
            </div>

            {/* Neon Green Growth Chart */}
            <div className="mt-auto pt-8">
              <svg
                viewBox="0 0 440 320"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="block h-auto w-full"
                aria-hidden="true"
              >
                {/* Upward Growth Arrow */}
                <path
                  d="M24 164L110 78L168 132L272 26"
                  stroke="#39FF00"
                  strokeWidth="27"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Arrow Head */}
                <path
                  d="M226 26H272V72"
                  stroke="#39FF00"
                  strokeWidth="27"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* First Bar */}
                <path
                  d="M24 294V247"
                  stroke="#39FF00"
                  strokeWidth="27"
                  strokeLinecap="round"
                />

                {/* Second Bar */}
                <path
                  d="M98 294V194"
                  stroke="#39FF00"
                  strokeWidth="27"
                  strokeLinecap="round"
                />

                {/* Third Bar */}
                <path
                  d="M172 294V230"
                  stroke="#39FF00"
                  strokeWidth="27"
                  strokeLinecap="round"
                />

                {/* Fourth Bar */}
                <path
                  d="M246 294V156"
                  stroke="#39FF00"
                  strokeWidth="27"
                  strokeLinecap="round"
                />

                {/* Chart Baseline */}
                <path d="M10 300H430" stroke="#39FF00" strokeWidth="12" />
              </svg>

              <p className="mt-2 text-[13px] font-medium lg:text-[18px]"><TextSlot slot="services.WhyBest.p.8" fallback={"AI-powered"} /></p>
            </div>
          </article>

          {/* 04 — One-step Solution */}
          <article
            className="
              col-span-2 flex min-h-[150px]
              min-w-0 flex-col justify-between
              overflow-hidden rounded-[8px]
              bg-gradient-to-b
              from-[#0b0b0b]
              via-[#18232a]
              to-[#253740]
              p-4 text-[#79c7ed]
              lg:p-5
            "
          >
            <div>
              <div className="flex items-center justify-between">
                <p className="text-[12px] font-medium lg:text-[16px]"><TextSlot slot="services.WhyBest.p.9" fallback={"Our agency"} /></p>

                <CardIcon type="settings" />
              </div>

              <div className="mt-2 h-[3px] bg-[#79c7ed]" />
            </div>

            <h3
              className="
                my-3 text-[26px]
                font-semibold leading-tight
                tracking-[-1px]
                md:text-[34px]
                lg:text-[clamp(36px,4vw,60px)]
              "
            ><TextSlot slot="services.WhyBest.h3.10" fallback={"*One-step solution"} /></h3>

            <p className="text-[12px] font-medium lg:text-[17px]"><TextSlot slot="services.WhyBest.p.11" fallback={"Full-Stack SEO Services"} /></p>
          </article>

          {/* 05 — 24x7 */}
          <article
            className="
              flex min-h-[145px] min-w-0
              flex-col justify-end
              overflow-hidden rounded-[8px]
              bg-gradient-to-b
              from-[#080c0d]
              via-[#10282b]
              to-[#164448]
              p-3 text-[#28a5ad]
              lg:p-4
            "
          >
            <h3
              className="
                whitespace-nowrap
                text-[clamp(32px,4.5vw,76px)]
                font-extrabold leading-none
                tracking-[-2px]
              "
            >
              24x7
            </h3>

            <div className="mb-2 mt-3 h-[2px] bg-[#28a5ad]" />

            <div className="flex items-center justify-between">
              <p className="text-[10px] font-medium lg:text-[13px]"><TextSlot slot="services.WhyBest.p.12" fallback={"We Operate"} /></p>

              <CardIcon type="hourglass" />
            </div>
          </article>

          {/* 06 — Transparent Reporting */}
          <article
            className="
              flex min-h-[145px] min-w-0
              flex-col justify-between
              overflow-hidden rounded-[8px]
              border border-white/10
              bg-gradient-to-b
              from-[#101010]
              to-[#202020]
              p-3 lg:p-4
            "
          >
            <div>
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-medium lg:text-[13px]"><TextSlot slot="services.WhyBest.p.13" fallback={"Transparent"} /></p>

                <CardIcon type="report" />
              </div>

              <div className="my-2 h-px bg-white/20" />

              <h3
                className="
                  text-right
                  text-[clamp(17px,2vw,30px)]
                  font-bold leading-tight
                  text-transparent
                  [-webkit-text-stroke:0.7px_#b0b0b0]
                "
              ><TextSlot slot="services.WhyBest.h3.14" fallback={"Reporting"} /></h3>
            </div>

            <p
              className="
                text-[9px] leading-snug
                text-white/80
                lg:text-[12px]
              "
            ><TextSlot slot="services.WhyBest.p.15" fallback={"Trademark-Registered Marketing Brand"} /></p>
          </article>
        </div>
      </div>
    </section>
  );
}

/* ========================================
   Reusable Card Icons
======================================== */

type CardIconType =
  "handshake" | "specialist" | "settings" | "hourglass" | "report";

function CardIcon({ type }: { type: CardIconType }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-4 w-4 shrink-0 lg:h-5 lg:w-5"
    >
      {/* Handshake Icon */}
      {type === "handshake" && (
        <>
          <path d="M2 7L6 5L10 8L14 5L22 9" />
          <path d="M2 7V16L6 18L9 15" />
          <path d="M22 9V16L18 19L12 14" />
          <path d="M10 8L7 11L10 14L14 10L19 15" />
          <path d="M9 15L13 19L16 17" />
          <path d="M6 18L9 21L12 19" />
        </>
      )}

      {/* Specialist Icon */}
      {type === "specialist" && (
        <>
          <circle cx="12" cy="6" r="3" />
          <path d="M6 20V16A6 6 0 0 1 18 16V20" />
          <path d="M3 20H21" />
          <path d="M9 13L12 17L15 13" />
          <path d="M12 17V20" />
        </>
      )}

      {/* Settings Icon */}
      {type === "settings" && (
        <>
          <circle cx="12" cy="12" r="3" />
          <circle cx="12" cy="12" r="8" />
          <path d="M12 2V6M12 18V22" />
          <path d="M2 12H6M18 12H22" />
          <path d="M5 5L8 8M16 16L19 19" />
          <path d="M5 19L8 16M16 8L19 5" />
        </>
      )}

      {/* Hourglass Icon */}
      {type === "hourglass" && (
        <>
          <path d="M6 3H18M6 21H18" />
          <path
            d="M7 3V7
               C7 10 12 12 12 12
               C12 12 17 14 17 17V21"
          />
          <path
            d="M17 3V7
               C17 10 12 12 12 12
               C12 12 7 14 7 17V21"
          />
        </>
      )}

      {/* Report Icon */}
      {type === "report" && (
        <>
          <rect x="5" y="3" width="14" height="18" rx="2" />
          <path d="M9 7H15" />
          <path d="M9 11H15" />
          <path d="M9 15H15" />
          <path d="M9 18H12" />
        </>
      )}
    </svg>
  );
}
