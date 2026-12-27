"use client";

import { useEffect, useMemo, useState } from "react";
import { Star } from "lucide-react";
import { fetchNews, type NewsArticle as ApiArticle } from "@/lib/api";
import { mockNews, type NewsArticle } from "@/data/mockNews";
import { useNewsModal } from "@/context/NewsModalContext";

const filters = ["All", "FinTech", "AI & Tech", "Funding", "Announcement", "Financial Services", "EV & Mobility", "Women in Tech", "DeepTech"];

function normalizeApiArticle(article: ApiArticle): NewsArticle {
  return {
    id: article.id,
    title: article.title,
    description: article.description || article.summary,
    summary: article.summary,
    key_points: article.key_points,
    sector_impact: article.sector_impact,
    imageUrl: article.image_url || "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85",
    sourceName: article.source_name,
    sourceUrl: article.source_url,
    category: article.category,
    publishedAt: article.published_at,
  };
}

function categoryFor(article: NewsArticle) {
  const text = `${article.title} ${article.description}`.toLowerCase();
  if (text.includes("bank") || text.includes("finance") || text.includes("fintech")) return "FinTech";
  if (text.includes("fund") || text.includes("investment") || text.includes("funding")) return "Funding";
  if (text.includes("ai") || text.includes("tech") || text.includes("software")) return "AI & Tech";
  if (text.includes("ev") || text.includes("electric") || text.includes("mobility")) return "EV & Mobility";
  if (text.includes("women")) return "Women in Tech";
  return "Announcement";
}

export function StartupResults() {
  const { openArticle } = useNewsModal();
  const [filter, setFilter] = useState("All");
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function load() {
      const live = await fetchNews({ category: "startup", limit: 40 });
      if (!active) return;
      setArticles(live.length ? live.map(normalizeApiArticle) : mockNews.filter((article) => article.category === "startup"));
      setLoading(false);
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(
    () => filter === "All" ? articles : articles.filter((article) => categoryFor(article) === filter),
    [articles, filter],
  );

  return (
    <main className="mx-auto min-h-[60vh] max-w-[1400px] px-5 py-12 lg:px-10">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-vermilion">Startup newsroom</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">Startup</h1>

      <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto pb-1">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            className={`h-9 shrink-0 rounded-full border px-4 text-xs font-semibold ${filter === item ? "border-vermilion bg-vermilion text-white" : "border-line bg-white text-ink"}`}
          >
            {item}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="mt-10 text-sm font-bold text-muted">Loading startup stories...</p>
      ) : (
        <>
          {articles.length ? (
            <section className="mt-8 grid overflow-hidden rounded-2xl border border-line bg-white md:grid-cols-[240px_1fr]">
              <div className="relative flex flex-col justify-center bg-charcoal p-6 text-white">
                <Star size={20} className="mb-3 text-vermilion" fill="currentColor" />
                <h2 className="text-3xl font-bold leading-tight">Top Picks</h2>
              </div>
              <div className="grid grid-cols-2 gap-3 p-4 lg:grid-cols-4">
                {articles.slice(0, 4).map((article) => (
                  <button key={article.id} type="button" onClick={() => openArticle(article)} className="text-left">
                    <img src={article.imageUrl} alt="" className="aspect-[16/10] w-full rounded-xl object-cover" />
                    <h3 className="mt-2 line-clamp-3 text-xs font-semibold leading-snug text-ink">{article.title}</h3>
                  </button>
                ))}
              </div>
            </section>
          ) : null}

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((article) => {
              const category = categoryFor(article);
              return (
                <article key={article.id}>
                  <button type="button" onClick={() => openArticle(article)} className="block w-full text-left">
                    <img src={article.imageUrl} alt="" className="aspect-[16/10] w-full rounded-xl object-cover" />
                    <p className="mt-3 text-[10px] font-bold uppercase tracking-wide text-vermilion">■ {category}</p>
                    <h2 className="mt-1.5 line-clamp-3 text-[15px] font-bold leading-snug text-ink">{article.title}</h2>
                    <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-[#555]">{article.description}</p>
                    <p className="mt-2 text-[11px] font-semibold text-ink">{article.sourceName}</p>
                  </button>
                </article>
              );
            })}
          </div>
        </>
      )}
    </main>
  );
}
