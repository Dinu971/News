"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { NewsArticle } from "@/data/mockNews";
import { NewsReaderModal } from "@/components/NewsReaderModal";

type NewsModalContextValue = {
  openArticle: (article: NewsArticle) => void;
  closeArticle: () => void;
};

const NewsModalContext = createContext<NewsModalContextValue | null>(null);

export function NewsModalProvider({ children }: { children: ReactNode }) {
  const [article, setArticle] = useState<NewsArticle | null>(null);

  return (
    <NewsModalContext.Provider value={{ openArticle: setArticle, closeArticle: () => setArticle(null) }}>
      {children}
      <NewsReaderModal article={article} onClose={() => setArticle(null)} />
    </NewsModalContext.Provider>
  );
}

export function useNewsModal() {
  const context = useContext(NewsModalContext);
  if (!context) throw new Error("useNewsModal must be used within NewsModalProvider");
  return context;
}
