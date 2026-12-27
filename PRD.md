# Inkbyte News Aggregator — Product Requirements Document

## Product

Inkbyte is a global, multi-sector editorial news portal. The placeholder product name is centralized in `src/config/site.ts`.

## Navigation

The primary navigation has exactly five items: Home, World Events, Personal, Highlights, and Portfolio.

## News format

Each story includes an image, category, source name, timestamp, headline, description, concise summary, and a notched `↗` redirect button. Publisher links open in a new tab with `target="_blank"` and `rel="noopener noreferrer"`. The product does not embed video.

## Technical architecture

- Next.js App Router and TypeScript with static export
- Tailwind CSS and Lucide Icons
- Cloudflare Pages for hosting
- Cloudflare Worker scheduled every 15 minutes for RSS ingestion
- Cloudflare D1 SQLite database
- Optional Cloudflare R2 image cache

## Routes

`/`, `/world-events`, `/personal`, `/highlights`, `/portfolio`, `/about`, `/privacy-policy`, `/terms`

## Data

Mock articles provide an immediate visual preview. Production articles are exposed by `GET /api/news?category=...&q=...&limit=...`.
