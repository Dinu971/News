"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { fetchNews, type NewsArticle as ApiArticle } from "@/lib/api";
import { mockNews, type NewsArticle } from "@/data/mockNews";
import { NewsCard } from "@/components/NewsCard";

const topics = ["AI", "India", "Startups", "Markets", "Energy", "Budget", "FinTech", "Defence", "Climate", "Tech", "Space", "Economy", "Crypto", "Health", "EV", "Trade", "Gold", "Jobs"];

function normalizeArticle(article: ApiArticle): NewsArticle {
  return {
    id: article.id,
    title: article.title,
    description: article.description || article.summary,
    summary: article.summary,
    key_points: article.key_points,
    sector_impact: article.sector_impact,
    imageUrl: article.image_url || "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1000&q=85",
    sourceName: article.source_name,
    sourceUrl: article.source_url,
    category: article.category,
    publishedAt: article.published_at,
  };
}

export function TopicsResults() {
  const searchParams = useSearchParams();
  const tag = (searchParams.get("tag") || "ai").trim();
  const [articles, setArticles] = useState<NewsArticle[]>([]);

  useEffect(() => {
    let active = true;
    async function load() {
      const live = await fetchNews({ q: tag, limit: 40 });
      if (!active) return;
      if (live.length) setArticles(live.map(normalizeArticle));
      else {
        const term = tag.toLowerCase();
        setArticles(mockNews.filter((article) =>
          `${article.title} ${article.description} ${article.summary} ${article.category}`
            .toLowerCase()
            .includes(term),
        ));
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [tag]);

  const topicTitle = useMemo(() => tag.charAt(0).toUpperCase() + tag.slice(1), [tag]);

  return (
    <main className="mx-auto max-w-[1400px] px-5 py-12 lg:px-10">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-vermilion">Cross-sector news</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight">#{topicTitle} — Cross-Sector News</h1>
      <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto pb-1">
        {topics.map((topic) => (
          <a key={topic} href={`/topics?tag=${topic.toLowerCase()}`} className={`h-9 shrink-0 rounded-full border px-4 py-2 text-xs font-semibold ${topic.toLowerCase() === tag.toLowerCase() ? "border-vermilion bg-vermilion text-white" : "border-line bg-white text-ink"}`}>{topic}</a>
        ))}
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {articles.map((article) => (
          <div key={article.id} className="rounded-3xl border border-line p-4">
            <NewsCard article={article} />
          </div>
        ))}
      </div>
      {!articles.length ? (
        <div className="mt-8 rounded-2xl border border-line p-10 text-center text-sm text-muted">No stories found for this topic.</div>
      ) : null}
    </main>
  );
}
