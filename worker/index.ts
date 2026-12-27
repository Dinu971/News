import { XMLParser } from "fast-xml-parser";

export interface Env {
  DB: D1Database;
}

interface FeedConfig {
  url: string;
  sourceName: string;
  category: "world-events" | "personal" | "highlights" | "portfolio" | "startup" | "latest" | "popular";
}

const RSS_FEEDS: FeedConfig[] = [
  { url: "https://feeds.bbci.co.uk/news/world/rss.xml", sourceName: "BBC World", category: "world-events" },
  { url: "https://www.thehindu.com/news/national/feeder/default.rss", sourceName: "The Hindu", category: "world-events" },
  { url: "https://www.thehindu.com/news/international/feeder/default.rss", sourceName: "The Hindu", category: "world-events" },
  { url: "https://indianexpress.com/feed/", sourceName: "Indian Express", category: "world-events" },
  { url: "https://www.aljazeera.com/xml/rss/all.xml", sourceName: "Al Jazeera", category: "world-events" },
  { url: "https://timesofindia.indiatimes.com/rssfeedstopstories.cms", sourceName: "Times of India", category: "world-events" },
  { url: "https://feeds.feedburner.com/ndtvnews-india-news", sourceName: "NDTV India", category: "world-events" },
  { url: "https://yourstory.com/feed", sourceName: "YourStory", category: "startup" },
  { url: "https://yourstory.com/category/ys-startup/feed", sourceName: "YourStory", category: "startup" },
  { url: "https://inc42.com/feed/", sourceName: "Inc42", category: "startup" },
  { url: "https://entrackr.com/feed/", sourceName: "Entrackr", category: "startup" },
  { url: "https://techcrunch.com/category/startups/feed/", sourceName: "TechCrunch Startups", category: "startup" },
  { url: "https://news.crunchbase.com/feed/", sourceName: "Crunchbase News", category: "startup" },
  { url: "https://techcrunch.com/feed/", sourceName: "TechCrunch", category: "highlights" },
  { url: "https://www.cnbc.com/id/100003114/device/rss/rss.html", sourceName: "CNBC", category: "portfolio" },
  { url: "https://economictimes.indiatimes.com/markets/rssfeeds/1977021501.cms", sourceName: "Economic Times Markets", category: "portfolio" },
  { url: "https://www.livemint.com/rss/markets", sourceName: "Livemint Markets", category: "portfolio" },
  { url: "https://techcrunch.com/category/artificial-intelligence/feed/", sourceName: "TechCrunch AI", category: "highlights" },
  { url: "https://www.sciencedaily.com/rss/top/science.xml", sourceName: "ScienceDaily", category: "personal" },
  { url: "https://www.livemint.com/rss/money", sourceName: "Livemint Personal Finance", category: "personal" },
  { url: "https://www.theverge.com/rss/index.xml", sourceName: "The Verge", category: "highlights" },
  { url: "https://www.wired.com/feed/rss", sourceName: "Wired", category: "highlights" },
  { url: "https://economictimes.indiatimes.com/markets/stocks/rssfeeds/2146842.cms", sourceName: "Economic Times Stocks", category: "portfolio" },
  { url: "https://economictimes.indiatimes.com/news/company/rssfeeds/2143429.cms", sourceName: "Economic Times Companies", category: "portfolio" },
  { url: "https://www.livemint.com/rss/companies", sourceName: "Livemint Companies", category: "portfolio" },
  { url: "https://www.livemint.com/rss/markets", sourceName: "Livemint Markets", category: "portfolio" },
  { url: "https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=100003114", sourceName: "CNBC", category: "portfolio" },
];

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
});

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>?/gm, " ").replace(/\s+/g, " ").trim();
}

function extractImage(item: any): string | null {
  if (item["media:content"]?.["@_url"]) return item["media:content"]["@_url"];
  if (Array.isArray(item["media:content"]) && item["media:content"][0]?.["@_url"]) {
    return item["media:content"][0]["@_url"];
  }
  if (item["media:thumbnail"]?.["@_url"]) return item["media:thumbnail"]["@_url"];
  if (item.enclosure?.["@_url"] && String(item.enclosure?.["@_type"] || "").startsWith("image")) {
    return item.enclosure["@_url"];
  }
  const rawDesc = String(item.description || item["content:encoded"] || "");
  const imgMatch = rawDesc.match(/<img[^>]+src=["']([^"']+)["']/i);
  return imgMatch ? imgMatch[1] : null;
}

