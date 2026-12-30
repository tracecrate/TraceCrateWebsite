import { getSiteContent, initialContent } from "@/lib/siteContent";

/** Plain CMS text resolved on the server. React escapes all output. */
export default async function TextSlot({ slot, fallback }: { slot: string; fallback: string }) {
  const { text } = await getSiteContent();
  const value = text?.[slot]?.value;
  // Older CMS records may contain empty heading fragments. Keep headings meaningful.
  return <>{initialContent.text[slot]?.heading && !value?.trim() ? fallback : value ?? fallback}</>;
}
