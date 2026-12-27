"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, SlidersHorizontal, X } from "lucide-react";
import { fetchNews, type NewsArticle as ApiArticle } from "@/lib/api";
import { mockNews, type NewsArticle } from "@/data/mockNews";
import { useNewsModal } from "@/context/NewsModalContext";

const cityDirectory = [
  "Patna", "New Delhi", "Mumbai", "Bengaluru", "Kolkata", "Hyderabad", "Chennai",
  "Pune", "Ahmedabad", "Jaipur", "Lucknow", "Gopalganj", "Noida", "Gurugram",
  "Chandigarh", "Bhopal", "Indore", "Kochi", "Guwahati", "New York", "London",
  "Tokyo", "Singapore", "Dubai", "San Francisco", "Toronto", "Sydney", "Berlin",
  "Paris", "Mumbai", "Ranchi", "Varanasi", "Prayagraj", "Kanpur", "Nagpur",
  "Surat", "Rajkot", "Vadodara", "Bhubaneswar", "Dehradun", "Shimla", "Shillong",
  "Imphal", "Jammu", "Srinagar", "Visakhapatnam", "Coimbatore", "Madurai",
];

function normalizeArticle(article: ApiArticle): NewsArticle {
  return {
    id: article.id,
    title: article.title,
    description: article.description || article.summary,
    summary: article.summary,
    key_points: article.key_points,
    sector_impact: article.sector_impact,
    imageUrl: article.image_url || "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=500&q=80",
    sourceName: article.source_name,
    sourceUrl: article.source_url,
    category: article.category,
    publishedAt: article.published_at,
  };
}

function relativeTime(publishedAt: string) {
  const elapsed = Math.max(0, Date.now() - new Date(publishedAt).getTime());
  const hours = Math.floor(elapsed / 3600000);
  if (hours < 1) return "Just now";
  if (hours < 24) return `${hours} hours ago`;
  return `${Math.floor(hours / 24)} days ago`;
}

