export interface NewsArticle {
  id: string;
  title: string;
  description: string | null;
  summary: string;
  key_points?: string[];
  sector_impact?: { headwind: string[]; tailwind: string[] } | null;
  image_url: string | null;
  source_name: string;
  source_url: string;
  category: "world-events" | "personal" | "highlights" | "portfolio" | "startup" | "latest" | "popular";
  is_hero?: number;
  is_highlight?: number;
  is_popular?: number;
  published_at: string;
  event_tag?: "Earnings" | "Orders & Deals" | "Regulatory" | "Expansion" | "Market Move";
  sentiment?: "positive" | "risk" | "neutral";
  entry_type?: "news" | "announcement";
}

const API_BASE =
  process.env.NEXT_PUBLIC_NEWS_API_URL ||
  "https://news.inkbyte.workers.dev";

export async function fetchNews(options?: {
  category?: string;
  q?: string;
  limit?: number;
}): Promise<NewsArticle[]> {
  const params = new URLSearchParams();
  if (options?.category) params.set("category", options.category);
  if (options?.q) params.set("q", options.q);
  params.set("limit", String(options?.limit ?? 30));

  try {
    params.set("_", String(Date.now()));
    const response = await fetch(`${API_BASE}/api/news?${params.toString()}`, {
      cache: "no-store",
    });
    if (!response.ok) throw new Error(`API returned ${response.status}`);
    const data = await response.json() as { articles?: unknown };
    if (!Array.isArray(data.articles)) return [];
    return data.articles.filter(
      (article): article is NewsArticle =>
        typeof article === "object" &&
        article !== null &&
        "id" in article &&
        "title" in article &&
        "source_url" in article,
    );
  } catch (error) {
    console.error("Failed to fetch live news:", error);
    return [];
  }
}

export async function fetchLocalNews(city: string): Promise<NewsArticle[]> {
  const params = new URLSearchParams({ city, _: String(Date.now()) });
  try {
    const response = await fetch(`${API_BASE}/api/local-news?${params.toString()}`, {
      cache: "no-store",
    });
    if (!response.ok) return [];
    const data = await response.json() as { articles?: unknown };
    return Array.isArray(data.articles) ? data.articles as NewsArticle[] : [];
  } catch {
    return [];
  }
}

export interface CompanyNewsResponse {
  articles: NewsArticle[];
  expanded_from_days: boolean;
  related_world_event: { slug: string; title: string; status: "live" | "upcoming" | "resolved" } | null;
}

export async function fetchCompanyNews(
  company: string,
  region = "IN",
  days = 30,
  aliases: string[] = [],
): Promise<CompanyNewsResponse> {
  const params = new URLSearchParams({
    q: company,
    region,
    days: String(days),
    aliases: aliases.join(","),
    _: String(Date.now()),
  });
  try {
    const response = await fetch(`${API_BASE}/api/company-news?${params.toString()}`, {
      cache: "no-store",
    });
    if (!response.ok) return { articles: [], expanded_from_days: false, related_world_event: null };
    const data = await response.json() as {
      articles?: unknown;
      expanded_from_days?: boolean;
      related_world_event?: CompanyNewsResponse["related_world_event"];
    };
    return {
      articles: Array.isArray(data.articles) ? data.articles as NewsArticle[] : [],
      expanded_from_days: Boolean(data.expanded_from_days),
      related_world_event: data.related_world_event || null,
    };
  } catch {
    return { articles: [], expanded_from_days: false, related_world_event: null };
  }
}

export interface WorldEventApi {
  id: string;
  slug: string;
  title: string;
  category: "conflicts" | "energy-power" | "markets-stocks" | "economy-budget" | "ai-tech" | "food-climate" | "business-trade" | "commodities-metals" | "currency-bonds" | "supply-chain-shipping";
  status: "live" | "upcoming" | "resolved";
  region: "Europe" | "India" | "Global";
  context_summary: string;
  target_date: string | null;
  keywords_json: string[];
  stats_json: Array<{ label: string; value: string }>;
  india_market_impact: "bullish" | "bearish" | "volatile" | "neutral";
  impact_reason: string;
  affected_sectors_json: string[];
  related_slugs_json?: string[];
  ripple_chain_json?: Array<{ step: string; detail: string }>;
  sector_impact_json?: { headwind: string[]; tailwind: string[] } | null;
  article_count: number;
  latest_headline?: string;
}

export async function fetchEvents(options?: {
  category?: string;
  region?: string;
}): Promise<WorldEventApi[]> {
  const params = new URLSearchParams();
  if (options?.category) params.set("category", options.category);
  if (options?.region) params.set("region", options.region);
  params.set("_", String(Date.now()));
  try {
    const response = await fetch(`${API_BASE}/api/events?${params.toString()}`, {
      cache: "no-store",
    });
    if (!response.ok) return [];
    const data = await response.json() as { events?: unknown };
    return Array.isArray(data.events) ? data.events as WorldEventApi[] : [];
  } catch {
    return [];
  }
}

export async function fetchEventDetail(slug: string): Promise<{
  event: WorldEventApi;
  articles: NewsArticle[];
} | null> {
  try {
    const response = await fetch(`${API_BASE}/api/events/${encodeURIComponent(slug)}?_=${Date.now()}`, {
      cache: "no-store",
    });
    if (!response.ok) return null;
    const data = await response.json() as { event?: WorldEventApi; articles?: NewsArticle[] };
    if (!data.event) return null;
    return { event: data.event, articles: Array.isArray(data.articles) ? data.articles : [] };
  } catch {
    return null;
  }
}
