"use client";

import { useEffect, useState } from "react";
import { fetchNews, type NewsArticle as ApiArticle } from "@/lib/api";
import type { NewsArticle } from "@/data/mockNews";
import { HeroBento } from "@/components/HeroBento";
import { InTheLoopTicker } from "@/components/InTheLoopTicker";
import { LatestNewsCarousel } from "@/components/LatestNewsCarousel";
import { PopularStoryDarkSection } from "@/components/PopularStoryDarkSection";
import { HighlightSection } from "@/components/HighlightSection";
import { PopularTopics } from "@/components/PopularTopics";
import { NewsletterCTA } from "@/components/NewsletterCTA";
import { Footer } from "@/components/Footer";

function normalizeArticle(article: ApiArticle): NewsArticle {
  return {
    id: article.id,
    title: article.title,
    description: article.description || article.summary,
    summary: article.summary,
    key_points: article.key_points,
    sector_impact: article.sector_impact,
    imageUrl: article.image_url || "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1200&q=85",
    sourceName: article.source_name,
    sourceUrl: article.source_url,
    category: article.category,
    publishedAt: article.published_at,
  };
}

export function LiveHomepage() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const load = async () => {
      setLoading(true);
      const live = await fetchNews({ limit: 60 });
      if (!active) return;
      setArticles(live.map(normalizeArticle));
      setLoading(false);
    };
    load();
    const interval = window.setInterval(load, 180000);
    const onFocus = () => load();
    window.addEventListener("focus", onFocus);
    return () => {
      active = false;
      window.clearInterval(interval);
      window.removeEventListener("focus", onFocus);
    };
  }, []);

  if (loading) {
    return (
      <>
        <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
          <div className="grid h-[420px] grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="animate-pulse rounded-3xl bg-[#EEEEEE] lg:col-span-7" />
            <div className="animate-pulse rounded-3xl bg-[#EEEEEE] lg:col-span-5" />
          </div>
        </div>
        <InTheLoopTicker articles={[]} />
      </>
    );
  }

  return (
    <>
      <HeroBento articles={articles.slice(0, 5)} />
      <InTheLoopTicker articles={articles} />
      {articles.length ? (
        <>
          <LatestNewsCarousel articles={articles.slice(0, 8)} />
          <PopularStoryDarkSection articles={[articles[5] || articles[0], articles[6] || articles[1], articles[7] || articles[2]].filter(Boolean)} />
          <HighlightSection articles={articles.slice(0, 5)} />
        </>
      ) : (
        <section className="mx-auto max-w-[1400px] px-5 py-16 text-center text-sm text-muted lg:px-10">
          Live news is temporarily unavailable. Please retry shortly.
        </section>
      )}
      <PopularTopics />
      <NewsletterCTA />
      <Footer />
    </>
  );
}
