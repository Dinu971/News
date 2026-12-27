import type { Metadata } from "next";
import { Suspense } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { TopicsResults } from "@/components/TopicsResults";

export const metadata: Metadata = {
  title: "Popular Topics",
  description: "Cross-sector news for popular topics.",
};

export default function TopicsPage() {
  return (
    <>
      <Header />
      <Suspense fallback={<main className="mx-auto min-h-[60vh] max-w-[1400px] px-5 py-12 lg:px-10">Loading topic...</main>}>
        <TopicsResults />
      </Suspense>
      <Footer />
    </>
  );
}
