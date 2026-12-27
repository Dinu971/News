import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CompanyResearch } from "@/components/CompanyResearch";
import { StructuredData } from "@/components/StructuredData";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Search company news and six-month research timelines.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <StructuredData
        pageUrl={`${siteConfig.url}/portfolio`}
        title="Portfolio"
        description="Search company news and six-month research timelines."
        category="portfolio"
      />
      <Header />
      <CompanyResearch />
      <Footer />
    </>
  );
}
