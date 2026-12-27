"use client";

import { useEffect, useState } from "react";
import { Copy, X } from "lucide-react";
import type { NewsArticle } from "@/data/mockNews";

type Props = {
  article: NewsArticle | null;
  onClose: () => void;
};

function relativeTime(publishedAt: string) {
  const elapsed = Math.max(0, Date.now() - new Date(publishedAt).getTime());
  const hours = Math.floor(elapsed / 3600000);
  if (hours < 1) return "Just now";
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

function formatPublishDate(publishedAt: string) {
  return new Date(publishedAt).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function NewsReaderModal({ article, onClose }: Props) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!article) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [article, onClose]);

  if (!article) return null;

  const copyLink = async () => {
    const link = `${window.location.origin}/search?q=${encodeURIComponent(article.title)}`;
    await navigator.clipboard.writeText(link);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const initials = article.sourceName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm md:items-center md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reader-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <article className="relative flex max-h-[92vh] w-full max-w-[820px] flex-col overflow-hidden rounded-t-[28px] bg-white shadow-2xl md:max-h-[88vh] md:rounded-[28px]">
        <div className="flex items-center justify-between border-b border-line px-5 py-3 md:px-7">
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-vermilion px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white">
              {article.category.replace("-", " ")}
            </span>
            <span className="text-xs font-semibold text-muted">{article.sourceName} · {formatPublishDate(article.publishedAt)} · {relativeTime(article.publishedAt)}</span>
          </div>
          <button onClick={onClose} className="grid h-9 w-9 place-items-center rounded-full border border-line text-xl text-ink" aria-label="Close reader">
            <X size={18} />
          </button>
        </div>

        <div className="overflow-y-auto px-5 pb-28 pt-5 md:px-7 md:pb-24">
          <img
            src={article.imageUrl || "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1200&q=85"}
            alt=""
            className="aspect-[16/9] w-full rounded-2xl object-cover"
          />
          <h2 id="reader-title" className="mt-5 text-2xl font-bold leading-snug tracking-tight text-ink md:text-[26px]">
            {article.title}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#333333] md:text-base">{article.summary}</p>

          {article.key_points?.length ? (
            <div className="mt-5 rounded-2xl bg-[#F4F4F4] p-5">
              <h3 className="text-sm font-bold text-ink">Key Takeaways</h3>
              <ul className="mt-3 space-y-2">
                {article.key_points.map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-relaxed text-[#333333]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-vermilion" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {article.sector_impact ? (
            <div className="mt-5 rounded-2xl border border-[#E5E5E5] bg-[#FAFAFA] p-4">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-ink">India Sector Impact Matrix</span>
                <span className="text-[10px] font-medium text-muted">Educational context · Not financial advice</span>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-red-200/80 bg-red-50/60 p-3">
                  <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-red-700">
                    <span aria-hidden="true">▼</span>
                    <span>Likely Headwind</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {article.sector_impact.headwind.map((sector) => (
                      <span key={sector} className="inline-flex rounded-full border border-red-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-red-700">
                        {sector}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/60 p-3">
                  <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                    <span aria-hidden="true">▲</span>
                    <span>Potential Tailwind</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {article.sector_impact.tailwind.map((sector) => (
                      <span key={sector} className="inline-flex rounded-full border border-emerald-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                        {sector}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </div>

        <div className="absolute bottom-0 left-0 flex w-full items-center justify-between border-t border-line bg-white px-5 py-4 md:px-7">
          <div className="hidden items-center gap-3 sm:flex">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-xs font-bold text-white">{initials}</span>
            <div>
              <p className="text-xs font-bold text-ink">Source: {article.sourceName}</p>
              <p className="mt-0.5 text-[11px] text-muted">{formatPublishDate(article.publishedAt)}</p>
            </div>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <button onClick={copyLink} className="flex h-11 items-center gap-2 rounded-full border border-line px-4 text-xs font-bold text-ink">
              <Copy size={14} /> {copied ? "Copied!" : "Copy Link"}
            </button>
            <a
              href={article.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 items-center rounded-full bg-vermilion px-5 text-xs font-bold text-white hover:bg-[#e03e0d]"
            >
              Read Full Story at {article.sourceName} ↗
            </a>
          </div>
        </div>
      </article>
    </div>
  );
}
