"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { fetchEventDetail, fetchEvents, fetchNews, type NewsArticle as ApiArticle, type WorldEventApi } from "@/lib/api";
import { mockEvents, mockEventArticles, type WorldEvent, type WorldEventCategory } from "@/data/mockEvents";
import { mockNews, type NewsArticle } from "@/data/mockNews";
import { useNewsModal } from "@/context/NewsModalContext";
import { EventTimelineModal } from "@/components/EventTimelineModal";

const categoryFilters = [
  ["All Events", "all"],
  ["Wars & Conflicts", "conflicts"],
  ["Energy & Power", "energy-power"],
  ["Markets & Stocks", "markets-stocks"],
  ["Economy & Budget", "economy-budget"],
  ["AI & Tech", "ai-tech"],
  ["Food & Climate", "food-climate"],
  ["Business & Trade", "business-trade"],
  ["Commodities & Metals", "commodities-metals"],
  ["Rupee & Bonds", "currency-bonds"],
  ["Supply Chain", "supply-chain-shipping"],
] as const;

const regionFilters = [
  ["All", "all"],
  ["India", "India"],
  ["Europe", "Europe"],
  ["Global", "Global"],
] as const;
const impactFilters = [
  ["All", "all"],
  ["Bullish ↑", "bullish"],
  ["Bearish ↓", "bearish"],
  ["Volatile ↔", "volatile"],
] as const;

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

