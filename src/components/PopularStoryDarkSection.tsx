"use client";

import { ArrowUpRight } from "lucide-react";
import type { NewsArticle } from "@/data/mockNews";
import { useNewsModal } from "@/context/NewsModalContext";

export function PopularStoryDarkSection({ articles }: { articles: NewsArticle[] }) {
  const { openArticle } = useNewsModal();
  const [featured, ...rest] = articles;
  if (!featured) return null;

  return (
    <section className="bg-charcoal py-6 text-white">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <div className="mb-10 flex items-end justify-between">
          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">Popular Story</h2>
          <a href="/world-events" className="flex items-center gap-2 rounded-full bg-vermilion px-5 py-3 text-sm font-bold text-white">
            See more news <ArrowUpRight size={16} />
          </a>
        </div>

        <button type="button" onClick={() => openArticle(featured)} className="group grid w-full text-left overflow-hidden rounded-[30px] border border-[#2A2A2A] md:grid-cols-[58%_42%]">
          <div className="relative min-h-[420px] overflow-hidden">
            <img src={featured.imageUrl} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
            <span className="absolute bottom-0 left-0 grid h-16 w-16 place-items-center rounded-tr-2xl bg-white text-ink"><ArrowUpRight /></span>
          </div>
          <div className="flex flex-col justify-between p-8 md:p-12">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-vermilion">{featured.category}</p>
            <div>
              <h3 className="text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl">{featured.title}</h3>
              <p className="mt-5 text-base leading-relaxed text-[#A3A3A3] line-clamp-3">{featured.description}</p>
            </div>
            <p className="text-sm font-bold">{featured.sourceName}</p>
          </div>
        </button>

        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {rest.slice(0, 3).map((article) => (
            <button key={article.id} type="button" onClick={() => openArticle(article)} className="grid w-full text-left grid-cols-[130px_1fr] gap-4 rounded-2xl border border-[#2A2A2A] p-3">
              <div className="relative min-h-36 overflow-hidden rounded-xl">
                <img src={article.imageUrl} alt="" className="h-full w-full object-cover" />
                <span className="absolute bottom-0 left-0 grid h-9 w-9 place-items-center bg-white text-ink"><ArrowUpRight size={15} /></span>
              </div>
              <div className="flex flex-col justify-center">
                <h3 className="text-base font-bold leading-tight">{article.title}</h3>
                <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#A3A3A3]">{article.description}</p>
                <p className="mt-3 text-xs font-bold text-white">{article.sourceName}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

