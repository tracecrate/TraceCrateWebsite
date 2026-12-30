"use client";

import { useState, type ImgHTMLAttributes } from "react";
import { useSiteContent } from "./SiteContentProvider";
import type { Slot } from "@/lib/siteContent";

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt"> & {
  src?: string | null;
  alt?: string;
  fallback?: string;
  fill?: boolean;
  priority?: boolean;
};

type Resolved = { url: string; alt: string; title?: string };

function resolveSlot(images: Record<string, Slot>, path?: string | null) {
  return path ? images[path] || images[path.replace(/\.webp$/i, ".png")] : undefined;
}

function slotImage(slot: Slot): Resolved {
  return { url: slot.url, alt: slot.decorative ? "" : slot.alt, title: slot.title?.trim() || undefined };
}

/** Actual image, accessible alt and optional native hover title stay together.
 * Fixed design slots use admin-managed metadata; record images use their own
 * fields. When an upload fails, the placeholder uses its own metadata. */
export default function MediaImage({
  src, alt = "", title, fallback = "/tc/blog/placeholder.webp", fill, priority,
  className, style, loading, fetchPriority, onError, ...props
}: Props) {
  const { images } = useSiteContent();
  const slot = resolveSlot(images, src);
  const backupSlot = resolveSlot(images, fallback);
  const backup = backupSlot ? slotImage(backupSlot) : undefined;
  const primary: Resolved = slot ? slotImage(slot)
    : src ? { url: src, alt, title: title?.trim() || undefined }
    : backup || { url: "", alt: "" };
  const [failed, setFailed] = useState<{ key: string; stage: "primary" | "backup" }>();
  const key = JSON.stringify([primary.url, backup?.url]);
  const stage = failed?.key === key ? failed.stage : undefined;
  const hasBackup = !!backup?.url && backup.url !== primary.url;
  const useBackup = !!stage && hasBackup;
  const image = useBackup ? backup! : primary;
  const classes = (fill ? "absolute inset-0 size-full " : "") + (className || "");

  if (!image.url) return <span aria-hidden="true" className={classes + " grid place-items-center bg-neutral-200 text-neutral-500"} style={style}>Image</span>;

  const hide = stage === "backup" || (stage === "primary" && !hasBackup);
  return <img
    {...props}
    src={image.url}
    alt={image.alt}
    title={image.title}
    className={classes}
    style={hide ? { ...style, visibility: "hidden" } : style}
    loading={priority ? "eager" : loading || "lazy"}
    decoding={priority ? "sync" : "async"}
    fetchPriority={priority ? "high" : fetchPriority}
    onError={event => {
      setFailed({ key, stage: useBackup ? "backup" : "primary" });
      onError?.(event);
    }}
  />;
}
