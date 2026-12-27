"use client";

import { ArrowRight, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function HeroSearch() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const submitSearch = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (trimmed) router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <form
      onSubmit={submitSearch}
      className="relative z-10 mx-auto mt-4 flex h-11 max-w-xl rounded-full bg-white p-1 shadow-[0_12px_40px_rgba(17,17,17,.08)]"
      role="search"
    >
      <label className="flex flex-1 items-center gap-3 px-5">
        <Search size={18} className="text-muted" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          name="q"
          className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#999]"
          placeholder="Search any news that suit you"
        />
      </label>
      <button type="submit" className="flex shrink-0 items-center gap-2 rounded-full bg-vermilion px-5 py-4 text-sm font-bold text-white md:px-7">
        Search News <ArrowRight size={16} />
      </button>
    </form>
  );
}
