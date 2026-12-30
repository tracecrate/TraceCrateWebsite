import { managedPageMeta, breadcrumbSchema } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import { pages } from "@/content/info";
import { notFound } from "next/navigation";
import Button from "@/components/ui/Button";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(pages).map((info) => ({ info }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ info: string }>;
}) {
  const { info } = await params;
  if (!Object.hasOwn(pages, info)) {
    return { robots: { index: false, follow: false } };
  }
  return managedPageMeta("/" + info);
}

export default async function InfoPage({
  params,
}: {
  params: Promise<{ info: string }>;
}) {
  const { info } = await params;
  if (!Object.hasOwn(pages, info)) notFound();

  const [title, heading, text, cta] = pages[info as keyof typeof pages];
  const crumbLabel =
    info === "privacy-policy" || info === "terms-of-service" ? heading : title;

  return (
    <>
    <section className="mx-auto max-w-4xl px-6 py-44 text-center">
      <JsonLd data={breadcrumbSchema([crumbLabel, "/" + info])} />
      <p className="font-bold text-teal-700">{title}</p>
      <h1 className="my-8 text-4xl font-bold md:text-6xl">{heading}</h1>
      <p className="mx-auto mb-10 max-w-xl leading-7">{text}</p>
      <Button href="/contact">{cta} ↗</Button>
    </section>
    </>
  );
}