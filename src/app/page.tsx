import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { HeroBento } from "@/components/HeroBento";
import { InTheLoopTicker } from "@/components/InTheLoopTicker";
import { LatestNewsCarousel } from "@/components/LatestNewsCarousel";
import { PopularStoryDarkSection } from "@/components/PopularStoryDarkSection";
import { HighlightSection } from "@/components/HighlightSection";
import { NewsletterCTA } from "@/components/NewsletterCTA";
import { Footer } from "@/components/Footer";
import { PopularTopics } from "@/components/PopularTopics";
import { mockNews } from "@/data/mockNews";

export const metadata: Metadata = {
  title: "Global News",
  description: "Find the global news stories that matter across world events, business, lifestyle, and highlights.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Inkbyte — Global News",
    description: "Find the global news stories that matter across world events, business, lifestyle, and highlights.",
    images: ["/og-image.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Inkbyte — Global News",
    description: "Find the global news stories that matter across world events, business, lifestyle, and highlights.",
    images: ["/og-image.svg"],
  },
};

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="flex flex-col gap-6">
        <section className="relative overflow-hidden bg-hero-line-grid px-5 pb-5 pt-6 text-center lg:px-10">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,#ffffff_92%)]" />
          <div className="relative">
          <h1 className="mx-auto w-full max-w-none text-2xl font-bold tracking-tight text-ink sm:text-3xl md:text-4xl lg:whitespace-nowrap lg:text-[42px] xl:text-[46px]">
            Find News that Meet With Your Needs
          </h1>
          </div>
          <HeroBento articles={mockNews.slice(0, 5)} />
        </section>
        <InTheLoopTicker />
        <LatestNewsCarousel articles={mockNews.slice(1, 7)} />
        <PopularStoryDarkSection articles={[mockNews[6], mockNews[5], mockNews[4], mockNews[2]]} />
        <HighlightSection articles={[mockNews[2], mockNews[3], mockNews[4], mockNews[5], mockNews[7]]} />
        <PopularTopics />
        <NewsletterCTA />
        <Footer />
      </main>
    </>
  );
}
