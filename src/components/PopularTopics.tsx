const topics = ["AI", "India", "Startups", "Markets", "Energy", "Budget", "FinTech", "Defence", "Climate", "Tech", "Space", "Economy", "Crypto", "Health", "EV", "Trade", "Gold", "Jobs"];

export function PopularTopics() {
  return (
    <section className="mx-auto w-full max-w-[1400px] px-5 lg:px-10">
      <h2 className="text-3xl font-bold tracking-tight text-ink">Popular Topics</h2>
      <div className="mt-5 flex flex-wrap gap-2">
        {topics.map((topic) => (
          <a
            key={topic}
            href={`/topics?tag=${encodeURIComponent(topic.toLowerCase())}`}
            className="cursor-pointer rounded-full border border-line bg-white px-4 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-vermilion hover:bg-vermilion hover:text-white"
          >
            {topic}
          </a>
        ))}
      </div>
    </section>
  );
}
