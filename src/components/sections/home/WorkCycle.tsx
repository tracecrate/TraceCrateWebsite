import TextSlot from "@/components/ui/TextSlot";
import { getSiteContent } from "@/lib/siteContent";

import MediaImage from "@/components/ui/MediaImage";
import Reveal from "@/components/ui/Reveal";

const segment =
  "M124 111 A258 258 0 0 1 476 111 L407 181 A160 160 0 0 0 193 181 Z";

const steps = [
  {
    title: "Strategy",
    icon: "strategy",
    angle: 0,
    dark: true,
    anchor: "start",
    ix: 224,
    iy: 90,
    x: 258,
    y: 80,
    pop: "hover:-translate-y-3 focus:-translate-y-3",
    lines: [
      "Crafting a result-driven",
      "roadmap with clear KPIs",
      "for execution",
    ],
  },
  {
    title: "Execute",
    icon: "execute",
    angle: 90,
    dark: false,
    anchor: "middle",
    ix: 509,
    iy: 244,
    x: 509,
    y: 288,
    pop: "hover:translate-x-3 focus:translate-x-3",
    lines: [
      "Bringing the",
      "blueprint to life",
      "by high-impact",
      "implementation",
      "across.",
    ],
  },
  {
    title: "Analyse",
    icon: "analyse",
    angle: 180,
    dark: true,
    anchor: "start",
    ix: 218,
    iy: 508,
    x: 252,
    y: 498,
    pop: "hover:translate-y-3 focus:translate-y-3",
    lines: [
      "Uncovering insights by",
      "separating what’s working",
      "from what needs attention.",
    ],
  },
  {
    title: "Optimise",
    icon: "optimise",
    angle: 270,
    dark: false,
    anchor: "middle",
    ix: 91,
    iy: 238,
    x: 91,
    y: 282,
    pop: "hover:-translate-x-3 focus:-translate-x-3",
    lines: [
      "Maximising",
      "the wins to",
      "scale the",
      "results by",
      "trimming the",
      "underperformers.",
    ],
  },
] as const;

const badges = [
  [300, 20],
  [580, 300],
  [300, 580],
  [20, 300],
];

const dots = [
  [102, 102],
  [498, 102],
  [498, 498],
  [102, 498],
];

