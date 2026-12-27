"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef } from "react";
import type { NewsArticle } from "@/data/mockNews";
import { NewsCard } from "./NewsCard";

export function LatestNewsCarousel({ articles }: { articles: NewsArticle[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (amount: number) => ref.current?.scrollBy({ left: amount, behavior: "smooth" });

  return (
    <section className="mx-auto max-w-[1400px] px-5 py-6 lg:px-10">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-vermilion">News feed</p>
          <h2 className="text-4xl font-bold tracking-tight text-ink md:text-5xl">Latest News</h2>
        </div>
        <div className="flex gap-2">
          <button onClick={() => move(-420)} className="grid h-12 w-12 place-items-center rounded-full border border-line" aria-label="Previous news"><ArrowLeft size={18} /></button>
          <button onClick={() => move(420)} className="grid h-12 w-12 place-items-center rounded-full bg-vermilion text-white" aria-label="Next news"><ArrowRight size={18} /></button>
        </div>
      </div>
      <div ref={ref} className="no-scrollbar flex snap-x gap-5 overflow-x-auto">
        {articles.map((article) => (
          <div key={article.id} className="min-w-[420px] snap-start rounded-3xl border border-line p-4">
            <NewsCard article={article} />
          </div>
        ))}
      </div>
    </section>
  );
}
