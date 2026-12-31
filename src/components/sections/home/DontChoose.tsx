
import TextSlot from "@/components/ui/TextSlot";
import MediaImage from "@/components/ui/MediaImage";
import Reveal from "@/components/ui/Reveal";

export default function DontChoose() {
  return (
    <section
      className="
        w-full overflow-hidden
        bg-[#F4F4F4]
        pt-9 pb-5 md:pt-14 md:pb-7
      "
    >
      <div
        className="
          relative mx-auto w-full
          tc-door
          overflow-hidden bg-black
          text-white

          
          
          md:bg-cover
          md:bg-center
          md:bg-no-repeat
        "
      >
        <MediaImage src="/tc/door.webp" alt="A person standing in an illuminated doorway" className="absolute inset-0 mx-auto hidden h-full w-full max-w-[1426px] object-cover md:block" />
        {/* Main Content */}
        <div
          className="
            pointer-events-none relative z-10
            flex flex-col
            px-6 pb-6 pt-3

            md:grid
            md:aspect-[1426/622] mx-auto max-w-[1426px]
            md:grid-cols-[53%_9%_38%]
            md:px-[7.5%]
            md:pb-0 md:pt-[3.5%]
          "
        >
          {/* =====================================
              LEFT SECTION
          ===================================== */}

          <Reveal from="-translate-x-10" className="pointer-events-auto">
            {/* Read Carefully */}
            <div
              className="
                flex items-center gap-2
                text-[15px] font-normal

                md:text-[clamp(12px,1.15vw,17px)]
              "
            >
              <span><TextSlot slot="home.DontChoose.span.1" fallback={"Read Carefully"} /></span>

              <span
                className="
                  h-px w-[40px]
                  bg-white/70
                  md:w-[60px]
                "
              />
            </div>

            {/* Main Heading */}
            <h2
              className="
                mt-4
                text-[clamp(36px,11vw,46px)]
                font-bold uppercase
                leading-[1.18]
                tracking-[-0.025em]

                md:mt-2
                md:text-[clamp(40px,7vw,100px)]
                md:leading-[1.22]
              "
            >
              <span className="block"><TextSlot slot="home.DontChoose.span.2" fallback={"DON’T"} /></span>

              <span className="block whitespace-nowrap"><TextSlot slot="home.DontChoose.span.3" fallback={"CHOOSE U"} /><span className="text-white md:text-black">S</span>
              </span>
            </h2>

            {/* Heading Underline */}
            <div
              className="
                mt-1 h-px w-[80px]
                bg-white/60
                md:w-[165px]
              "
            />

            {/* Description */}
            <p
              className="
                mt-8
                text-[16px]
                font-normal
                leading-[1.5]
                capitalize

                md:mt-[6%]
                md:max-w-[470px]
                md:text-[clamp(12px,1.2vw,17px)]
                md:leading-[1.4]
              "
            ><TextSlot slot="home.DontChoose.p.4" fallback={"Because we believe in building digital dominance through original ideas, effective brand positioning, compelling storytelling, and consistent execution, rather than simply doing"} />{" "}
              <strong
                className="
                  whitespace-nowrap
                  text-[19px]
                  font-bold uppercase

                  md:text-[clamp(20px,2.5vw,36px)]
                  md:leading-none
                "
              ><TextSlot slot="home.DontChoose.strong.5" fallback={"Marketing."} /></strong>
            </p>
          </Reveal>

          {/* =====================================
              CENTER EMPTY SPACE
              Keeps the doorway visible
          ===================================== */}

          <div aria-hidden="true" className="hidden md:block" />

          {/* =====================================
              RIGHT SECTION
          ===================================== */}

          <Reveal
            from="translate-x-10"
            className="
              pointer-events-auto mt-16
              md:mt-0
            "
          >
            {/* If You Label */}
            <div
              className="
                mb-3 flex items-center gap-2
                text-[15px] font-normal

                md:mb-4
                md:text-[clamp(12px,1.15vw,17px)]
              "
            >
              <span><TextSlot slot="home.DontChoose.span.6" fallback={"If You"} /></span>

              <span
                className="
                  h-px w-[40px]
                  bg-white/70
                  md:w-[60px]
                "
              />
            </div>

            {/* Content Boxes */}
            <div
              className="
                flex flex-col gap-[18px]
                md:gap-[26px]
              "
            >
              {/* First Box */}
              <div
                className="
                  rounded-[6px]
                  border border-white/60
                  bg-transparent
                  px-[9px] py-3

                  md:rounded-[7px]
                  md:px-3 md:py-[10px]
                "
              >
                <p
                  className="
                    text-[15px]
                    font-normal capitalize
                    leading-[1.5]

                    md:text-[clamp(12px,1.3vw,19px)]
                    md:leading-[1.4]
                  "
                ><TextSlot slot="home.DontChoose.p.7" fallback={"Want copied designs, recycled strategies, and campaigns that disappear before they impact."} /></p>
              </div>

              {/* Second Box */}
              <div
                className="
                  rounded-[6px]
                  border border-white/60
                  bg-transparent
                  px-[9px] py-3

                  md:rounded-[7px]
                  md:px-3 md:py-[10px]
                "
              >
                <p
                  className="
                    text-[15px]
                    font-normal capitalize
                    leading-[1.5]

                    md:text-[clamp(12px,1.3vw,19px)]
                    md:leading-[1.4]
                  "
                ><TextSlot slot="home.DontChoose.p.8" fallback={"If you are looking for random posts with zero purpose, meaningless data in reports or marketing that looks good but provides nothing."} /></p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
