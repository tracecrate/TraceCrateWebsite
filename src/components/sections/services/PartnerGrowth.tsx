
import TextSlot from "@/components/ui/TextSlot";

import MediaImage from "@/components/ui/MediaImage";
import Reveal from "@/components/ui/Reveal";

const benefits = [
  "Deliver end-to-end marketing solutions under one roof with extensive expertise, eliminating the need to manage multiple agencies.",
  "Love to work with result-oriented strategies backed by research, competitor analysis, and user insights to drive traffic, generate leads, and maximize ROI.",
  "Create customised strategies tailored to each business’s goals, budget, and target customers because one-size-fits-all solutions rarely deliver the best results.",
  "Execute every plan by blending high-impact creativity with data insights to build visually powerful, and performance-driven brands.",
  "Have a team of experienced and passionate members who work together to stay ahead of algorithm changes and industry trends.",
  "Keep our partners informed with easy-to-understand reports, regular strategy updates, and transparent results.",
  "Offer value-focused pricing across all services to ensure maximum ROI, maintaining premium quality standards.",
  "Prioritise the use of state-of-the-art technological tools and the latest strategies for optimal outcomes.",
];

function BenefitList({ items }: { items: string[] }) {
  return (
    <ul className="m-0 grid list-none gap-y-6 p-0 text-[clamp(14px,3.8vw,17px)] font-normal leading-[1.33] text-[#222] md:gap-y-[min(1.65vw,24px)] md:text-[clamp(13px,1.04vw,15px)] md:leading-[1.24]">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-[0.9em]">
          <svg
            aria-hidden="true"
            viewBox="0 0 12 14"
            className="mt-[0.24em] h-[0.8em] w-[0.72em] shrink-0 fill-black"
          >
            <path d="M0 2Q0 0 2 1L11 6Q13 7 11 8L2 13Q0 14 0 12Z" />
          </svg>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function PartnerGrowth() {
  return (
    <section
      aria-labelledby="partner-growth-title"
      className="overflow-hidden bg-[#f5f5f5] text-black"
    >
      <div
        className="
          mx-auto grid max-w-[1440px] grid-cols-1 gap-y-5
          px-[8%] pb-12 pt-9
          md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]
          md:gap-x-[10.65%] md:gap-y-0
          md:pl-[min(10.42vw,150px)] md:pr-[min(7.92vw,114px)]
          md:pb-[min(6.5vw,94px)] md:pt-[min(4.17vw,60px)]
        "
      >
        <div className="min-w-0 md:col-start-1 md:row-start-1 md:pb-[min(3.5vw,50px)]">
          <Reveal>
            <div className="md:pt-[min(0.55vw,8px)]">
              <p className="w-fit bg-gradient-to-r from-[#1ab3b2] to-[#0d6060] bg-clip-text text-[clamp(20px,6vw,32px)] font-extrabold leading-[1.2] text-transparent md:text-[min(2.78vw,40px)]"><TextSlot slot="services.PartnerGrowth.p.1" fallback={"( Why We Are The Best )"} /></p>
              <h2
                id="partner-growth-title"
                className="mt-3 text-[clamp(21px,5.65vw,32px)] font-extrabold leading-[1.2] md:mt-[min(2vw,29px)] md:w-[114%] md:text-[min(2.78vw,40px)]"
              ><TextSlot slot="services.PartnerGrowth.h2.2" fallback={"We win when our partners win"} /></h2>
              <p className="mb-4 mt-5 text-[clamp(14px,3.8vw,17px)] font-medium leading-[1.44] md:my-[min(1.38vw,20px)] md:max-w-[88%] md:text-[clamp(14px,1.25vw,18px)]"><TextSlot slot="services.PartnerGrowth.p.3" fallback={"Tracecrate, a digital marketing game changer, doesn’t just deliver services; it drives measurable and sustainable growth for your company. Many business authorities have trusted us because we:"} /></p>
              <BenefitList items={benefits.slice(0, 4)} />
            </div>
          </Reveal>
        </div>

        <div className="min-w-0 md:col-start-2 md:row-start-1">
          <Reveal>
            <MediaImage
              src="/tc/services/marketing.webp"
              alt="Marketing Solutions — event, concept, design"
              loading="lazy"
              className="block aspect-[114/66] w-full rounded-[14px] bg-black object-cover object-center md:aspect-[277/352] md:rounded-[16px]"
            />
          </Reveal>
        </div>

        <div className="min-w-0 md:col-start-2 md:row-start-2 md:self-center md:py-6 md:pl-[1.5%]">
          <Reveal>
            <BenefitList items={benefits.slice(4)} />
          </Reveal>
        </div>

        <div className="min-w-0 md:col-start-1 md:row-start-2">
          <Reveal>
            <MediaImage
              src="/tc/services/results.webp"
              alt="Result Oriented chalkboard with marketing performance icons"
              loading="lazy"
              className="block aspect-[114/78] w-full rounded-[14px] object-cover object-center md:aspect-[277/237] md:rounded-[16px]"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
