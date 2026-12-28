import type { NewsArticle } from "@/data/mockNews";

export function InTheLoopTicker({ articles = [] }: { articles?: NewsArticle[] }) {
  const headlines = articles.map((article) => article.title).join("  •  ");
  return (
    <section className="relative z-10 block w-full px-5 lg:px-10">
      <div className="mx-auto max-w-[1400px]">
      <div className="relative z-10 flex h-16 w-full items-center overflow-hidden rounded-full border border-line bg-white px-2">
        <div className="shrink-0 rounded-full bg-ink px-6 py-3 text-sm font-bold text-white">In the Loop</div>
        <div className="ticker min-w-0 flex-1 overflow-hidden whitespace-nowrap pl-6">
          <span className="ticker-track text-sm font-semibold text-ink">{headlines}&nbsp;&nbsp;&nbsp;•&nbsp;&nbsp;&nbsp;{headlines}</span>
        </div>
      </div>
      </div>
    </section>
  );
}