export default async function WorkCycle() {
  const { images } = await getSiteContent();
  return (
    <section
      id="work-cycle"
      className="relative isolate mb-10 w-full overflow-hidden"
    >
      {/* =========================================
          RESPONSIVE HEADING
      ========================================= */}

      <div
        className={`
          font-workflow
          relative pt-16 md:pt-20
        `}
      >
        {/* The Way */}
        <div
          className="
            relative
            [--heading-cut:82%]
            text-[clamp(44px,17.5vw,72px)]
            md:text-[clamp(72px,9vw,128px)]
          "
        >
          {/* Black Background Transition */}
          <div
            aria-hidden="true"
            className="
              absolute inset-x-0 -bottom-[2px]
              top-[var(--heading-cut)]
              bg-black
            "
          ></div>

          <h2
            className="
              relative z-10 mx-auto
              max-w-6xl px-5
              font-bold leading-none
              tracking-[-0.045em]
              md:px-10
            "
          >
            <span
              className="
                relative block
                whitespace-nowrap
                text-center min-[500px]:text-left min-[500px]:pl-[2%] md:pl-0
              "
            >
              <span className="text-black"><TextSlot slot="home.WorkCycle.span.1" fallback={"The Wa"} /><span className="relative inline-block align-baseline">
                  y
                  <span
                    aria-hidden="true"
                    className="
                  pointer-events-none absolute inset-0 select-none
                  text-black [-webkit-text-stroke:0.018em_white]
                  [clip-path:inset(var(--heading-cut)_-0.1em_-0.4em_-0.1em)]
                "
                  >
                    y
                  </span>
                </span>
              </span>
            </span>
          </h2>
        </div>

        {/* We Work */}
        <div className="relative bg-black">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 inset-y-[-2px] bg-black"
          />
          <div
            className="
              relative mx-auto max-w-6xl
              px-5 md:px-10
            "
          >
            <span
              className="
                block text-center
                text-[clamp(34px,11vw,60px)]
                font-bold leading-[1.05]
                tracking-[-0.045em]
                text-white
                min-[500px]:text-right min-[500px]:text-[min(9.5vw,68px)]
                md:text-[clamp(72px,9vw,128px)]
              "
            ><TextSlot slot="home.WorkCycle.span.2" fallback={"We Work."} /></span>
          </div>
        </div>
      </div>

      {/* =========================================
          BLACK WORK CYCLE SECTION
      ========================================= */}

      <div
        className="
          relative bg-black
          px-5 pb-5 pt-5
          text-center text-white
          md:px-10 md:pb-24 md:pt-12
        "
      >
        {/* Section Description */}
        <Reveal from="translate-y-6">
          <p
            className="
              mx-auto max-w-[280px]
              text-[15px] font-medium
              leading-[1.4]
              min-[500px]:max-w-[450px]
              md:max-w-3xl
              md:text-[26px]
              md:leading-[1.35]
            "
          ><TextSlot slot="home.WorkCycle.p.3" fallback={"We do not claim to be the best digital marketing agency in Kolkata."} /></p>
        </Reveal>

        {/* Work Cycle Tag */}
        <Reveal from="translate-y-4">
          <span
            className="
              mt-9 inline-flex
              items-center justify-center
              gap-2 rounded-full
              border border-white/50
              bg-[#252525] px-5 py-2
              font-mono text-[12px]
              font-medium
              md:mt-14 md:px-6
              md:py-2.5 md:text-sm
            "
          ><TextSlot slot="home.WorkCycle.span.4" fallback={"Work Cycle"} /><span
              className="
                animate-bounce
                motion-reduce:animate-none
              "
            >
              ↓
            </span>
          </span>
        </Reveal>

        {/* =========================================
            DESKTOP WORK CYCLE
            Original SVG and animations
            Visible from 768px
        ========================================= */}

        <div className="hidden md:block">
          <Reveal from="scale-90">
            <svg
              viewBox="-20 -20 640 640"
              className="
                mx-auto mt-8
                w-full max-w-[440px]
                overflow-visible
                md:mt-12 md:max-w-[640px]
              "
              role="img"
              aria-label="Work cycle: Strategy, Execute, Analyse, Optimise"
            >
              {/* Rotating Dotted Outer Circle */}
              <circle
                cx="300"
                cy="300"
                r="280"
                fill="none"
                stroke="#ffffff"
                strokeWidth="1.5"
                strokeDasharray="2 6"
                className="
                  [transform-origin:300px_300px]
                  animate-[spin_60s_linear_infinite]
                  motion-reduce:animate-none
                "
              />

              {/* Outer Decorative Dots */}
              {dots.map(([cx, cy]) => (
                <circle
                  key={`${cx}-${cy}`}
                  cx={cx}
                  cy={cy}
                  r="4"
                  fill="#999999"
                />
              ))}

              {/* Interactive Work Cycle Segments */}
              {steps.map((s) => (
                <g
                  key={s.title}
                  tabIndex={0}
                  aria-label={`${s.title}: ${s.lines.join(" ")}`}
                  className={`
                    cursor-pointer
                    outline-none
                    origin-center
                    [transform-box:fill-box]
                    transition-all
                    duration-300
                    ease-out
                    hover:scale-110
                    focus:scale-110
                    hover:drop-shadow-[0_0_14px_#1aafaf]
                    focus:drop-shadow-[0_0_14px_#1aafaf]
                    motion-reduce:transition-none
                    ${s.pop}
                  `}
                >
                  {/* Segment Background */}
                  <path
                    d={segment}
                    transform={`rotate(${s.angle} 300 300)`}
                    fill={s.dark ? "#000000" : "#ffffff"}
                    stroke="#ffffff"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />

                  {/* Segment Content */}
                  <g
                    fill={s.dark ? "#ffffff" : "#000000"}
                    textAnchor={s.anchor}
                  >
                    {/* Original Icon */}
                    <image
                      href={images[`/tc/${s.icon}.png`]?.url || `/tc/${s.icon}.webp`}
                      x={s.ix - 23}
                      y={s.iy - 23}
                      width="46"
                      height="46"
                    >
                      {images[`/tc/${s.icon}.png`]?.title?.trim() && (
                        <title>{images[`/tc/${s.icon}.png`].title}</title>
                      )}
                    </image>

                    {/* Step Title */}
                    <text x={s.x} y={s.y} fontSize="18" fontWeight="700">
                      {s.title}
                    </text>

                    {/* Step Description */}
                    {s.lines.map((line, i) => (
                      <text
                        key={line}
                        x={s.x}
                        y={s.y + 16 + i * 12}
                        fontSize="10"
                        fontWeight="500"
                      >
                        {line}
                      </text>
                    ))}
                  </g>
                </g>
              ))}

              {/* Step Number Badges */}
              {badges.map(([cx, cy], i) => (
                <g
                  key={i}
                  textAnchor="middle"
                  fill="#ffffff"
                  className="pointer-events-none"
                >
                  <circle
                    cx={cx}
                    cy={cy}
                    r="20"
                    fill="#000000"
                    stroke="#ffffff"
                    strokeWidth="2"
                  />

                  <text x={cx} y={cy + 5} fontSize="15" fontWeight="500">
                    0{i + 1}
                  </text>
                </g>
              ))}

              {/* Inner Circle */}
              <circle
                cx="300"
                cy="300"
                r="145"
                fill="none"
                stroke="#ffffff"
                strokeWidth="1.5"
                className="pointer-events-none"
              />

              {/* Center Work Cycle Heading */}
              <g
                textAnchor="middle"
                fill="#ffffff"
                className="pointer-events-none"
              >
                {/* Horizontal Decorative Lines */}
                <path
                  d="M215 270 H268 M332 270 H385"
                  stroke="#ffffff"
                  opacity="0.6"
                />

                <text x="300" y="276" fontSize="16" fontWeight="400">
                  THE
                </text>

                <text x="300" y="320" fontSize="36" fontWeight="700">
                  Work cycle
                </text>
              </g>
            </svg>
          </Reveal>
        </div>

        {/* =========================================
            MOBILE WORK CYCLE
            Vertical Timeline
            Visible below 768px
        ========================================= */}

        <div
          className="
            relative mx-auto mt-7
            w-full max-w-[320px]
            md:hidden
          "
        >
          {/* Vertical Dotted Connecting Line */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute bottom-10 left-1/2 top-4
              -translate-x-1/2
              border-l border-dashed
              border-white/40
            "
          />

          {/* Mobile Work Cycle Cards */}
          <ol className="relative flex flex-col gap-5">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="
                  relative flex flex-col
                  items-center
                "
              >
                {/* Step Number Badge */}
                <Reveal from="scale-90">
                  <div
                    className="
                      relative z-10 mb-3
                      flex h-9 w-9
                      items-center justify-center
                      rounded-full
                      border border-dashed
                      border-white/40
                      bg-black p-[3px]
                    "
                  >
                    <span
                      className="
                        flex h-full w-full
                        items-center justify-center
                        rounded-full
                        border border-white/70
                        bg-black
                        text-[12px]
                        font-medium text-white
                      "
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                </Reveal>

                {/* Mobile Service Card */}
                <Reveal from="translate-y-6" className="relative z-10 w-full">
                  <article
                    className={`
                      group relative
                      flex w-full flex-col
                      items-center justify-center
                      rounded-[14px]
                      border px-4 py-4
                      text-center
                      transition-all duration-300
                      ease-out
                      active:scale-[0.98]
                      hover:shadow-[0_0_18px_rgba(27,185,184,0.25)]
                      motion-reduce:transition-none
                      ${
                        step.dark
                          ? `
                            border-white/30
                            bg-black text-white
                          `
                          : `
                            border-white
                            bg-white text-black
                          `
                      }
                    `}
                  >
                    {/* Step Icon */}
                    <MediaImage
                      src={`/tc/${step.icon}.webp`}
                      alt=""
                      loading="lazy"
                      className="
                        h-11 w-11
                        object-contain
                        transition-transform
                        duration-300
                        group-hover:scale-110
                        motion-reduce:transition-none
                      "
                    />

                    {/* Step Title */}
                    <h3
                      className="
                        mt-2
                        text-[21px]
                        font-semibold
                        leading-tight
                      "
                    >
                      {step.title}
                    </h3>

                    {/* Step Description */}
                    <p
                      className={`
                        mt-2 max-w-[270px]
                        text-[13px]
                        font-normal
                        leading-[1.45]
                        ${step.dark ? "text-white/70" : "text-black/75"}
                      `}
                    >
                      {step.lines.join(" ")}
                    </p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        {/* =========================================
            MOBILE BOTTOM STATEMENT
            Entirely inside black section
        ========================================= */}

        <div className="md:hidden">
          <Reveal from="translate-y-4">
            <p
              className="
                mx-auto mt-7
                max-w-[320px]
                px-1 text-center
                text-[14px]
                font-medium
                leading-[1.5]
                text-white
              "
            ><TextSlot slot="home.WorkCycle.p.5" fallback={"We prefer proving our value through impactful work and measurable growth."} /></p>
          </Reveal>
        </div>
      </div>

      {/* =========================================
          DESKTOP BOTTOM STATEMENT
          Original overlapping effect
      ========================================= */}
<p
  className="
    relative z-10 hidden
    -mt-[1.4em]
    px-5 text-center
    text-[clamp(1rem,2.6vw,2.4rem)]
    font-bold leading-[1.4]
    text-white
    md:block
  "
>
  <TextSlot slot="home.WorkCycle.p.6" fallback={"We prefer proving our value through impactful work and"} />
  <br className="hidden md:block" />
  <span className="text-black">
    <TextSlot slot="home.WorkCycle.p.7" fallback={" measurable growth."} />
  </span>
</p>
    </section>
  );
}
