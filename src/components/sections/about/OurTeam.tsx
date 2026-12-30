import type { Member } from "@/lib/contentTypes";
import MediaImage from "@/components/ui/MediaImage";
export default function OurTeam({ team }: { team: Member[] }) {
  if (!team.length) return null;
  return (
    <section
      id="our-team"
      className={`
        
        relative w-full overflow-hidden
        bg-black text-white

        pt-[60px]
        pb-[30px]

        md:pt-[65px]
        md:pb-[100px]

        lg:pt-[75px]
        lg:pb-[165px]
      `}
    >
      <div
        className="
          mx-auto w-full max-w-[1440px]

          px-[8.5%]

          md:px-[7.5%]
          xl:px-[108px]
        "
      >
        {/* =====================================
            SECTION HEADER
        ===================================== */}

        <div className="text-center">
          {/* Team Badge */}

          <span
            className="
              inline-flex items-center
              justify-center gap-[8px]

              rounded-full
              border border-[#D9D9D9]
              bg-white

              px-[16px] py-[5px]

              font-mono
              text-[11px]
              font-semibold
              leading-[1.2]
              text-black

              shadow-[inset_0_0_5px_rgba(0,0,0,0.18)]

              md:gap-[10px]
              md:px-[22px]
              md:py-[7px]
              md:text-[14px]

              lg:px-[25px]
              lg:text-[16px]
            "
          >
            <span
              aria-hidden="true"
              className="
                h-[7px] w-[7px]
                rotate-45 bg-black

                md:h-[9px] md:w-[9px]
                lg:h-[10px] lg:w-[10px]
              "
            />
            Team
          </span>

          {/* Main Heading */}

          <h2
            className="
              mt-[10px]

              text-[clamp(30px,8vw,38px)]
              font-semibold
              leading-[1.15]
              tracking-[-0.025em]

              md:mt-[12px]
              md:text-[clamp(42px,4.45vw,64px)]
            "
          >
            Our Team
          </h2>

          {/* Subtitle */}

          <p
            className="
              mx-auto mt-[8px]
              max-w-[290px]

              text-[clamp(13px,3.6vw,16px)]
              font-normal
              leading-[1.45]
              text-[#C9C9C9]

              md:mt-[10px]
              md:max-w-[390px]
              md:text-[clamp(15px,1.39vw,20px)]
            "
          >
            Meet the creative minds behind our
            <br />
            success
          </p>
        </div>

        {/* =====================================
            TEAM DESCRIPTION
        ===================================== */}

        <p
          className="
            mx-auto mt-[30px]
            w-full max-w-[1224px]

            text-left
            text-[clamp(14px,3.9vw,17px)]
            font-normal
            leading-[1.5]
            text-[#F3F3F3]

            md:mt-[65px]
            md:text-center
            md:text-[clamp(16px,1.67vw,24px)]
            md:leading-[1.5]

            lg:mt-[90px]
            xl:mt-[100px]
          "
        >
          Our team consists of expert{" "}
          <span className="text-[#1AB3B2]">professionals</span> in crafting
          tailored strategies for online success with{" "}
          <span className="text-[#1AB3B2]">
            reach, engagement, and investment return for your business.
          </span>{" "}
          From startups to established brands, we deliver smart digital
          marketing strategies to make their business valuable and unforgettable
          in the virtual world.
        </p>

        {/* =====================================
            TEAM MEMBERS GRID
        ===================================== */}

        <div
          className="
            mx-auto mt-[44px]

            grid w-full
            max-w-[1136px]
            grid-cols-1

            gap-[6px]

            overflow-hidden
            rounded-[20px]

            md:mt-[40px]
            md:grid-cols-3
            md:gap-[8px]
            md:rounded-[25px]

            lg:mt-[45px]
            lg:gap-[10px]
            lg:rounded-[32px]
          "
        >
          {team.map((member, index) => (
            <article
              key={member.uuid}
              className={`
                group relative
                min-w-0 overflow-hidden

                rounded-[4px]
                bg-white

                p-[6px]

                text-left text-black

                md:p-[7px]
                lg:p-[9px]

                block
              `}
            >
              {/* =====================================
                  PROFILE IMAGE
              ===================================== */}

              <div
                className={`
                  relative w-full
                  overflow-hidden

                  bg-[#FFDA00]

                  rounded-[4px]

                  ${index === 1 ? "aspect-[1.05/1]" : "aspect-[1.15/1]"}

                  md:aspect-[1.15/1]

                  ${
                    index === 0
                      ? "rounded-t-[15px] md:rounded-tr-[4px] md:rounded-tl-[20px] lg:rounded-tl-[24px]"
                      : ""
                  }

                  ${
                    index === 2
                      ? "md:rounded-tr-[20px] lg:rounded-tr-[24px]"
                      : ""
                  }
                `}
              >
                {/* Avatar */}

                <div
                  className={`
                    absolute inset-x-0 bottom-0
                    mx-auto w-full

                    ${index === 0 ? "h-[72%] md:h-[82%]" : "h-[82%] md:h-[80%]"}
                  `}
                >
                  <MediaImage
                    src={member.image_url}
                    alt={member.image_alt ?? member.name} title={member.image_title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    fallback="/tc/profile.webp"
                  />
                </div>
              </div>

              {/* =====================================
                  MEMBER INFORMATION
              ===================================== */}

              <div
                className="
                  px-[20px]
                  pb-[7px]
                  pt-[10px]

                  md:px-[12px]
                  md:pb-[6px]
                  md:pt-[8px]

                  lg:px-[20px]
                  lg:pb-[8px]
                  lg:pt-[10px]
                "
              >
                {/* Member Name */}

                <h3
                  className="
                    text-[16px]
                    font-medium
                    leading-[1.2]
                    text-black

                    md:text-[clamp(14px,1.25vw,18px)]
                  "
                >
                  {member.name}
                </h3>

                {/* Member Designation */}

                <p
                  className="
                    mt-[3px]

                    text-[12px]
                    font-normal
                    leading-[1.2]
                    text-[#888888]

                    md:text-[clamp(11px,1.04vw,15px)]
                  "
                >
                  {member.designation}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
