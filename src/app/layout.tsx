import "@fontsource-variable/montserrat";
import "@fontsource-variable/roboto-mono";
import "@fontsource-variable/inter";
import type { Metadata } from "next";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ContactModal from "@/components/forms/ContactModal";
import ToastProvider from "@/components/ui/ToastProvider";

import JsonLd from "@/components/seo/JsonLd";
import { SITE_NAME, SITE_URL, organizationSchema } from "@/lib/seo";
import "./globals.css";
import SiteContentProvider from "@/components/ui/SiteContentProvider";
import { getSiteContent } from "@/lib/siteContent";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  // Indexing defaults to allowed; route metadata can explicitly noindex.
  title: "TraceCrate | Digital Marketing Agency in Kolkata",
  description: "We build what people remember.",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="overflow-x-hidden bg-paper font-sans text-black">
        <JsonLd data={organizationSchema} />
        <noscript><style>{".tc-reveal{opacity:1!important;transform:none!important;translate:none!important}"}</style></noscript>

        <SiteContentProvider content={await getSiteContent()}>
        <Navbar />

        {/* Headings belong to the individual page content, not the shared shell. */}
        <main>{children}</main>

        <Footer />

        <ContactModal />

        <ToastProvider />
        </SiteContentProvider>
      </body>
    </html>
  );
}
