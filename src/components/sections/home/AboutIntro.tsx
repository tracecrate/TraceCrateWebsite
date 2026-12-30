
import TextSlot from "@/components/ui/TextSlot";

import MediaImage from "@/components/ui/MediaImage";
import Reveal from "@/components/ui/Reveal";
import { deserves } from "@/content/site";
function Row({
  kicker,
  title,
  children,
}: {
  kicker: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-8 pb-16 md:pb-[180px] md:grid-cols-[1fr_2fr]">
      <div>
        <p className="font-mono text-xs">{kicker}</p>
        <h2 className="text-3xl font-extrabold md:text-[48px]">{title}</h2>
      </div>
      <Reveal className="space-y-5 text-lg font-bold md:text-[clamp(22px,2.3vw,32px)]">{children}</Reveal>
    </div>
  );
}
export default function AboutIntro() {
  return (
    <section
      id="about"
      className="mx-auto max-w-[1440px] px-[8.3%] py-16 md:pt-[60px]"
    >
      <Row kicker="This is not" title="About Us">
        <p><TextSlot slot="home.AboutIntro.p.1" fallback={"We won’t impress you with oversized claims, a polished gallery of past wins, or a list of prestigious clients."} /></p>
        <p className="text-black/30"><TextSlot slot="home.AboutIntro.p.2" fallback={"Every agency has those exaggerated things."} /><br /><TextSlot slot="home.AboutIntro.p.3" fallback={"That’s not what you are searching for."} /></p>
      </Row>
      <Row kicker="About what you need to know" title="About You">
        <p><TextSlot slot="home.AboutIntro.p.4" fallback={"Your brand doesn’t need random campaigns and recycled strategies provided by other agencies."} /></p>
        <p className="text-black/30"><TextSlot slot="home.AboutIntro.p.5" fallback={"Your brand deserves :"} /></p>
        <ul className="space-y-5">
          {deserves.map((d, i) => (
            <li
              key={d}
              className="group flex items-center gap-4 text-base md:text-[clamp(18px,1.9vw,27px)] text-black/50 transition hover:text-black"
            >
              <span className="grid h-9 w-9 md:h-14 md:w-14 shrink-0 place-items-center rounded-full bg-black text-white transition group-hover:scale-110">
                <MediaImage src={`/tc/d${i}.webp`} alt="" className="h-5 w-5" />
              </span>
              {d}
            </li>
          ))}
        </ul>
      </Row>
    </section>
  );
}
