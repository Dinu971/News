import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WorldEventsHub } from "@/components/WorldEventsHub";
import type { Metadata } from "next";
import { StructuredData } from "@/components/StructuredData";
import { siteConfig } from "@/config/site";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "World Events",
  description: "Geopolitics, international affairs, climate, and breaking global developments.",
  alternates: { canonical: "/world-events" },
  openGraph: { title: "World Events | Inkbyte", description: "Global developments and international affairs.", images: ["/og-image.svg"] },
  twitter: { card: "summary_large_image", title: "World Events | Inkbyte", description: "Global developments and international affairs.", images: ["/og-image.svg"] },
};

export default function WorldEventsPage() {
  const pageUrl = `${siteConfig.url}/world-events`;
  return (
    <>
      <StructuredData
        pageUrl={pageUrl}
        title="World Events"
        description="Global developments and international affairs."
        category="world-events"
      />
      <Header />
      <Suspense fallback={<main className="mx-auto max-w-[1400px] px-5 py-12 lg:px-10">Loading World Events...</main>}>
        <WorldEventsHub />
      </Suspense>
      <Footer />
    </>
  );
}