function countdown(targetDate: string | null) {
  if (!targetDate) return "";
  const days = Math.ceil((new Date(targetDate).getTime() - Date.now()) / 86400000);
  if (days <= 0) return "Presentation day";
  return `${days}d left`;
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

function impactMeta(value: WorldEvent["india_market_impact"]) {
  if (value === "bullish") {
    return { label: "▲ Likely Positive for Nifty", classes: "border-emerald-200 bg-emerald-50 text-emerald-700" };
  }
  if (value === "bearish") {
    return { label: "▼ Risk / Pressure on Nifty", classes: "border-red-200 bg-red-50 text-red-700" };
  }
  if (value === "volatile") {
    return { label: "◆ High Volatility Expected", classes: "border-amber-200 bg-amber-50 text-amber-700" };
  }
  return { label: "Neutral Market Impact", classes: "border-line bg-[#F5F5F5] text-[#666]" };
}

export function WorldEventsHub() {
  const { openArticle } = useNewsModal();
  const searchParams = useSearchParams();
  const [category, setCategory] = useState("all");
  const [region, setRegion] = useState("all");
  const [impact, setImpact] = useState("all");
  const [events, setEvents] = useState<WorldEvent[]>(mockEvents);
  const [generalNews, setGeneralNews] = useState<NewsArticle[]>(mockNews.filter((item) => item.category === "world-events"));
  const [selectedSlug, setSelectedSlug] = useState(mockEvents[0].slug);
  const [liveTimeline, setLiveTimeline] = useState<NewsArticle[]>([]);
  const [timelineEvent, setTimelineEvent] = useState<WorldEvent | null>(null);

  useEffect(() => {
    let active = true;
    async function load() {
      const liveEvents = await fetchEvents({
        category: undefined,
        region: region === "all" ? undefined : region,
      });
      const liveNews = await fetchNews({ category: "world-events", limit: 40 });
      if (!active) return;
      if (liveEvents.length) setEvents(liveEvents as unknown as WorldEvent[]);
      if (liveNews.length) setGeneralNews(liveNews.map(normalizeArticle));
    }
    load();
    return () => {
      active = false;
    };
  }, [category, region]);

  useEffect(() => {
    const eventSlug = searchParams.get("event");
    const categorySlug = searchParams.get("category");
    if (categorySlug) setCategory(categorySlug);
    if (!eventSlug) return;
    const match = events.find((event) => event.slug === eventSlug);
    if (!match) return;
    setSelectedSlug(match.slug);
    setTimelineEvent(match);
  }, [searchParams, events]);

  useEffect(() => {
    let active = true;
    async function loadTimeline() {
      const detail = await fetchEventDetail(selectedSlug);
      if (!active || !detail?.articles.length) return;
      setLiveTimeline(detail.articles.map((article) => normalizeArticle(article as unknown as ApiArticle)));
    }
    setLiveTimeline([]);
    loadTimeline();
    return () => {
      active = false;
    };
  }, [selectedSlug]);

  const selectedEvent = events.find((event) => event.slug === selectedSlug) || events[0];
  const filteredEvents = events.filter((event) => {
    if (category !== "all" && event.category !== category && !(event.related_slugs_json || []).includes(category as WorldEventCategory)) return false;
    if (impact !== "all" && event.india_market_impact !== impact) return false;
    return true;
  });

  return (
    <main className="mx-auto max-w-[1400px] px-5 py-12 lg:px-10">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-vermilion">Live newsroom</p>
      <h1 className="mt-3 text-5xl font-bold tracking-tight">World Events</h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
        Follow developing stories through organized, chronological timelines.
      </p>

      <div className="no-scrollbar mt-8 flex items-center gap-2 overflow-x-auto pb-1">
        {categoryFilters.map(([label, value]) => (
          <button
            key={label}
            type="button"
            onClick={() => setCategory(value)}
            className={`h-9 shrink-0 whitespace-nowrap rounded-full border px-4 text-xs font-semibold transition-all ${
              category === value
                ? "border-vermilion bg-vermilion text-white shadow-sm"
                : "border-line bg-white text-ink hover:border-ink"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#F0F0F0] pt-2">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#777]">Region:</span>
            <div className="inline-flex items-center gap-0.5 rounded-full bg-[#F5F5F5] p-1">
              {regionFilters.map(([label, value]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setRegion(value)}
                  className={`rounded-full px-3 py-1 text-xs ${
                    region === value
                      ? "bg-white font-semibold text-ink shadow-sm"
                      : "font-medium text-[#666] hover:text-ink"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#777]">Nifty Impact:</span>
            <div className="flex flex-wrap items-center gap-1.5">
              {impactFilters.map(([label, value]) => {
                const active = impact === value;
                const classes = active
                  ? value === "bullish"
                    ? "border-emerald-600 bg-emerald-600 text-white"
                    : value === "bearish"
                      ? "border-red-600 bg-red-600 text-white"
                      : value === "volatile"
                        ? "border-amber-500 bg-amber-500 text-white"
                        : "border-ink bg-ink text-white"
                  : value === "bullish"
                    ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                    : value === "bearish"
                      ? "border-red-200 bg-red-50 text-red-700"
                      : value === "volatile"
                        ? "border-amber-200 bg-amber-50 text-amber-800"
                        : "border-line bg-white text-ink";
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setImpact(value)}
                    className={`h-7 whitespace-nowrap rounded-full border px-3 text-xs font-semibold ${classes}`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
        {(category !== "all" || region !== "all" || impact !== "all") && (
          <button
            type="button"
            onClick={() => {
              setCategory("all");
              setRegion("all");
              setImpact("all");
            }}
            className="text-xs font-medium text-vermilion hover:underline"
          >
            Reset
          </button>
        )}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredEvents.map((event) => {
          const market = impactMeta(event.india_market_impact);
          const footerStatus = event.status === "upcoming" && event.target_date
            ? countdown(event.target_date)
            : event.status === "live"
              ? "Live updates"
              : "Timeline resolved";
          return (
            <article
              key={event.id}
              role="button"
              tabIndex={0}
              onClick={() => {
                setSelectedSlug(event.slug);
                setLiveTimeline([]);
                setTimelineEvent(event);
              }}
              onKeyDown={(keyEvent) => {
                if (keyEvent.key === "Enter" || keyEvent.key === " ") {
                  setSelectedSlug(event.slug);
                  setLiveTimeline([]);
                  setTimelineEvent(event);
                }
              }}
              className="flex cursor-pointer flex-col justify-between rounded-2xl border border-line bg-white p-4 transition-all hover:border-vermilion/60 hover:shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold ${
                      event.status === "live" ? "bg-[#FFF0EC] text-[#C9301A]" :
                      event.status === "upcoming" ? "bg-[#FFF4DD] text-[#9A5B00]" :
                      "bg-[#F1F1F1] text-[#777]"
                    }`}>
                      {event.status === "live" ? <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#D13B25]" /> : null}
                      {event.status === "live" ? "LIVE" : event.status === "upcoming" ? "UPCOMING" : "RESOLVED"}
                    </span>
                    <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${market.classes}`}>
                      {event.india_market_impact === "bullish" ? "▲ Bullish" : event.india_market_impact === "bearish" ? "▼ Bearish" : "◆ Volatile"}
                    </span>
                  </div>
                  <span className="text-[11px] text-[#666]">{event.region} · {event.article_count} updates</span>
                </div>
                <h2 className="mt-2.5 line-clamp-1 text-[15px] font-bold leading-snug text-ink">{event.title}</h2>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#555]">{event.impact_reason || event.context_summary}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {event.affected_sectors_json?.slice(0, 3).map((sector) => (
                    <span key={sector} className="rounded-full bg-[#F5F5F5] px-2 py-0.5 text-[10px] font-medium text-[#444]">{sector}</span>
                  ))}
                  {(event.affected_sectors_json?.length || 0) > 3 ? (
                    <span className="rounded-full bg-[#F5F5F5] px-2 py-0.5 text-[10px] font-medium text-[#444]">
                      +{event.affected_sectors_json.length - 3}
                    </span>
                  ) : null}
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#F0F0F0] pt-2.5">
                <span className="text-[11px] font-semibold text-vermilion">{footerStatus}</span>
                <button
                  type="button"
                  onClick={(buttonEvent) => {
                    buttonEvent.stopPropagation();
                    setSelectedSlug(event.slug);
                    setLiveTimeline([]);
                    setTimelineEvent(event);
                  }}
                  className="whitespace-nowrap rounded-full bg-ink px-3 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-vermilion"
                >
                  View Timeline →
                </button>
              </div>
            </article>
          );
        })}
      </div>

      <section className="mt-12">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-3xl font-bold tracking-tight">Latest World News</h2>
          <ChevronDown size={18} />
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {generalNews.slice(0, 8).map((article) => (
            <div key={article.id} className="rounded-3xl border border-line p-4">
              <button type="button" onClick={() => openArticle(article)} className="grid w-full grid-cols-[145px_1fr] gap-5 text-left">
                <img src={article.imageUrl} alt="" className="h-36 w-full rounded-2xl object-cover" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-vermilion">{article.category.replace("-", " ")}</p>
                  <h3 className="mt-2 text-lg font-bold leading-tight">{article.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{article.description}</p>
                  <p className="mt-3 text-xs font-bold">{article.sourceName}</p>
                </div>
              </button>
            </div>
          ))}
        </div>
      </section>
      <EventTimelineModal
        event={timelineEvent}
        articles={timelineEvent
          ? (liveTimeline.length ? liveTimeline : (mockEventArticles[timelineEvent.id] || []))
          : []}
        onClose={() => setTimelineEvent(null)}
      />
    </main>
  );
}
