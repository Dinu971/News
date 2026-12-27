import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { HighlightsComingSoon } from "@/components/HighlightsComingSoon";

export const metadata: Metadata = {
  title: "Highlights — Coming Soon | Inkbyte",
  description: "Curated deep-dive summaries and standout stories.",
  alternates: { canonical: "/highlights" },
  robots: { index: false, follow: true },
  openGraph: {
    title: "Highlights — Coming Soon | Inkbyte",
    description: "Curated deep-dive summaries and standout global stories.",
    images: ["/og-image.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Highlights — Coming Soon | Inkbyte",
    description: "Curated deep-dive summaries and standout global stories.",
    images: ["/og-image.svg"],
  },
};

export default function HighlightsPage() {
  return (
    <>
      <Header />
      <HighlightsComingSoon />
      <Footer />
    </>
  );
}
