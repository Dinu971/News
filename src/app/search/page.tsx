import type { Metadata } from "next";
import { Suspense } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SearchResults } from "@/components/SearchResults";

export const metadata: Metadata = {
  title: "Search",
  description: "Search global news across every Inkbyte category.",
  robots: { index: false, follow: true },
};

export default function SearchPage() {
  return (
    <>
      <Header />
      <Suspense
        fallback={
          <main className="mx-auto min-h-[60vh] max-w-[1400px] px-5 py-16 lg:px-10">
            <p className="text-sm font-bold text-muted">Loading search...</p>
          </main>
        }
      >
        <SearchResults />
      </Suspense>
      <Footer />
    </>
  );
}
