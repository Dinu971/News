"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Search, Star, X } from "lucide-react";
import { fetchCompanyNews, type NewsArticle as ApiArticle } from "@/lib/api";
import { mockCompanyNews } from "@/data/mockCompanyNews";
import type { NewsArticle } from "@/data/mockNews";
import { useNewsModal } from "@/context/NewsModalContext";
import { PORTFOLIO_ACCESS } from "@/config/site";
import type { CompanyNewsResponse } from "@/lib/api";

type Stock = {
  symbol: string;
  name: string;
  exchange: string;
  region: "IN" | "US";
  sector: string;
  aliases: string[];
  worldEventSlug: string;
};

const popularNames = ["Reliance Industries", "TCS", "HDFC Bank", "Avalon Technologies", "Kaynes Technology", "Nvidia", "Apple"];

function normalizeArticle(article: ApiArticle): NewsArticle {
  return {
    id: article.id,
    title: article.title,
    description: article.description || article.summary,
    summary: article.summary,
    key_points: article.key_points,
    sector_impact: article.sector_impact,
    event_tag: article.event_tag,
    sentiment: article.sentiment,
    entry_type: article.entry_type,
    imageUrl: article.image_url || "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1200&q=85",
    sourceName: article.source_name,
    sourceUrl: article.source_url,
    category: article.category,
    publishedAt: article.published_at,
  };
}

