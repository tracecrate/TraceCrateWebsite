
import {getStory} from "@/lib/api";
import TextSlot from "@/components/ui/TextSlot";

import MediaImage from "@/components/ui/MediaImage";


import Reveal from "@/components/ui/Reveal";

// Replace empty src values when your images are ready.
const storyImages = [
  {
    id: 1,
    src: "/tc/story-1.webp",
    alt: "TraceCrate creative team",
  },
  {
    id: 2,
    src: "/tc/story-2.webp",
    alt: "TraceCrate digital marketing workspace",
  },
  {
    id: 3,
    src: "/tc/story-3.webp",
    alt: "TraceCrate strategy discussion",
  },
  {
    id: 4,
    src: "/tc/story-4.webp",
    alt: "TraceCrate brand development",
  },
];

export default async function OurStory() {
  const photos=(await getStory())?.data?.images;
  return (
    <section
      id="our-story"
      className={`
        
        relative w-full overflow-hidden
        bg-[#F6F6F6] text-black
      `}
    >
      <div
        className="
          mx-auto w-full tc-frame

          px-[8.5%]
          pt-[48px]
          pb-[45px]

          md:px-[7.5%]
          md:pt-[64px]
          md:pb-[80px]

          lg:pt-[80px]
          lg:pb-14

          xl:px-[108px]
          xl:pt-16
          xl:pb-16
        "
      >
        {/* =====================================
            HEADER AND DESCRIPTION
        ===================================== */}

        <div
          className="
            grid grid-cols-1
            items-start
            gap-[24px]

            md:grid-cols-[39.5%_60.5%]
            md:gap-0
          "
        >
          {/* LEFT SIDE */}

          <Reveal from="-translate-x-10">
            <div className="w-full">
              {/* Brand Label */}

              <p
                className="
                  text-[13px]
                  font-bold uppercase
                  leading-[1.2]
                  tracking-[-0.02em]

                  md:text-[16px]
                  lg:text-[20px]
                  xl:text-[24px]
                "
              ><TextSlot slot="about.OurStory.p.1" fallback={"Tracecrate"} /></p>

              {/* Main Heading */}

              <h2
                className="
                  mt-[12px]

                  text-[clamp(30px,7.5vw,40px)]
                  font-semibold
                  leading-[1.2]
                  tracking-[-0.025em]

                  md:mt-[22px]
                  md:text-[40px]

                  lg:mt-[30px]
                  lg:text-[50px]

                  xl:mt-[36px]
                  xl:text-[60px]
                "
              ><TextSlot slot="about.OurStory.h2.2" fallback={"Our Story"} /></h2>
            </div>
          </Reveal>

          {/* RIGHT SIDE */}

          <Reveal from="translate-x-10">
            <div
              className="
                w-full
                md:pr-[3%]
                lg:pr-[5%]
                xl:pr-[6%]
              "
            >
              <p
                className="
                  text-[clamp(14px,3.85vw,17px)]
                  font-normal
                  leading-[1.45]
                  text-[#252525]

                  md:text-[15px]
                  md:leading-[1.5]

                  lg:text-[18px]

                  xl:text-[20px]
                  xl:leading-[1.5]
                "
              >
                As a{" "}
                <span
                  className="
                    font-medium
                    text-[#1AB3B2]
                  "
                ><TextSlot slot="about.OurStory.span.4" fallback={"leading digital marketing agency in Kolkata"} /></span><TextSlot slot="about.OurStory.p.3" fallback={", Trace crate has great experience in transforming blank pages into creative and everlasting impressions for the minds of audiences. Our team loves to work with trends, data, demand, and viral content to propel your brand to a new level."} /></p>
            </div>
          </Reveal>
        </div>

        {/* =====================================
            IMAGE GALLERY
        ===================================== */}

        <Reveal from="translate-y-6">
          <div
            className="
              mt-[30px]

              grid w-full
              grid-cols-1
              gap-[10px]

              md:mt-[30px]
              md:aspect-[3.48/1]
              md:grid-cols-[1fr_1.2fr_1.22fr]
              md:grid-rows-2
              md:gap-[8px]

              lg:mt-[36px]
              lg:gap-[10px]

              xl:mt-[40px]
              xl:gap-[12px]
            "
          >
            {storyImages.map((item, index) => (
              <div
                key={item.id}
                className={`
                  group relative
                  w-full min-w-0
                  overflow-hidden

                  bg-[#D9D9D9]

                  ${
                    index === 0
                      ? `
                        aspect-[1.34/1]
                        rounded-t-[10px]

                        md:col-start-1
                        md:row-start-1
                        md:row-span-2
                        md:aspect-auto
                        md:rounded-none
                      `
                      : ""
                  }

                  ${
                    index === 1
                      ? `
                        aspect-[1.34/1]

                        md:col-start-2
                        md:row-start-1
                        md:row-span-2
                        md:aspect-auto
                      `
                      : ""
                  }

                  ${
                    index === 2
                      ? `
                        aspect-[2.25/1]

                        md:col-start-3
                        md:row-start-1
                        md:aspect-auto
                      `
                      : ""
                  }

                  ${
                    index === 3
                      ? `
                        aspect-[2.25/1]
                        rounded-b-[10px]

                        md:col-start-3
                        md:row-start-2
                        md:aspect-auto
                        md:rounded-none
                      `
                      : ""
                  }
                `}
              >
                {/* Actual Image */}

                {item.src ? (
                  <MediaImage
                    src={photos?.["/tc/story-"+item.id+".png"]?.url || item.src}
                    title={photos?.["/tc/story-"+item.id+".png"]?.title||item.alt}
                    alt={photos?.["/tc/story-"+item.id+".png"]?.alt||item.alt}
                    fill
                    sizes="
                      (max-width: 767px) 83vw,
                      (max-width: 1440px) 30vw,
                      430px
                    "
                    className="
                      object-cover
                      object-center

                      transition-transform
                      duration-500
                      ease-out

                      group-hover:scale-[1.04]
                      motion-reduce:transition-none
                    "
                  />
                ) : (
                  /* Figma Image Placeholder */

                  <div
                    className="
                      absolute inset-0

                      flex items-center
                      justify-center

                      bg-[#D9D9D9]
                    "
                  >
                    <span
                      className="
                        text-[14px]
                        font-semibold
                        text-black

                        md:text-[15px]
                        lg:text-[18px]
                        xl:text-[20px]
                      "
                    >
                      Images
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
