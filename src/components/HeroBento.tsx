"use client";

import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import type { NewsArticle } from "@/data/mockNews";
import { useNewsModal } from "@/context/NewsModalContext";
import { LocalNewsWidget } from "@/components/LocalNewsWidget";

export function HeroBento({ articles }: { articles: NewsArticle[] }) {
  const { openArticle } = useNewsModal();
  const [activeIndex, setActiveIndex] = useState(0);

  const slides = articles.slice(0, 5);
  const activeArticle = slides[activeIndex];
  if (!slides.length) return null;

  const handlePrev = () => {
    setActiveIndex((previous) => (previous - 1 + slides.length) % slides.length);
  };
  const handleNext = () => {
    setActiveIndex((previous) => (previous + 1) % slides.length);
  };

  return (
    <section className="relative isolate mx-auto mt-5 w-full max-w-7xl px-4 sm:px-6 lg:px-6">
      <div className="grid grid-cols-1 gap-4 lg:h-[420px] lg:grid-cols-12 xl:h-[450px]">
        <div className="relative h-[320px] w-full overflow-hidden rounded-3xl bg-charcoal lg:col-span-7 lg:h-full">
          <div className="relative h-full w-full overflow-hidden rounded-3xl">
            <div
              className="flex h-full transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {slides.map((article) => (
                <div
                  key={article.id}
                  className="relative h-full w-full shrink-0 cursor-pointer"
                  onClick={() => openArticle(article)}
                >
                  <img src={article.imageUrl} alt="" className="absolute inset-0 h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                  <div className="relative z-10 flex h-full flex-col justify-end p-6 pb-16 pr-28 md:p-8 md:pb-16 md:pr-28">
                    <span className="mb-2 text-[11px] font-semibold uppercase tracking-widest text-white/80">
                      {article.category.replace("-", " ")}
                    </span>
                    <h2 className="text-2xl font-bold leading-tight text-white line-clamp-3 md:text-4xl">
                      {article.title}
                    </h2>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/85 line-clamp-2">
                      {article.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pointer-events-none absolute bottom-5 left-6 right-28 z-20 flex items-center justify-between gap-4">
            <span className="pointer-events-auto truncate text-xs font-medium text-white/95">
              {activeArticle?.sourceName}
            </span>
            <div className="pointer-events-auto flex shrink-0 items-center gap-2" onClick={(event) => event.stopPropagation()}>
              <button type="button" onClick={handlePrev} aria-label="Previous featured story" className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-black/60 p-0 text-white backdrop-blur-sm transition-colors hover:bg-vermilion">
                <ChevronLeft className="h-4 w-4 -translate-x-[0.5px]" strokeWidth={2.5} />
              </button>
              <button type="button" onClick={handleNext} aria-label="Next featured story" className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-black/60 p-0 text-white backdrop-blur-sm transition-colors hover:bg-vermilion">
                <ChevronRight className="h-4 w-4 translate-x-[0.5px]" strokeWidth={2.5} />
              </button>
              <div className="ml-1 flex items-center gap-1.5">
                {slides.map((slide, index) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Go to slide ${index + 1}`}
                    className={`h-1.5 rounded-full transition-all ${index === activeIndex ? "w-5 bg-vermilion" : "w-1.5 bg-white/50 hover:bg-white/80"}`}
                  />
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              if (activeArticle) openArticle(activeArticle);
            }}
            aria-label="Read full summary"
            className="absolute bottom-0 right-0 z-30 flex h-16 w-16 cursor-pointer items-center justify-center rounded-tl-3xl bg-vermilion text-white transition-colors hover:bg-[#e03e0d] md:h-20 md:w-20"
          >
            <ArrowUpRight className="h-7 w-7" strokeWidth={2.5} />
          </button>
        </div>

        <LocalNewsWidget />
      </div>
    </section>
  );
}
