"use client";

import { Menu, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { siteConfig } from "@/config/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
      if (event.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  useEffect(() => {
    if (searchOpen) inputRef.current?.focus();
  }, [searchOpen]);

  const submitSearch = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    setSearchOpen(false);
    setQuery("");
    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between px-5 lg:px-10">
        <a href="/" className="flex items-center gap-2 text-xl font-black tracking-tight">
          <span className="grid h-9 w-9 rotate-45 place-items-center rounded-lg bg-vermilion">
            <span className="-rotate-45 text-sm text-white">I</span>
          </span>
          {siteConfig.name}
        </a>
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {siteConfig.menu.map((item) => (
            <a
              key={item.label}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`relative text-xs font-semibold uppercase tracking-wide transition-colors ${
                isActive(item.href)
                  ? "text-ink font-bold after:absolute after:left-0 after:right-0 after:-bottom-1.5 after:h-[2px] after:rounded-full after:bg-vermilion"
                  : "text-[#555555] hover:text-ink"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="flex h-10 items-center gap-2 rounded-full border border-line px-3 text-xs font-bold text-muted hover:border-vermilion"
            aria-label="Open global search"
          >
            <Search size={16} />
            <span className="hidden lg:inline">Search</span>
            <kbd className="hidden rounded border border-line px-1.5 py-0.5 text-[10px] lg:inline">⌘K</kbd>
          </button>
          <button className="md:hidden" onClick={() => setOpen((value) => !value)} aria-label="Toggle menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {searchOpen && (
        <div className="fixed inset-0 z-[60] bg-black/30 px-5 pt-24 backdrop-blur-sm" onMouseDown={() => setSearchOpen(false)}>
          <form
            onSubmit={submitSearch}
            onMouseDown={(event) => event.stopPropagation()}
            className="mx-auto flex max-w-2xl items-center rounded-full bg-white p-2 shadow-2xl"
            role="search"
          >
            <Search size={18} className="ml-4 text-muted" />
            <input
              ref={inputRef}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="min-w-0 flex-1 px-4 py-3 text-sm outline-none"
              placeholder="Search all news..."
            />
            <button type="submit" className="rounded-full bg-vermilion px-5 py-3 text-sm font-bold text-white">Search</button>
          </form>
        </div>
      )}
      {open && (
        <nav className="border-t border-line px-5 py-5 md:hidden" aria-label="Mobile navigation">
          {siteConfig.menu.map((item) => (
            <a
              key={item.label}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`block py-2.5 text-base ${isActive(item.href) ? "rounded-xl bg-vermilion/10 px-4 font-bold text-vermilion" : "px-4 text-ink"}`}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
