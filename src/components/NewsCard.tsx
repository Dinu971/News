"use client";

import { ArrowUpRight } from "lucide-react";
import type { NewsArticle } from "@/data/mockNews";
import { useNewsModal } from "@/context/NewsModalContext";

export function NewsCard({ article, compact = false }: { article: NewsArticle; compact?: boolean }) {
  const { openArticle } = useNewsModal();
  return (
    <article className={compact ? "flex gap-4" : "grid grid-cols-[145px_1fr] gap-5"}>
      <button
        type="button"
        onClick={() => openArticle(article)}
        className="group relative block min-h-36 overflow-hidden rounded-2xl"
        aria-label={`Read ${article.title}`}
      >
        <img src={article.imageUrl} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <span className="absolute bottom-0 left-0 grid h-11 w-11 place-items-center bg-white text-ink">
          <ArrowUpRight size={17} />
        </span>
      </button>
      <div className="flex flex-col justify-center">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-vermilion">{article.category.replace("-", " ")}</p>
        <button type="button" onClick={() => openArticle(article)} className="text-left">
          <h3 className="text-lg font-bold leading-[1.15] tracking-tight text-ink">{article.title}</h3>
        </button>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{article.description}</p>
        <p className="mt-3 text-xs font-semibold text-ink">{article.sourceName}</p>
      </div>
    </article>
  );
}