function makeId(url: string): string {
  let hash = 0;
  for (let i = 0; i < url.length; i++) {
    hash = (hash << 5) - hash + url.charCodeAt(i);
    hash |= 0;
  }
  return `art_${Math.abs(hash).toString(36)}`;
}

function classifyEvent(title: string, description = "") {
  const text = `${title} ${description}`.toLowerCase();
  if (/(q1|q2|q3|q4|\bprofit\b|\brevenue\b|\bebitda\b|\bresults\b|\bearnings\b)/.test(text)) return "Earnings";
  if (/(order|contract|acquisition|merger|deal|partnership|stake)/.test(text)) return "Orders & Deals";
  if (/(sebi|rbi|fda|penalty|notice|probe|tax|court)/.test(text)) return "Regulatory";
  if (/(capex|plant|facility|launch|expansion|ipo|new product)/.test(text)) return "Expansion";
  return "Market Move";
}

function classifySentiment(title: string, description = "") {
  const text = `${title} ${description}`.toLowerCase();
  if (/(\bsurge\b|\bjump\b|\bbeat\b|\brecord\b|\bgrowth\b|\bprofit rises\b|\bwins\b|\bupgrade\b|\brally\b|\bapproval\b|\bbuy\b)/.test(text)) return "positive";
  if (/(\bfall\b|\bdrop\b|\bslump\b|\bloss\b|\bpenalty\b|\bprobe\b|\bcut\b|\bdowngrade\b|\brecall\b|\bmiss\b|\blawsuit\b)/.test(text)) return "risk";
  return "neutral";
}

function classifyEntryType(sourceName: string, title: string, description = "") {
  const text = `${sourceName} ${title} ${description}`.toLowerCase();
  if (
    /\b(bse|nse)\b/.test(text) ||
    /(agm|board meeting|annual report|unaudited|audited|dividend|bonus|split|allotment|resignation|appointment|outcome of board|filing)/.test(text)
  ) {
    return "announcement";
  }
  return "news";
}

