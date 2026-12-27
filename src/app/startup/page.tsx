import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StartupResults } from "@/components/StartupResults";
import { StructuredData } from "@/components/StructuredData";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Startup",
  description: "India and global startup, venture, innovation, and emerging-company news.",
  alternates: { canonical: "/startup" },
  openGraph: {
    title: "Startup News | Inkbyte",
    description: "India and global startup news.",
    images: ["/og-image.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Startup News | Inkbyte",
    description: "India and global startup news.",
    images: ["/og-image.svg"],
  },
};

export default function StartupPage() {
  const pageUrl = `${siteConfig.url}/startup`;
  return (
    <>
      <StructuredData
        pageUrl={pageUrl}
        title="Startup"
        description="India and global startup news."
        category="startup"
      />
      <Header />
      <StartupResults />
      <Footer />
    </>
  );
}
