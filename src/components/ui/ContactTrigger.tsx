"use client";
import type { ReactNode } from "react";

/** Only the click handler needs to run in the browser. */
export default function ContactTrigger({className, children}: {className?: string; children: ReactNode}) {
  return <button type="button" className={className} onClick={() => window.dispatchEvent(new Event("open-contact-modal"))}>{children}</button>;
}
