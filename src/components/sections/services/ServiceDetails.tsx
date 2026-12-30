
import MediaImage from "@/components/ui/MediaImage";
import Reveal from "@/components/ui/Reveal";
import Tag from "@/components/ui/Tag";
export function ServiceFeatures({
  items,
  kind,
}: {
  kind: string;
  items: string[][];
}) {
  return (
    <section
      id="service-list"
      className="scroll-mt-28 mx-auto max-w-6xl space-y-6 px-6 py-12"
    >
      {items.map(([title, text, ...points], index) => (
        <Reveal key={title}>
          <article className="grid gap-6 rounded-2xl bg-white p-5 md:grid-cols-2">
            <MediaImage
              alt=""
              className={`w-full h-72 rounded-2xl object-cover ${index % 2 ? "md:order-last" : ""}`}
              src={
                "/tc/services/" +
                (index === 0
                  ? kind === "seo"
                    ? "search.webp"
                    : "development.webp"
                  : index === 1
                    ? "marketing.webp"
                    : "results.webp")
              }
            />
            <div>
              <h2 className="text-2xl font-bold">{title}</h2>
              <p className="my-3 text-sm text-black/60">{text}</p>
              <ul className="space-y-2 text-sm font-semibold">
                {points.map((p) => (
                  <li key={p}>✔ {p}</li>
                ))}
              </ul>
            </div>
          </article>
        </Reveal>
      ))}
    </section>
  );
}

export function ValueSteps({
  title,
  items,
}: {
  title: string;
  items: string[][];
}) {
  return (
    <section className="mx-auto max-w-4xl px-6 py-16 text-center">
      <Tag>Our Process</Tag>
      <h2 className="my-8 text-3xl font-bold">
        {title} <span className="text-black/50">your business</span>
      </h2>
      <ol className="grid gap-5 text-left md:grid-cols-2">
        {items.map(([t, d], i) => (
          <li
            key={t}
            className="rounded-xl bg-white p-5 md:even:translate-y-10"
          >
            <h3 className="font-bold">
              0{i + 1} {t}
            </h3>
            <p className="mt-2 text-sm text-black/60">{d}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
