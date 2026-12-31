
import TextSlot from "@/components/ui/TextSlot";
import Button from "@/components/ui/Button";

export default function Hero() {
  const highlight = (
    <span
      className="
        relative inline-block whitespace-nowrap
        rounded-[14px]
        border border-[#1BB9B8]/20
        bg-[#1BB9B8]/10
        px-[8px] py-[1px]
        md:rounded-[20px] md:px-3
      "
    >
      <span
        className="
          bg-gradient-to-r
          from-[#1BB9B8] to-[#0C5353]
          bg-clip-text font-bold text-transparent
          drop-shadow-[0_2px_2px_rgba(12,83,83,0.12)]
        "
      ><TextSlot slot="home.Hero.span.1" fallback={"IMPOSSIBLE"} /></span>
    </span>
  );

  return (
    <section
      id="home"
      className="
        relative isolate mx-auto w-full
        max-w-[1440px] overflow-hidden
        px-7 pb-16 pt-32
        text-left
        sm:px-10
        md:px-16 md:pb-28 md:pt-32
        md:text-center
        lg:px-20 lg:pt-[clamp(140px,8vw,160px)] lg:pb-[clamp(44px,4vw,64px)]
      "
    >
      {/* Decorative Shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        {/* Top Left Triangle - Desktop */}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="
            absolute left-[7%] top-[28%]
            hidden h-7 w-7 md:block
          "
        >
          <path
            d="M5 4.5C5 2.8 6.8 2 8.2 2.9L20 10
               C21.5 10.9 21.5 13.1 20 14L8.2 21.1
               C6.8 22 5 21.2 5 19.5Z"
            stroke="#080808"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>

        {/* Top Right Rounded Square */}
        <div
          className="
            absolute right-[20%] top-[30%]
            hidden h-5 w-5 rounded-[5px]
            border-[2.5px] border-black md:block
          "
        />

        {/* Right Circle */}
        <div
          className="
            absolute right-[16%] top-[65%]
            hidden h-5 w-5 rounded-full
            border-[2.5px] border-black md:block
          "
        />

        {/* Bottom Left Diagonal Line */}
        <div
          className="
            absolute bottom-[20%] left-[15%]
            hidden h-8 w-[3px] -rotate-[30deg]
            rounded-full bg-black md:block
          "
        />

        {/* Mobile Top Right Line */}
        <div
          className="
            absolute right-[12%] top-[17%]
            h-4 w-[2px] -rotate-[55deg]
            rounded-full bg-black md:hidden
          "
        />
      </div>

      <div className="relative animate-rise">
        {/* Small Heading */}
        <p
          className="
            max-w-[160px]
            text-[13px] font-medium
            leading-[1.25] text-[#1BB9B8]
            md:mx-auto md:max-w-none
            md:text-[17px] md:font-semibold
          "
        ><TextSlot slot="home.Hero.p.2" fallback={"We Build What People Remember"} /></p>

        <h1>
          {/* Desktop Main Heading */}
          <span
            className="
            mx-auto mt-8 hidden
            max-w-[1150px]
            font-bold tracking-[-0.025em]
            leading-[1.2] text-black
            md:block md:text-[clamp(32px,4.8vw,68px)]
          "
          ><TextSlot slot="home.Hero.span.3" fallback={"Make Your Brand "} />{highlight}
            <br /><TextSlot slot="home.Hero.span.4" fallback={"To Ignore, Hard To Forget"} /></span>

          {/* Mobile Main Heading */}
          <span
            className="
            mt-4 font-semibold
            text-[clamp(26px,7.8vw,48px)]
            leading-[1.3]
            tracking-[-0.025em]
            text-black md:hidden
          "
          >
            <span className="block"><TextSlot slot="home.Hero.span.5" fallback={"Make your"} /></span>

            <span className="block"><TextSlot slot="home.Hero.span.6" fallback={"brand"} /></span>

            <span className="-ml-2 my-1 block">{highlight}</span>

            <span className="block"><TextSlot slot="home.Hero.span.7" fallback={"to ignore,"} /></span>

            <span className="block whitespace-nowrap"><TextSlot slot="home.Hero.span.8" fallback={"hard to forget"} /></span>
          </span>
        </h1>

        {/* Desktop Description */}
        <p
          className="
            mx-auto mt-6 hidden max-w-[801px]
            text-[15px] font-medium
            leading-[1.45] text-[#4D4D4D]
            md:block lg:text-[20px]
          "
        ><TextSlot slot="home.Hero.p.9" fallback={"TraceCrate is a dynamic digital marketing agency dedicated to propelling businesses to the pinnacle of success in the digital realm."} /></p>

        {/* Mobile Description */}
        <div className="relative mt-9 md:hidden">
          <p
            className="
              max-w-[76%]
              text-[clamp(14px,4vw,18px)]
              font-medium leading-[1.55]
              text-[#4D4D4D]
            "
          ><TextSlot slot="home.Hero.p.10" fallback={"TraceCrate is a dynamic digital marketing agency dedicated to propelling businesses to the pinnacle of success in the digital realm."} /></p>

          {/* Mobile Decorative Line */}
          <div
            aria-hidden="true" data-drift=""
            className="
              absolute right-[5%] top-5
              h-6 w-[2px] -rotate-[30deg]
              rounded-full bg-black
            "
          />
        </div>

        {/* Mobile Decorative Square */}
        <div
          aria-hidden="true" data-drift=""
          className="
            mt-8 h-3.5 w-3.5
            rounded-[5px] border-2
            border-black md:hidden
          "
        />

        {/* Action Buttons */}
        <div
          className="
            relative mx-auto mt-7
            flex w-full max-w-[300px]
            flex-col items-stretch
            justify-center gap-4
            md:mt-14 md:max-w-none
            md:flex-row md:items-center
          "
        >
          <Button>Get Started</Button>

          <Button variant="light">
            <span className="inline-flex items-center justify-center gap-2"><TextSlot slot="home.Hero.span.11" fallback={"Contact Us"} /><svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path
                  d="M21.8 2.2a1 1 0 0 0-1-.2L2.6 9.4
                     a1 1 0 0 0 .1 1.9l7.1 2.2
                     2.2 7.1a1 1 0 0 0 1.9.1
                     L22 3.2a1 1 0 0 0-.2-1Z
                     M11 12.5l7-7-5.5 8.5Z"
                />
              </svg>
            </span>
          </Button>
        </div>
      </div>
    </section>
  );
}