async function ingestFeeds(env: Env): Promise<void> {
  const eventRows = await env.DB.prepare(
    `SELECT id, keywords_json FROM events`,
  ).all();
  const events = (eventRows.results || []).map((event: any) => ({
    id: String(event.id),
    keywords: JSON.parse(String(event.keywords_json || "[]")) as string[],
  }));

  for (const feed of RSS_FEEDS) {
    let added = 0;
    try {
      const res = await fetch(feed.url, {
        headers: {
          "User-Agent": "Mozilla/5.0 (compatible; InkbyteNews/1.0; +https://YOUR_DOMAIN.com)",
          Accept: "application/rss+xml, application/xml, text/xml;q=0.9, */*;q=0.8",
        },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const xml = await res.text();
      const parsed = parser.parse(xml);
      const rawItems = parsed?.rss?.channel?.item || parsed?.feed?.entry || [];
      const items = Array.isArray(rawItems) ? rawItems.slice(0, 25) : [rawItems];

      for (const item of items) {
        if (!item || typeof item !== "object") continue;

        const title = stripHtml(String(item.title || ""));
        const sourceUrl = String(item.link?.["@_href"] || item.link || "").trim();
        if (!title || !sourceUrl) continue;

        const description = stripHtml(String(item.description || item["content:encoded"] || item.summary || "")).slice(0, 240);
        const summary = stripHtml(String(item["content:encoded"] || item.description || item.summary || title)).slice(0, 650);
        const imageUrl = extractImage(item);
        const rawPublishedAt = item.pubDate || item.published || item.updated || "";
        const parsedPublishedAt = rawPublishedAt ? new Date(rawPublishedAt) : new Date();
        const publishedAt = Number.isNaN(parsedPublishedAt.getTime())
          ? new Date().toISOString()
          : parsedPublishedAt.toISOString();
        const searchableText = `${title} ${description}`.toLowerCase();
        const matchedEvent = events.find((event) =>
          event.keywords.some((keyword) =>
            searchableText.includes(String(keyword).toLowerCase()),
          ),
        );
        const eventId = matchedEvent?.id || null;

        const result = await env.DB.prepare(
          `INSERT OR IGNORE INTO articles
           (id, title, description, summary, image_url, source_name, source_url, category, published_at, event_id)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        )
          .bind(
            makeId(sourceUrl),
            title,
            description,
            summary || title,
            imageUrl,
            feed.sourceName,
            sourceUrl,
            feed.category,
            publishedAt,
            eventId,
          )
          .run();

        if (result.meta?.changes) {
          added++;
          if (eventId) {
            await env.DB.prepare(
              `UPDATE events SET updated_at = CURRENT_TIMESTAMP WHERE id = ?`,
            ).bind(eventId).run();
          }
        }
      }

      await env.DB.prepare(
        `INSERT INTO feed_logs (feed_url, status, items_added) VALUES (?, 'ok', ?)`,
      )
        .bind(feed.url, added)
        .run();
    } catch (err: any) {
      await env.DB.prepare(
        `INSERT INTO feed_logs (feed_url, status, items_added, error_message) VALUES (?, 'error', 0, ?)`,
      )
        .bind(feed.url, String(err?.message || err))
        .run();
    }
  }
}

export default {
  async scheduled(_event: ScheduledEvent, env: Env, ctx: ExecutionContext) {
    ctx.waitUntil(ingestFeeds(env));
  },

  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, {
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
        },
      });
    }

    if (url.pathname === "/api/news") {
      const category = url.searchParams.get("category");
      const q = url.searchParams.get("q");
      const limit = Math.min(Number(url.searchParams.get("limit") || 30), 100);

      let query = "SELECT a.*, e.sector_impact_json, e.related_slugs_json, e.ripple_chain_json FROM articles a LEFT JOIN events e ON e.id = a.event_id";
      const params: (string | number)[] = [];
      const where: string[] = [];

      if (category && category !== "all" && category !== "latest") {
        where.push("a.category = ?");
        params.push(category);
      }
      if (q) {
        where.push("(a.title LIKE ? OR a.summary LIKE ?)");
        params.push(`%${q}%`, `%${q}%`);
      }
      if (where.length) query += ` WHERE ${where.join(" AND ")}`;
      query += " ORDER BY a.published_at DESC LIMIT ?";
      params.push(limit);

      const { results } = await env.DB.prepare(query).bind(...params).all();
      const articles = (results || []).map((article: any) => ({
        ...article,
        sector_impact: article.sector_impact_json
          ? JSON.parse(String(article.sector_impact_json))
          : null,
        related_slugs: article.related_slugs_json
          ? JSON.parse(String(article.related_slugs_json))
          : [],
        ripple_chain: article.ripple_chain_json
          ? JSON.parse(String(article.ripple_chain_json))
          : [],
      }));

      return new Response(JSON.stringify({ articles }), {
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
          "Cache-Control": "public, max-age=180, s-maxage=300",
        },
      });
    }

    if (url.pathname === "/api/ingest-now") {
      await ingestFeeds(env);
      return new Response(JSON.stringify({ ok: true, message: "Feeds ingested" }), {
        headers: { "Content-Type": "application/json" },
      });
    }

    if (url.pathname === "/api/events") {
      const category = url.searchParams.get("category");
      const region = url.searchParams.get("region");
      const clauses: string[] = [];
      const params: string[] = [];
      if (category) {
        clauses.push("e.category = ?");
        params.push(category);
      }
      if (region) {
        clauses.push("e.region = ?");
        params.push(region);
      }
      const where = clauses.length ? `WHERE ${clauses.join(" AND ")}` : "";
      const query = `SELECT e.*,
        COUNT(a.id) AS article_count,
        (SELECT title FROM articles WHERE event_id = e.id ORDER BY published_at DESC LIMIT 1) AS latest_headline
        FROM events e LEFT JOIN articles a ON a.event_id = e.id
        ${where}
        GROUP BY e.id
        ORDER BY CASE e.status WHEN 'live' THEN 1 WHEN 'upcoming' THEN 2 ELSE 3 END,
        e.updated_at DESC`;
      let statement = env.DB.prepare(query);
      if (params.length) statement = statement.bind(...params);
      const { results } = await statement.all();
      const events = (results || []).map((event: any) => ({
        ...event,
        keywords_json: JSON.parse(event.keywords_json || "[]"),
        stats_json: event.stats_json ? JSON.parse(event.stats_json) : [],
        affected_sectors_json: event.affected_sectors_json ? JSON.parse(event.affected_sectors_json) : [],
        related_slugs_json: event.related_slugs_json ? JSON.parse(event.related_slugs_json) : [],
        ripple_chain_json: event.ripple_chain_json ? JSON.parse(event.ripple_chain_json) : [],
        sector_impact_json: event.sector_impact_json ? JSON.parse(event.sector_impact_json) : null,
      }));
      return new Response(JSON.stringify({ events }), {
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
          "Cache-Control": "public, max-age=180, s-maxage=300",
        },
      });
    }

    if (url.pathname.startsWith("/api/events/")) {
      const slug = decodeURIComponent(url.pathname.replace("/api/events/", ""));
      const eventResult = await env.DB.prepare(
        `SELECT * FROM events WHERE slug = ?`,
      ).bind(slug).first();
      if (!eventResult) {
        return new Response(JSON.stringify({ error: "Event not found" }), {
          status: 404,
          headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" },
        });
      }
      const articles = await env.DB.prepare(
        `SELECT a.*, e.sector_impact_json FROM articles a
         LEFT JOIN events e ON e.id = a.event_id
         WHERE a.event_id = ? ORDER BY a.published_at DESC`,
      ).bind(eventResult.id).all();
      const timelineArticles = (articles.results || []).map((article: any) => ({
        ...article,
        sector_impact: article.sector_impact_json
          ? JSON.parse(String(article.sector_impact_json))
          : null,
      }));
      return new Response(JSON.stringify({
        event: {
          ...eventResult,
          keywords_json: JSON.parse(String(eventResult.keywords_json || "[]")),
          stats_json: eventResult.stats_json ? JSON.parse(String(eventResult.stats_json)) : [],
          affected_sectors_json: eventResult.affected_sectors_json ? JSON.parse(String(eventResult.affected_sectors_json)) : [],
          related_slugs_json: eventResult.related_slugs_json ? JSON.parse(String(eventResult.related_slugs_json)) : [],
          ripple_chain_json: eventResult.ripple_chain_json ? JSON.parse(String(eventResult.ripple_chain_json)) : [],
          sector_impact_json: eventResult.sector_impact_json ? JSON.parse(String(eventResult.sector_impact_json)) : null,
        },
        articles: timelineArticles,
      }), {
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
          "Cache-Control": "public, max-age=180, s-maxage=300",
        },
      });
    }

    if (url.pathname === "/api/company-news") {
      const company = url.searchParams.get("q")?.trim();
      const days = Math.min(Math.max(Number(url.searchParams.get("days") || "30"), 1), 180);
      const aliases = (url.searchParams.get("aliases") || "")
        .split(",")
        .map((alias) => alias.trim())
        .filter(Boolean);
      const terms = [...new Set([company, ...aliases].filter(Boolean) as string[])];
      if (!company) {
        return new Response(JSON.stringify({ articles: [], expanded_from_days: false, related_world_event: null }), {
          headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*", "Cache-Control": "public, max-age=300, s-maxage=900" },
        });
      }

      const buildSearch = async (windowDays: number | null) => {
        const clauses = terms.flatMap(() => [
          "LOWER(title) LIKE ?",
          "LOWER(description) LIKE ?",
          "LOWER(summary) LIKE ?",
        ]);
        const params: string[] = [];
        terms.forEach((term) => {
          const pattern = `%${term.toLowerCase()}%`;
          params.push(pattern, pattern, pattern);
        });
        const dateClause = windowDays
          ? ` AND published_at >= datetime('now', ?)`
          : "";
        if (windowDays) params.push(`-${windowDays} days`);
        const statement = env.DB.prepare(
          `SELECT id, title, description, summary, image_url as imageUrl,
            source_name as sourceName, source_url as sourceUrl, category, published_at as publishedAt
           FROM articles
           WHERE (${clauses.join(" OR ")})${dateClause}
           ORDER BY datetime(published_at) DESC
           LIMIT 50`,
        ).bind(...params);
        return await statement.all();
      };

      let result = await buildSearch(days);
      let expanded = false;
      if (!(result.results || []).length && days < 90) {
        result = await buildSearch(90);
        expanded = true;
      }
      if (!(result.results || []).length) {
        result = await buildSearch(180);
        expanded = true;
      }
      if (!(result.results || []).length) {
        result = await buildSearch(null);
        expanded = true;
      }

      const articles = (result.results || []).map((article: any) => {
        const sourceName = String(article.sourceName || "");
        const title = String(article.title || "");
        const description = String(article.description || "");
        return {
          ...article,
          image_url: article.imageUrl,
          source_name: sourceName,
          source_url: article.sourceUrl,
          published_at: article.publishedAt,
          entry_type: classifyEntryType(sourceName, title, description),
          event_tag: classifyEvent(title, description),
          sentiment: classifySentiment(title, description),
        };
      });
      articles.sort((a: any, b: any) =>
        new Date(b.published_at).getTime() - new Date(a.published_at).getTime(),
      );

      const eventRows = await env.DB.prepare(
        `SELECT slug, title, status, category, keywords_json, region
         FROM events ORDER BY updated_at DESC`,
      ).all();
      const searchText = `${company} ${aliases.join(" ")}`.toLowerCase();
      let relatedEvent: any = null;
      for (const event of (eventRows.results || []) as any[]) {
        const keywords = JSON.parse(String(event.keywords_json || "[]")) as string[];
        const categoryText = `${event.category} ${event.region}`.toLowerCase();
        if (
          keywords.some((keyword) => searchText.includes(String(keyword).toLowerCase())) ||
          ((searchText.includes("hdfc") || searchText.includes("bank")) &&
            (String(event.slug).includes("rbi") || String(event.slug).includes("budget")))
        ) {
          relatedEvent = { slug: event.slug, title: event.title, status: event.status };
          break;
        }
        if (categoryText.includes(company.toLowerCase())) {
          relatedEvent = { slug: event.slug, title: event.title, status: event.status };
          break;
        }
      }

      return new Response(JSON.stringify({
        articles,
        expanded_from_days: expanded,
        related_world_event: relatedEvent,
      }), {
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
          "Cache-Control": "public, max-age=300, s-maxage=900",
        },
      });
    }

    if (url.pathname === "/api/local-news") {
      const city = url.searchParams.get("city")?.trim() || "Patna";
      const d1 = await env.DB.prepare(
        `SELECT id, title, description, summary, image_url as imageUrl,
          source_name as sourceName, source_url as sourceUrl, category, published_at as publishedAt
         FROM articles
         WHERE LOWER(title) LIKE ? OR LOWER(description) LIKE ? OR LOWER(summary) LIKE ?
         ORDER BY datetime(published_at) DESC LIMIT 12`,
      ).bind(`%${city.toLowerCase()}%`, `%${city.toLowerCase()}%`, `%${city.toLowerCase()}%`).all();

      const d1Articles = (d1.results || []).map((article: any) => ({
        ...article,
        image_url: article.imageUrl,
        source_name: article.sourceName,
        source_url: article.sourceUrl,
        published_at: article.publishedAt,
      }));
      let fallbackArticles: any[] = [];

      if (d1Articles.length < 4) {
        try {
          const googleUrl = `https://news.google.com/rss/search?q=${encodeURIComponent(`${city} when:3d`)}&hl=en-IN&gl=IN&ceid=IN:en`;
          const response = await fetch(googleUrl, {
            headers: {
              "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/126 Safari/537.36",
              Accept: "application/rss+xml, application/xml, text/xml;q=0.9, */*;q=0.8",
            },
          });
          if (response.ok) {
            const parsed = parser.parse(await response.text());
            const items = parsed?.rss?.channel?.item;
            const rows = Array.isArray(items) ? items.slice(0, 12) : items ? [items] : [];
            fallbackArticles = rows.map((item: any) => {
              const title = stripHtml(String(item.title || ""));
              const sourceUrl = String(item.link?.["@_href"] || item.link || "").trim();
              const description = stripHtml(String(item.description || item.summary || ""));
              const sourceName = stripHtml(String(item.source?.["#text"] || item.source || "Google News"));
              return {
                id: makeId(sourceUrl || `${city}-${title}`),
                title,
                description,
                summary: stripHtml(String(item.description || item.summary || title)).slice(0, 650) || title,
                image_url: extractImage(item),
                source_name: sourceName,
                source_url: sourceUrl,
                category: "latest",
                published_at: item.pubDate ? new Date(item.pubDate).toISOString() : new Date().toISOString(),
              };
            }).filter((article: any) => article.title && article.source_url);
          }
        } catch (error) {
          console.error("Local news fallback failed", error);
        }
      }

      const combined = [...d1Articles, ...fallbackArticles];
      const articles = [...new Map(combined.map((article) => [article.source_url || article.sourceUrl, article])).values()]
        .sort((a: any, b: any) =>
          new Date(b.published_at || b.publishedAt).getTime() -
          new Date(a.published_at || a.publishedAt).getTime(),
        )
        .slice(0, 12);

      return new Response(JSON.stringify({ city, articles }), {
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
          "Cache-Control": "public, max-age=300, s-maxage=600",
        },
      });
    }

    if (url.pathname === "/api/feed-status") {
      const feeds = await env.DB.prepare(
        `SELECT feed_url, status, items_added, error_message, ran_at
         FROM feed_logs ORDER BY ran_at DESC LIMIT 25`,
      ).all();
      const categories = await env.DB.prepare(
        `SELECT category, COUNT(*) as count, MAX(published_at) as latest
         FROM articles GROUP BY category ORDER BY latest DESC`,
      ).all();
      return new Response(JSON.stringify({
        feeds: feeds.results,
        categories: categories.results,
      }), {
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
          "Cache-Control": "no-store",
        },
      });
    }

    return new Response("Not Found", { status: 404 });
  },
};
