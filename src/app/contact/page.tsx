import MediaImage from "@/components/ui/MediaImage";
import ContactForm from "@/components/forms/ContactForm";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, managedPageMeta } from "@/lib/seo";
export async function generateMetadata() { return managedPageMeta('/contact'); }
export default function Page() {
  return (
    <section className="mx-auto max-w-5xl px-6 pb-16 pt-36">
      <JsonLd data={breadcrumbSchema(["Contact", "/contact"])} />
      <h1 className="text-center text-4xl font-bold md:text-5xl">
        Expert Help
        <span className="block text-black/50">Whenever you need</span>
      </h1>
      <p className="mx-auto mt-6 max-w-lg text-center text-black/60">Your success is our mission—expert support, tailored solutions, and real results. Let’s talk.</p>
      <div className="mt-12 grid gap-8 md:grid-cols-[3fr_2fr]">
        <div className="rounded-3xl border border-black/20 p-6">
          <h2 className="mb-4 text-2xl font-semibold">Get in Touch</h2>
          <ContactForm />
        </div>
        <div><MediaImage src="/tc/contact-support.webp" alt="" className="mb-8 mx-auto aspect-[1.5] w-full rounded-3xl border-4 border-white object-contain"/>
        <dl className="space-y-5 self-center">
          {[
            ["Email", "tracecrate006@gmail.com"],
            ["Phone", "+91 658975-6987"],
            ["Location", "Barasat"],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="font-bold">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl></div>
      </div>
    </section>
  );
}