function formatDate(publishedAt: string) {
  return new Date(publishedAt).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function CompanyResearch() {
  const { openArticle } = useNewsModal();
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Stock | null>(null);
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const [activeSuggestion, setActiveSuggestion] = useState(0);
  const [recent, setRecent] = useState<Stock[]>([]);
  const [watchlist, setWatchlist] = useState<Stock[]>([]);
  const [articles, setArticles] = useState<NewsArticle[]>(mockCompanyNews["Reliance Industries"] || []);
  const [loading, setLoading] = useState(false);
  const [sortNewest, setSortNewest] = useState(true);
  const [timeframe, setTimeframe] = useState<"1M" | "3M" | "6M">("1M");
  const [entryType, setEntryType] = useState<"all" | "news" | "announcement">("all");
  const [expandedFromDays, setExpandedFromDays] = useState(false);
  const [relatedEvent, setRelatedEvent] = useState<CompanyNewsResponse["related_world_event"]>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetch("/stocks-index.json")
      .then((response) => response.json())
      .then((data: unknown) => setStocks(Array.isArray(data) ? data as Stock[] : []))
      .catch(() => setStocks([]));

    try {
      setRecent(JSON.parse(localStorage.getItem("inkbyte_recent_stocks") || "[]"));
      setWatchlist(JSON.parse(localStorage.getItem("inkbyte_watchlist") || "[]"));
    } catch {
      setRecent([]);
      setWatchlist([]);
    }
  }, []);

  useEffect(() => {
    if (!selected) return;
    const selectedStock = selected;
    let active = true;
    async function load() {
      setLoading(true);
      const days = timeframe === "1M" ? 30 : timeframe === "3M" ? 90 : 180;
      const live = await fetchCompanyNews(selectedStock.name, selectedStock.region, days, selectedStock.aliases);
      if (!active) return;
      setExpandedFromDays(live.expanded_from_days);
      setRelatedEvent(live.related_world_event);
      if (live.articles.length) setArticles(live.articles.map(normalizeArticle));
      else setArticles(mockCompanyNews[selectedStock.name] || []);
      setLoading(false);
    }
    load();
    return () => {
      active = false;
    };
  }, [selected, timeframe]);

  const suggestions = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term || term.length < 1) return [];
    return stocks
      .filter((stock) =>
        [stock.name, stock.symbol, ...stock.aliases].some((value) =>
          value.toLowerCase().includes(term),
        ),
      )
      .slice(0, 8);
  }, [query, stocks]);

  const saveRecent = (stock: Stock) => {
    setRecent((current) => {
      const next = [stock, ...current.filter((item) => item.symbol !== stock.symbol)].slice(0, 8);
      localStorage.setItem("inkbyte_recent_stocks", JSON.stringify(next));
      return next;
    });
  };

  const selectStock = (stock: Stock) => {
    setSelected(stock);
    setQuery(stock.name);
    setSuggestionsOpen(false);
    saveRecent(stock);
  };

  const selectCustom = () => {
    const name = query.trim();
    if (!name) return;
    selectStock({
      symbol: name,
      name,
      exchange: "LIVE",
      region: "IN",
      sector: "Custom Company",
      aliases: [name],
      worldEventSlug: "business-trade",
    });
  };

  const handleKeys = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveSuggestion((value) => Math.min(value + 1, suggestions.length));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveSuggestion((value) => Math.max(value - 1, 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (suggestions[activeSuggestion]) selectStock(suggestions[activeSuggestion]);
      else selectCustom();
    } else if (event.key === "Escape") {
      setSuggestionsOpen(false);
    }
  };

  const toggleWatchlist = () => {
    if (!selected) return;
    setWatchlist((current) => {
      const exists = current.some((item) => item.symbol === selected.symbol);
      const next = exists ? current.filter((item) => item.symbol !== selected.symbol) : [selected, ...current];
      localStorage.setItem("inkbyte_watchlist", JSON.stringify(next));
      return next;
    });
  };

  const pinned = selected ? watchlist.some((item) => item.symbol === selected.symbol) : false;

  const sentiment = useMemo(() => {
    const liveArticles = articles as Array<NewsArticle & { sentiment?: "positive" | "risk" | "neutral"; event_tag?: string }>;
    return {
      positive: liveArticles.filter((article) => article.sentiment === "positive").length,
      neutral: liveArticles.filter((article) => article.sentiment !== "positive" && article.sentiment !== "risk").length,
      risk: liveArticles.filter((article) => article.sentiment === "risk").length,
    };
  }, [articles]);

  const grouped = useMemo(() => {
    const filtered = entryType === "all"
      ? articles
      : articles.filter((article) => article.entry_type === entryType);
    const sorted = [...filtered].sort((a, b) => {
      const diff = new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
      return sortNewest ? diff : -diff;
    });
    const groups = new Map<string, NewsArticle[]>();
    sorted.forEach((article) => {
      const key = new Date(article.publishedAt).toLocaleString("en-US", { month: "long", year: "numeric" });
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key)?.push(article);
    });
    return [...groups.entries()];
  }, [articles, sortNewest, entryType]);

  return (
    <main className="mx-auto max-w-[1400px] px-5 py-12 lg:px-10">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-vermilion">Investor research</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">Company News Research</h1>

      <div className="mt-5 flex flex-wrap items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3">
        <span className="rounded-full bg-emerald-600 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white">FREE EARLY ACCESS · FREE TILL APR 2027</span>
        <p className="text-xs leading-relaxed text-emerald-800">{PORTFOLIO_ACCESS.postPromoMessage}</p>
      </div>

      <div className="relative mt-6">
        <div className="flex items-center rounded-full border border-line bg-white p-1.5 shadow-[0_8px_30px_rgba(17,17,17,.06)]">
          <Search size={18} className="ml-4 text-muted" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveSuggestion(0);
              setSuggestionsOpen(true);
            }}
            onFocus={() => setSuggestionsOpen(true)}
            onKeyDown={handleKeys}
            className="min-w-0 flex-1 px-4 py-3 text-sm outline-none"
            placeholder="Search any company — Reliance, TCS, Nvidia, Apple..."
          />
          <button type="button" onClick={selectCustom} className="rounded-full bg-vermilion px-5 py-3 text-sm font-bold text-white">Search</button>
        </div>
        {suggestionsOpen && query.trim() ? (
          <div className="absolute z-30 mt-2 w-full rounded-2xl border border-line bg-white p-2 shadow-xl">
            {suggestions.map((stock, index) => (
              <button
                key={`${stock.exchange}-${stock.symbol}`}
                type="button"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => selectStock(stock)}
                className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left ${activeSuggestion === index ? "bg-[#F7F7F7]" : "hover:bg-[#F7F7F7]"}`}
              >
                <div>
                  <p className="text-sm font-bold text-ink">{stock.name}</p>
                  <p className="mt-0.5 text-xs text-muted">{stock.sector}</p>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-bold text-ink">{stock.symbol}</span>
                  <span className={`rounded px-2 py-1 font-bold ${stock.region === "IN" ? "bg-slate-100 text-slate-700" : "bg-ink text-white"}`}>{stock.exchange}</span>
                </div>
              </button>
            ))}
            <button type="button" onMouseDown={(event) => event.preventDefault()} onClick={selectCustom} className="mt-1 w-full rounded-xl border-t border-line px-4 py-3 text-left text-sm font-bold text-vermilion">
              Search live news for "{query.trim()}" →
            </button>
          </div>
        ) : null}
      </div>

      {recent.length ? (
        <div className="mt-4 flex items-center gap-2">
          <span className="shrink-0 text-[10px] font-bold uppercase tracking-wider text-[#777]">Recent</span>
          <div className="no-scrollbar flex flex-1 gap-2 overflow-x-auto">
            {recent.map((stock) => (
              <span key={stock.symbol} className="flex shrink-0 items-center rounded-full border border-line bg-white">
                <button type="button" onClick={() => selectStock(stock)} className="px-3 py-1.5 text-xs font-semibold text-ink">{stock.name}</button>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    setRecent((current) => {
                      const next = current.filter((item) => item.symbol !== stock.symbol);
                      localStorage.setItem("inkbyte_recent_stocks", JSON.stringify(next));
                      return next;
                    });
                  }}
                  className="mr-1.5 grid h-5 w-5 place-items-center rounded-full text-muted hover:bg-[#F3F3F3]"
                  aria-label={`Remove ${stock.name} from recent searches`}
                >
                  <X size={12} />
                </button>
              </span>
            ))}
          </div>
          {recent.length >= 2 ? (
            <button type="button" onClick={() => { setRecent([]); localStorage.removeItem("inkbyte_recent_stocks"); }} className="text-xs font-medium text-vermilion hover:underline">Clear all</button>
          ) : null}
        </div>
      ) : null}

      <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1">
        {popularNames.map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => {
              const stock = stocks.find((item) => item.name.includes(name) || item.aliases.includes(name)) || {
                symbol: name,
                name,
                exchange: name === "Nvidia" || name === "Apple" ? "NASDAQ" : "NSE",
                region: name === "Nvidia" || name === "Apple" ? "US" as const : "IN" as const,
                sector: "Company",
                aliases: [name],
                worldEventSlug: "business-trade",
              };
              selectStock(stock);
            }}
            className="h-9 shrink-0 rounded-full border border-line bg-white px-4 text-xs font-semibold text-ink"
          >
            {name}
          </button>
        ))}
      </div>

      {watchlist.length ? (
        <div className="mt-4 flex items-center gap-2">
          <span className="shrink-0 text-[10px] font-bold uppercase tracking-wider text-[#777]">My Watchlist</span>
          <div className="no-scrollbar flex flex-1 gap-2 overflow-x-auto">
            {watchlist.map((stock) => (
              <button key={stock.symbol} type="button" onClick={() => selectStock(stock)} className="flex shrink-0 items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-800">
                <Star size={12} fill="currentColor" /> {stock.symbol}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {selected ? (
        <section className="mt-8">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line p-5">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-2xl font-bold tracking-tight text-ink">{selected.name}</h2>
                <span className={`rounded-full px-3 py-1 text-[10px] font-bold ${selected.region === "IN" ? "bg-slate-100 text-slate-700" : "bg-ink text-white"}`}>
                  {selected.exchange}: {selected.symbol}
                </span>
              </div>
              <p className="mt-1 text-xs text-muted">{selected.sector}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button type="button" onClick={toggleWatchlist} className="flex h-9 items-center gap-1.5 rounded-full border border-line px-3 text-xs font-bold text-ink">
                <Star size={14} fill={pinned ? "currentColor" : "none"} /> {pinned ? "Pinned" : "Pin to Watchlist"}
              </button>
              {relatedEvent ? (
                <a
                  href={`/world-events?event=${encodeURIComponent(relatedEvent.slug)}`}
                  title={`Open: ${relatedEvent.title}`}
                  className="flex h-9 items-center rounded-full bg-ink px-3 text-xs font-bold text-white hover:bg-vermilion"
                >
                  View Related World Event →
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  title="No matching World Event currently linked"
                  className="flex h-9 cursor-not-allowed items-center rounded-full border border-line bg-[#F0F0F0] px-3 text-xs font-bold text-[#999]"
                >
                  View Related World Event →
                </button>
              )}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex rounded-full bg-[#F3F3F3] p-1">
              {(["1M", "3M", "6M"] as const).map((value) => (
                <button key={value} type="button" onClick={() => setTimeframe(value)} className={`rounded-full px-3 py-1.5 text-xs font-bold ${timeframe === value ? "bg-vermilion text-white" : "text-ink"}`}>{value}</button>
              ))}
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex rounded-full bg-[#F3F3F3] p-1">
                {(["all", "news", "announcement"] as const).map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setEntryType(value)}
                    className={`rounded-full px-3 py-1.5 text-xs font-bold ${entryType === value ? "bg-ink text-white" : "text-ink"}`}
                  >
                    {value === "all" ? "All" : value === "news" ? "News" : "Announcements"}
                  </button>
                ))}
              </div>
              {expandedFromDays ? (
                <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-[10px] font-bold text-amber-800">
                  Showing latest available updates (auto-expanded)
                </span>
              ) : null}
            </div>
            <div className="flex rounded-full bg-[#F3F3F3] p-1">
              <button type="button" onClick={() => setSortNewest(true)} className={`rounded-full px-3 py-1.5 text-xs font-bold ${sortNewest ? "bg-vermilion text-white" : "text-ink"}`}>Newest First</button>
              <button type="button" onClick={() => setSortNewest(false)} className={`rounded-full px-3 py-1.5 text-xs font-bold ${!sortNewest ? "bg-vermilion text-white" : "text-ink"}`}>Oldest First</button>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-3 rounded-xl border border-line px-4 py-2.5 text-xs">
            <span className="font-medium text-muted"><span className="mr-1 inline-block h-2 w-2 rounded-full bg-emerald-500" />{sentiment.positive} Positive</span>
            <span className="text-[#BBB]">·</span>
            <span className="font-medium text-muted"><span className="mr-1 inline-block h-2 w-2 rounded-full bg-[#777]" />{sentiment.neutral} Neutral</span>
            <span className="text-[#BBB]">·</span>
            <span className="font-medium text-muted"><span className="mr-1 inline-block h-2 w-2 rounded-full bg-red-500" />{sentiment.risk} Risk / Caution</span>
            <span className="ml-auto text-[10px] text-[#777]">Keyword-based news sentiment · Not financial advice</span>
          </div>

          {loading ? (
            <div className="mt-8 space-y-4">
              {[1, 2, 3].map((item) => (
                <div key={item} className="h-36 animate-pulse rounded-2xl border border-line bg-[#F5F5F5]" />
              ))}
            </div>
          ) : (
            <div className="mt-8">
              {grouped.map(([month, monthArticles]) => (
                <section key={month} className="mb-8">
                  <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-ink">{month}</h3>
                  <div className="relative ml-2 border-l-2 border-line pl-7">
                    {monthArticles.map((article) => {
                      const liveArticle = article as NewsArticle & {
                        event_tag?: string;
                        sentiment?: "positive" | "risk" | "neutral";
                        entry_type?: "news" | "announcement";
                      };
                      const elapsedHours = Math.max(0, Math.floor((Date.now() - new Date(article.publishedAt).getTime()) / 3600000));
                      const relative = elapsedHours < 1 ? "Just now" : elapsedHours < 24 ? `${elapsedHours} hours ago` : `${Math.floor(elapsedHours / 24)} days ago`;
                      return (
                        <button key={article.id} type="button" onClick={() => openArticle(article)} className="relative mb-5 block w-full text-left last:mb-0">
                          <span className="absolute -left-[35px] top-5 h-3 w-3 rounded-full border-2 border-white bg-vermilion" />
                          <article className="grid gap-4 rounded-2xl border border-line p-4 md:grid-cols-[150px_1fr]">
                            <img src={article.imageUrl} alt="" className="h-32 w-full rounded-xl object-cover md:h-full" />
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <p className="text-xs font-bold text-vermilion">{formatDate(article.publishedAt)}</p>
                                <span className="text-[10px] text-[#777]">• {relative}</span>
                                {liveArticle.entry_type ? (
                                  <span className={`rounded-full px-2 py-1 text-[10px] font-bold ${liveArticle.entry_type === "announcement" ? "bg-amber-100 text-amber-800" : "bg-slate-100 text-slate-700"}`}>
                                    {liveArticle.entry_type === "announcement" ? "Announcement" : "News"}
                                  </span>
                                ) : null}
                                {liveArticle.event_tag ? <span className="rounded-full bg-[#F3F3F3] px-2.5 py-1 text-[10px] font-bold text-ink">{liveArticle.event_tag}</span> : null}
                                {liveArticle.sentiment ? <span className={`h-2 w-2 rounded-full ${liveArticle.sentiment === "positive" ? "bg-emerald-500" : liveArticle.sentiment === "risk" ? "bg-red-500" : "bg-[#777]"}`} /> : null}
                              </div>
                              <h4 className="mt-2 text-lg font-bold leading-tight text-ink">{article.title}</h4>
                              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{article.description}</p>
                              <span className="mt-3 inline-flex rounded-full bg-[#F3F3F3] px-3 py-1.5 text-[11px] font-bold text-ink">{article.sourceName}</span>
                            </div>
                          </article>
                        </button>
                      );
                    })}
                  </div>
                </section>
              ))}
              {!grouped.length ? (
                <div className="rounded-2xl border border-line p-10 text-center">
                  <p className="text-sm font-bold text-ink">No stories found for this company in the current timeframe.</p>
                  <button type="button" onClick={() => setTimeframe("6M")} className="mt-4 rounded-full border border-line px-4 py-2 text-xs font-bold text-ink">Retry with 6M</button>
                </div>
              ) : null}
            </div>
          )}
        </section>
      ) : null}

      {watchlist.length ? (
        <section className="mt-10">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl font-bold tracking-tight text-ink">My Watchlist</h2>
            <span className="text-xs text-muted">{watchlist.length} pinned</span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {watchlist.map((stock) => (
              <article key={stock.symbol} className="relative rounded-2xl border border-line p-4">
                <button
                  type="button"
                  onClick={() => setWatchlist((current) => {
                    const next = current.filter((item) => item.symbol !== stock.symbol);
                    localStorage.setItem("inkbyte_watchlist", JSON.stringify(next));
                    return next;
                  })}
                  className="absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full text-muted hover:bg-[#F3F3F3]"
                  aria-label={`Remove ${stock.name} from watchlist`}
                >
                  <X size={14} />
                </button>
                <p className="pr-8 text-base font-bold text-ink">{stock.name}</p>
                <p className="mt-1 text-xs text-muted">{stock.sector}</p>
                <span className={`mt-3 inline-flex rounded px-2 py-1 text-[10px] font-bold ${stock.region === "IN" ? "bg-slate-100 text-slate-700" : "bg-ink text-white"}`}>
                  {stock.exchange}: {stock.symbol}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    selectStock(stock);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="mt-4 flex h-9 items-center rounded-full bg-ink px-3 text-xs font-bold text-white hover:bg-vermilion"
                >
                  View Timeline →
                </button>
              </article>
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
