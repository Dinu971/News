"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { fetchNews, type NewsArticle as ApiArticle } from "@/lib/api";
import { mockNews, type NewsArticle } from "@/data/mockNews";
import { NewsCard } from "@/components/NewsCard";

const chips = [
  { label: "All", value: "all" },
  { label: "World Events", value: "world-events" },
  { label: "Personal", value: "personal" },
  { label: "Highlights", value: "highlights" },
  { label: "Portfolio", value: "portfolio" },
];

const suggestedTopics = ["Tech", "Economy", "Climate", "AI"];

function normalizeApiArticle(article: ApiArticle): NewsArticle {
  return {
    id: article.id,
    title: article.title,
    description: article.description || article.summary,
    summary: article.summary,
    imageUrl: article.image_url || "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1000&q=85",
    sourceName: article.source_name,
    sourceUrl: article.source_url,
    category: article.category,
    publishedAt: article.published_at,
    key_points: article.key_points,
    sector_impact: article.sector_impact,
  };
}

export function SearchResults() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const query = (searchParams.get("q") || "").trim();
  const [category, setCategory] = useState("all");
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);

    async function load() {
      if (!query) {
        if (active) {
          setArticles([]);
          setLoading(false);
        }
        return;
      }

      const liveArticles = await fetchNews({ q: query, limit: 40 });
      if (!active) return;

      if (liveArticles.length) {
        setArticles(liveArticles.map(normalizeApiArticle));
      } else {
        const term = query.toLowerCase();
        setArticles(
          mockNews.filter((article) =>
            [article.title, article.description, article.summary, article.category, article.sourceName]
              .join(" ")
              .toLowerCase()
              .includes(term),
          ),
        );
      }
      setLoading(false);
    }

    load();
    return () => {
      active = false;
    };
  }, [query]);

  const filtered = useMemo(
    () => category === "all" ? articles : articles.filter((article) => article.category === category),
    [articles, category],
  );

  const searchSuggestedTopic = (topic: string) => {
    router.push(`/search?q=${encodeURIComponent(topic)}`);
  };

  return (
    <main className="mx-auto min-h-[60vh] max-w-[1400px] px-5 py-14 lg:px-10">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-vermilion">Global search</p>
      <h1 className="mt-3 max-w-4xl text-4xl font-bold leading-tight tracking-tight text-ink md:text-5xl">
        {query ? `Search results for '${query}' (${filtered.length} articles)` : "Search the news"}
      </h1>

      <div className="mt-8 flex flex-wrap gap-2" aria-label="Category filters">
        {chips.map((chip) => (
          <button
            key={chip.value}
            type="button"
            onClick={() => setCategory(chip.value)}
            className={`rounded-full border px-4 py-2 text-sm font-bold transition-colors ${
              category === chip.value
                ? "border-vermilion bg-vermilion text-white"
                : "border-line bg-white text-ink hover:border-ink"
            }`}
          >
            {chip.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="mt-12 rounded-3xl border border-line p-12 text-center text-sm font-bold text-muted">Searching stories...</div>
      ) : filtered.length ? (
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {filtered.map((article) => (
            <div key={article.id} className="rounded-3xl border border-line p-4">
              <NewsCard article={article} />
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-12 rounded-[32px] border border-line bg-editorial-grid px-6 py-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-ink">No stories matched your search</h2>
          <p className="mt-3 text-sm text-muted">Try a broader topic or explore one of these popular subjects.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {suggestedTopics.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => searchSuggestedTopic(topic)}
                className="flex items-center gap-2 rounded-full border border-line bg-white px-5 py-3 text-sm font-bold text-ink hover:border-vermilion"
              >
                {topic} <ArrowRight size={15} />
              </button>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
