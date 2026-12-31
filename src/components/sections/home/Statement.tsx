
import TextSlot from "@/components/ui/TextSlot";
import Reveal from "@/components/ui/Reveal";

export default function Statement() {
  return (
    <section
      className="
        tc-statement relative w-full
        overflow-hidden bg-black text-white
        px-6 pb-10 pt-5
        sm:px-12
        md:px-[7%] md:pb-12 md:pt-6
        lg:pb-14
      "
    >
      {/* Top Circular Arrow */}
      <div className="flex justify-center">
        <span
          aria-hidden="true"
          className="
            tc-chevron flex h-9 w-9 items-center justify-center
            rounded-full bg-black
            shadow-[inset_0_0_10px_rgba(255,255,255,0.45)]
            md:h-12 md:w-12
          "
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M5 9L12 16L19 9"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>

      {/* Main Content */}
      <div
        className="
          relative mx-auto mt-5 tc-frame
          md:mt-6
        "
      >
        {/* First Statement */}
        <Reveal from="-translate-x-10" className="relative w-full md:w-[88%]">
          <p
            className="
              text-[20px] font-semibold
              leading-[1.15] tracking-[-0.5px]
              sm:text-[28px]
              md:text-[clamp(24px,3.4vw,48px)]
            "
          ><TextSlot slot="home.Statement.p.1" fallback={"If you are"} />{" "}
            <span
              className="
                text-[1.85em] font-bold
                leading-none text-[#209D9F]
              "
            ><TextSlot slot="home.Statement.span.3" fallback={"looking"} /></span>{" "}<TextSlot slot="home.Statement.p.2" fallback={"for random posting and marketing without focus, these services are not for your brand."} /></p>

          {/* Small Triangle */}
          <svg
            width="25"
            height="25"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true" data-drift=""
            className="mt-3"
          >
            <path
              d="M5 4L20 12L5 20V4Z"
              stroke="white"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </svg>
        </Reveal>

        {/* Second Statement */}
        <Reveal
          from="translate-x-10"
          className="
            relative ml-auto mt-6 w-full
            md:mt-8 md:w-[79%]
            lg:mt-10
          "
        >
          <p
            className="
              text-[20px] font-semibold
              leading-[1.18] tracking-[-0.5px]
              sm:text-[28px]
              md:text-[clamp(24px,3.4vw,48px)]
            "
          ><TextSlot slot="home.Statement.p.4" fallback={"As a leading digital marketing agency,"} /><br className="hidden lg:block" />
            <span
              className="
                text-[1.4em] font-bold
                leading-tight text-[#209D9F]
              "
            ><TextSlot slot="home.Statement.span.6" fallback={"TraceCrate"} /></span>{" "}<TextSlot slot="home.Statement.p.5" fallback={"builds a meaningful digital presence through strategy, creativity, and result-driven execution."} /></p>
        </Reveal>

        {/* Decorative Diagonal Line */}
        <span
          aria-hidden="true" data-drift=""
          className="
            absolute bottom-2 left-[7%]
            hidden h-9 w-[3px]
            -rotate-[32deg] rounded-full
            bg-white md:block
          "
        />

        {/* Decorative Circle */}
        <span
          aria-hidden="true" data-drift=""
          className="
            absolute -bottom-9 right-[8%]
            h-4 w-4 rounded-full
            border-2 border-white
            md:h-6 md:w-6
          "
        />
      </div>
    </section>
  );
}
