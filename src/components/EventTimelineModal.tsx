"use client";

import { useEffect, useMemo, useState } from "react";
import { X } from "lucide-react";
import type { WorldEvent } from "@/data/mockEvents";
import type { NewsArticle } from "@/data/mockNews";
import { useNewsModal } from "@/context/NewsModalContext";

type Props = {
  event: WorldEvent | null;
  articles: NewsArticle[];
  onClose: () => void;
};

function formatDate(publishedAt: string) {
  return new Date(publishedAt).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function countdown(targetDate: string | null) {
  if (!targetDate) return "";
  const days = Math.ceil((new Date(targetDate).getTime() - Date.now()) / 86400000);
  return days <= 0 ? "Presentation day" : `${days} days left`;
}

export function EventTimelineModal({ event, articles, onClose }: Props) {
  const { openArticle } = useNewsModal();
  const [sortNewest, setSortNewest] = useState(true);

  useEffect(() => {
    if (!event) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (eventKey: KeyboardEvent) => {
      if (eventKey.key === "Escape") onClose();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [event, onClose]);

  const timeline = useMemo(
    () =>
      [...articles].sort((a, b) => {
        const diff = new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
        return sortNewest ? diff : -diff;
      }),
    [articles, sortNewest],
  );

  if (!event) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onMouseDown={(mouseEvent) => {
        if (mouseEvent.target === mouseEvent.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="event-timeline-title"
    >
      <article className="relative flex max-h-[85vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl">
        <header className="sticky top-0 z-10 flex items-start justify-between border-b border-line bg-white px-5 py-4 md:px-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-vermilion">
                {event.category.replace("-", " ")}
              </span>
              <span className="rounded-full bg-[#F3F3F3] px-2.5 py-1 text-[10px] font-bold text-ink">
                {event.status === "live" ? "LIVE" : event.status === "upcoming" ? "UPCOMING" : "RESOLVED"}
              </span>
              <span className="text-[10px] font-bold text-[#777]">{event.region}</span>
            </div>
            <h2 id="event-timeline-title" className="mt-1.5 text-xl font-bold leading-tight text-ink">
              {event.title}
            </h2>
          </div>
          <button type="button" onClick={onClose} className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-ink" aria-label="Close timeline">
            <X size={18} />
          </button>
        </header>

        <div className="overflow-y-auto p-5 md:p-6">
          <div className="rounded-2xl border border-line bg-[#FAFAFA] p-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-vermilion">Why This Matters</p>
            <p className="mt-2 text-sm leading-relaxed text-[#555]">{event.context_summary}</p>
          </div>

          {event.stats_json.length ? (
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {event.stats_json.map((stat) => (
                <div key={stat.label} className="rounded-xl border border-line bg-white p-3">
                  <p className="text-[9px] font-bold uppercase tracking-wider text-[#777]">{stat.label}</p>
                  <p className="mt-1 text-xs font-bold text-ink">{stat.value}</p>
                </div>
              ))}
            </div>
          ) : null}

          {event.ripple_chain_json?.length ? (
            <div className="mt-4 grid grid-cols-1 gap-2 md:grid-cols-3">
              {event.ripple_chain_json.map((ripple, index) => (
                <div key={ripple.step} className="rounded-xl border border-line bg-white p-3">
                  <div className="flex items-center gap-2">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-vermilion text-[9px] font-bold text-white">{index + 1}</span>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-vermilion">{ripple.step}</p>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#555]">{ripple.detail}</p>
                </div>
              ))}
            </div>
          ) : null}

          <div className="mt-5 flex items-center justify-between gap-3">
            <h3 className="text-sm font-bold text-ink">Timeline Updates</h3>
            <div className="flex rounded-full bg-[#F3F3F3] p-1">
              <button type="button" onClick={() => setSortNewest(true)} className={`rounded-full px-3 py-1.5 text-[10px] font-bold ${sortNewest ? "bg-vermilion text-white" : "text-ink"}`}>Newest First</button>
              <button type="button" onClick={() => setSortNewest(false)} className={`rounded-full px-3 py-1.5 text-[10px] font-bold ${!sortNewest ? "bg-vermilion text-white" : "text-ink"}`}>Oldest First</button>
            </div>
          </div>

          <div className="relative mt-4 ml-2 border-l-2 border-line pl-6">
            {timeline.map((article) => (
              <button
                key={article.id}
                type="button"
                onClick={() => openArticle(article)}
                className="relative mb-5 block w-full text-left last:mb-0"
              >
                <span className="absolute -left-[29px] top-5 h-3 w-3 rounded-full border-2 border-white bg-vermilion" />
                <article className="grid gap-3 rounded-2xl border border-line p-3 md:grid-cols-[120px_1fr]">
                  {article.imageUrl ? (
                    <img src={article.imageUrl} alt="" className="h-28 w-full rounded-xl object-cover md:h-full" />
                  ) : null}
                  <div>
                    <p className="text-[10px] font-bold text-vermilion">{formatDate(article.publishedAt)}</p>
                    <h4 className="mt-1.5 text-base font-bold leading-tight text-ink">{article.title}</h4>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted">{article.description}</p>
                    <span className="mt-2 inline-flex rounded-full bg-[#F3F3F3] px-2.5 py-1 text-[10px] font-bold text-ink">{article.sourceName}</span>
                  </div>
                </article>
              </button>
            ))}
            {!timeline.length ? (
              <p className="py-6 text-sm text-muted">Timeline updates will appear after the next live feed ingestion.</p>
            ) : null}
          </div>
        </div>
      </article>
    </div>
  );
}
