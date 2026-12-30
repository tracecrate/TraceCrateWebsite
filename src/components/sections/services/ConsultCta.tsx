
import TextSlot from "@/components/ui/TextSlot";
import Link from "next/link";

export function ConsultCta({ showIntro = true }: { showIntro?: boolean }) {
  return (
    <section className={` bg-[#f5f5f5] text-center text-black`}>
      <div className="mx-auto max-w-[1440px] px-[7.5%] py-10 md:py-[min(5vw,72px)]">
        {showIntro && (
          <div className="mx-auto mb-12 max-w-4xl">
            <h2 className="text-2xl font-bold md:text-3xl"><TextSlot slot="services.ConsultCta.h2.1" fallback={"Take your brand to the next level with us"} /></h2>
            <p className="mt-5 leading-relaxed"><TextSlot slot="services.ConsultCta.p.2" fallback={"In this ever-evolving market, don’t let your competitors claim your digital space. Trust Tracecrate,"} />{" "}
              <span className="text-[#159a9b]"><TextSlot slot="services.ConsultCta.span.4" fallback={"a premier digital marketing agency"} /></span><TextSlot slot="services.ConsultCta.p.3" fallback={", to unlock consistent and scalable brand growth. Book an appointment today and let’s grow your brand together."} /></p>
          </div>
        )}

        <div className="relative isolate overflow-hidden rounded-[22px] bg-black px-5 pb-16 pt-9 text-white md:rounded-[min(2.36vw,34px)] md:px-0 md:pb-[min(8vw,115px)] md:pt-[min(4.45vw,64px)]">
          <h2 className="relative z-10 text-[clamp(20px,5.4vw,28px)] font-bold leading-[1.3] md:text-[min(2.5vw,36px)] md:leading-[1.5]"><TextSlot slot="services.ConsultCta.h2.5" fallback={"If You’re Facing Difficulties In Promoting"} />{" "}
            <br className="hidden md:block" /><TextSlot slot="services.ConsultCta.h2.6" fallback={"Your Brand Online,"} /></h2>
          <p className="relative z-10 mx-auto mt-4 max-w-[46ch] text-[14px] italic font-normal leading-[1.55] text-[#ddd] md:mt-[min(1.04vw,15px)] md:max-w-none md:text-[clamp(12px,1.32vw,19px)] md:leading-[1.45]"><TextSlot slot="services.ConsultCta.p.7" fallback={"we are here to serve you as one of the"} />{" "}
            <span className="text-[#28aaa8]"><TextSlot slot="services.ConsultCta.span.10" fallback={"best digital marketing companies in Kolkata."} /></span>{" "}
            <br className="hidden md:block" /><TextSlot slot="services.ConsultCta.p.8" fallback={"Partner with Trace Crate on your transformative digital journey,"} />{" "}
            <br className="hidden md:block" /><TextSlot slot="services.ConsultCta.p.9" fallback={"and let’s achieve outstanding results together."} /></p>

          <Link
            href="/contact"
            className="group relative z-10 mx-auto mt-7 flex h-11 w-fit items-center gap-2 rounded-full bg-white pl-4 pr-1 text-[13px] font-semibold leading-none text-black shadow-[0_4px_10px_#0006] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#27b4b0] md:mt-[min(2.78vw,40px)] md:h-[clamp(34px,3.33vw,48px)] md:gap-[min(0.69vw,10px)] md:pl-[min(1.04vw,15px)] md:pr-[min(0.42vw,6px)] md:text-[clamp(11px,1.11vw,16px)]"
          >
            Book Consultation
            <span className="grid aspect-square h-[76%] place-items-center rounded-full bg-[#1ab3b2]">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="w-[68%] text-white transition-transform group-hover:-translate-y-px group-hover:translate-x-px"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 19 19 5M6 5h13v13" />
              </svg>
            </span>
          </Link>

          <svg
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-[3.5%] block w-[93%] select-none"
            viewBox="0 0 1000 100"
          >
            <defs>
              <linearGradient
                id="consult-word-fade"
                x1="0"
                y1="0"
                x2="0"
                y2="100"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#000" />
                <stop offset=".42" stopColor="#444" />
                <stop offset=".85" stopColor="#f7f7f7" />
                <stop offset="1" stopColor="#fff" />
              </linearGradient>
            </defs>
            <text
              x="0"
              y="105"
              textLength="1000"
              lengthAdjust="spacingAndGlyphs"
              fontSize="150"
              fontWeight="700"
              fill="url(#consult-word-fade)"
            >
              TRACECRATE
            </text>
          </svg>
        </div>
      </div>
    </section>
  );
}
