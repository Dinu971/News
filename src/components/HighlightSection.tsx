"use client";

import { ArrowUpRight } from "lucide-react";
import type { NewsArticle } from "@/data/mockNews";
import { useNewsModal } from "@/context/NewsModalContext";

export function HighlightSection({ articles }: { articles: NewsArticle[] }) {
  const { openArticle } = useNewsModal();
  const [featured, ...rest] = articles;
  if (!featured) return null;

  return (
    <section className="mx-auto max-w-[1400px] px-5 py-6 lg:px-10">
      <div className="mb-8 flex items-end justify-between">
        <h2 className="text-4xl font-bold tracking-tight text-ink md:text-5xl">Highlight</h2>
        <a href="/highlights" className="flex items-center gap-2 rounded-full bg-vermilion px-5 py-3 text-sm font-bold text-white">
          See more news <ArrowUpRight size={16} />
        </a>
      </div>

      <button type="button" onClick={() => openArticle(featured)} className="group relative block w-full min-h-[520px] overflow-hidden rounded-[32px] bg-charcoal text-left">
        <img src={featured.imageUrl} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
        <div className="absolute bottom-0 left-0 max-w-3xl p-8 text-white md:p-12">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em]">{featured.category}</p>
          <h3 className="text-4xl font-bold leading-[1.03] tracking-tight md:text-6xl">{featured.title}</h3>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 line-clamp-3">{featured.description}</p>
          <p className="mt-6 text-sm font-bold">{featured.sourceName}</p>
        </div>
        <span className="absolute bottom-0 right-0 grid h-20 w-20 place-items-center rounded-tl-[28px] bg-ink text-white"><ArrowUpRight size={30} /></span>
      </button>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {rest.slice(0, 4).map((article) => (
          <article key={article.id}>
            <button type="button" onClick={() => openArticle(article)} className="group relative block aspect-square w-full overflow-hidden rounded-[24px]">
              <img src={article.imageUrl} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <span className="absolute bottom-0 right-0 grid h-12 w-12 place-items-center rounded-tl-2xl bg-vermilion text-white"><ArrowUpRight size={18} /></span>
            </button>
            <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.16em] text-vermilion">{article.category}</p>
            <button type="button" onClick={() => openArticle(article)} className="text-left">
              <h3 className="mt-2 text-xl font-bold leading-tight tracking-tight text-ink">{article.title}</h3>
            </button>
            <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{article.description}</p>
            <p className="mt-4 text-xs font-bold text-ink">{article.sourceName}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