export function LocalNewsWidget() {
  const { openArticle } = useNewsModal();
  const [savedCities, setSavedCities] = useState<string[]>(["Patna", "New Delhi", "Bengaluru", "Mumbai"]);
  const [activeCity, setActiveCity] = useState("Patna");
  const [pickerOpen, setPickerOpen] = useState(false);
  const [customCity, setCustomCity] = useState("");
  const [articles, setArticles] = useState<NewsArticle[]>([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("inkbyte_local_cities") || "[]") as string[];
      const nextCities = saved.length ? saved : ["Patna", "New Delhi", "Bengaluru", "Mumbai"];
      setSavedCities(nextCities);
      const savedActive = localStorage.getItem("inkbyte_active_city");
      setActiveCity(savedActive && nextCities.includes(savedActive) ? savedActive : nextCities[0]);
    } catch {
      setSavedCities(["Patna", "New Delhi", "Bengaluru", "Mumbai"]);
      setActiveCity("Patna");
    }
  }, []);

  useEffect(() => {
    let active = true;
    async function load() {
      const live = await fetchNews({ q: activeCity, limit: 12 });
      if (!active) return;
      const matches = live.map(normalizeArticle).filter((article) =>
        `${article.title} ${article.description}`.toLowerCase().includes(activeCity.toLowerCase()),
      );
      setArticles(matches.length ? matches.slice(0, 4) : mockNews.slice(0, 4));
    }
    load();
    return () => {
      active = false;
    };
  }, [activeCity]);

  const items = useMemo(() => articles.slice(0, 12), [articles]);
  const citySuggestions = useMemo(() => {
    const term = customCity.trim().toLowerCase();
    if (!term) return cityDirectory.slice(0, 8);
    return cityDirectory.filter((cityName) => cityName.toLowerCase().includes(term)).slice(0, 8);
  }, [customCity]);

  const persistCities = (cities: string[]) => {
    setSavedCities(cities);
    localStorage.setItem("inkbyte_local_cities", JSON.stringify(cities));
  };

  const selectCity = (nextCity: string) => {
    const cleanCity = nextCity.trim();
    if (!cleanCity) return;
    const nextSavedCities = savedCities.includes(cleanCity)
      ? savedCities
      : [cleanCity, ...savedCities].slice(0, 8);
    persistCities(nextSavedCities);
    setActiveCity(cleanCity);
    localStorage.setItem("inkbyte_active_city", cleanCity);
  };

  const removeCity = (cityName: string) => {
    if (savedCities.length <= 1) return;
    const nextCities = savedCities.filter((item) => item !== cityName);
    persistCities(nextCities);
    if (activeCity === cityName) {
      const fallback = nextCities[0];
      setActiveCity(fallback);
      localStorage.setItem("inkbyte_active_city", fallback);
    }
  };

  return (
    <aside className="h-full flex flex-col overflow-hidden rounded-2xl border border-line bg-white lg:col-span-5">
      <div className="flex h-full flex-col px-4 py-3">
        <div className="flex items-center justify-between">
          <a href="/topics?tag=local" className="text-base font-bold text-ink">Local news <ChevronRight size={16} className="inline" /></a>
          <button type="button" onClick={() => setPickerOpen(true)} className="grid h-8 w-8 place-items-center rounded-full border border-line text-[#555]" aria-label="Change local region">
            <SlidersHorizontal size={15} />
          </button>
        </div>

        <div className="mt-2 flex items-center gap-1.5">
          <ChevronLeft size={14} className="shrink-0 text-[#777]" />
          <div className="no-scrollbar flex flex-1 gap-1.5 overflow-x-auto">
            {savedCities.map((cityName) => (
              <button
                key={cityName}
                type="button"
                onClick={() => selectCity(cityName)}
                className={`flex shrink-0 items-center gap-1 rounded-full px-3 py-1 text-xs ${activeCity === cityName ? "bg-vermilion/10 font-semibold text-vermilion" : "border border-line bg-white text-[#444] hover:border-ink"}`}
              >
                {cityName}
                {savedCities.length > 1 ? (
                  <span
                    role="button"
                    tabIndex={0}
                    onClick={(event) => {
                      event.stopPropagation();
                      removeCity(cityName);
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        event.stopPropagation();
                        removeCity(cityName);
                      }
                    }}
                    className="grid h-3 w-3 place-items-center"
                    aria-label={`Remove ${cityName}`}
                  >
                    <X size={12} />
                  </span>
                ) : null}
              </button>
            ))}
          </div>
        </div>

        <div className="custom-thin-scrollbar mt-2 min-h-0 flex-1 overflow-y-auto pr-1 divide-y divide-[#EFEFEF]">
          {items.map((article) => (
            <button key={article.id} type="button" onClick={() => openArticle(article)} className="grid w-full grid-cols-[1fr_72px] gap-3 py-2.5 text-left first:pt-2">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-[#444]">{article.sourceName}</p>
                <p className="mt-0.5 line-clamp-3 text-[14px] font-medium leading-snug text-ink transition-colors hover:text-vermilion">{article.title}</p>
                <p className="mt-1.5 text-[11px] text-[#666]">{relativeTime(article.publishedAt)}</p>
              </div>
              <img src={article.imageUrl} alt="" className="h-[72px] w-[72px] rounded-xl object-cover" />
            </button>
          ))}
        </div>
      </div>

      {pickerOpen ? (
        <div className="fixed inset-0 z-[70] grid place-items-start bg-black/30 px-5 pt-24 backdrop-blur-sm" onMouseDown={() => setPickerOpen(false)}>
          <div className="mx-auto w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl" onMouseDown={(event) => event.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-ink">Choose your location</h2>
              <button type="button" onClick={() => setPickerOpen(false)} className="grid h-8 w-8 place-items-center rounded-full border border-line"><X size={15} /></button>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {savedCities.map((cityName) => (
                <span key={cityName} className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs ${activeCity === cityName ? "bg-vermilion text-white" : "border border-line"}`}>
                  <button type="button" onClick={() => { selectCity(cityName); setPickerOpen(false); }}>{cityName}</button>
                  {savedCities.length > 1 ? (
                    <button type="button" onClick={(event) => { event.stopPropagation(); removeCity(cityName); }} className="grid h-3 w-3 place-items-center" aria-label={`Remove ${cityName}`}>
                      <X size={12} />
                    </button>
                  ) : null}
                </span>
              ))}
            </div>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                if (customCity.trim()) {
                  selectCity(customCity.trim());
                  setPickerOpen(false);
                  setCustomCity("");
                }
              }}
              className="relative mt-4"
            >
              <div className="flex gap-2">
                <input
                  value={customCity}
                  onChange={(event) => setCustomCity(event.target.value)}
                  className="min-w-0 flex-1 rounded-full border border-line px-4 py-2.5 text-sm outline-none"
                  placeholder="Enter city or region"
                />
                <button type="submit" className="rounded-full bg-vermilion px-4 text-xs font-bold text-white">Set</button>
              </div>
              {customCity.trim() && citySuggestions.length ? (
                <div className="absolute z-10 mt-2 max-h-44 w-full overflow-y-auto rounded-xl border border-line bg-white p-1 shadow-lg">
                  {citySuggestions.map((cityName) => (
                    <button
                      key={cityName}
                      type="button"
                      onClick={() => {
                        selectCity(cityName);
                        setCustomCity("");
                        setPickerOpen(false);
                      }}
                      className="block w-full rounded-lg px-3 py-2 text-left text-sm text-ink hover:bg-[#F7F7F7]"
                    >
                      {cityName}
                    </button>
                  ))}
                </div>
              ) : null}
            </form>
          </div>
        </div>
      ) : null}
    </aside>
  );
}
