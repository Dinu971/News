import type { NewsArticle } from "./mockNews";

export type CompanyProfile = {
  name: string;
  ticker: string;
  sector: string;
};

export const popularCompanies: CompanyProfile[] = [
  { name: "Reliance Industries", ticker: "NSE: RELIANCE", sector: "Conglomerate / Energy" },
  { name: "TCS", ticker: "NSE: TCS", sector: "Information Technology" },
  { name: "HDFC Bank", ticker: "NSE: HDFCBANK", sector: "Private Banking" },
  { name: "Tata Motors", ticker: "NSE: TATAMOTORS", sector: "Automobiles" },
  { name: "Infosys", ticker: "NSE: INFY", sector: "Information Technology" },
  { name: "Avalon Technologies", ticker: "NSE: AVALON", sector: "Electronic Manufacturing" },
  { name: "Kaynes Technology", ticker: "NSE: KAYNES", sector: "Electronic Systems" },
  { name: "Nvidia", ticker: "NASDAQ: NVDA", sector: "Semiconductors" },
  { name: "Apple", ticker: "NASDAQ: AAPL", sector: "Consumer Technology" },
];

const image = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=85`;

export const mockCompanyNews: Record<string, NewsArticle[]> = {
  "Reliance Industries": [
    { id: "ril-1", title: "Reliance expands retail and energy investment plans", description: "The group outlines fresh capital spending across retail, digital services and cleaner energy.", summary: "Reliance Industries has outlined a wider investment plan spanning consumer businesses, digital platforms and cleaner energy assets. Management expects domestic demand, retail scale and energy transition projects to support medium-term growth. The update matters because capital allocation can influence earnings visibility across several listed subsidiaries. The key takeaway is that execution across retail and energy remains central to the investment case.", imageUrl: image("photo-1497366754035-f200968a6e72"), sourceName: "Economic Times", sourceUrl: "https://economictimes.indiatimes.com/", category: "portfolio", publishedAt: "2026-12-18T11:30:00Z" },
    { id: "ril-2", title: "Reliance Retail reports stronger festival demand", description: "Store expansion and online ordering helped the retail division maintain momentum.", summary: "Reliance Retail reported improved festival-period demand across discretionary categories and essential goods. Store expansion and faster digital fulfilment supported broader customer reach. The result matters for consumer sentiment and the wider organised-retail sector. The key takeaway is that scale and delivery infrastructure are becoming more important than store count alone.", imageUrl: image("photo-1441986300917-64674bd600d8"), sourceName: "Livemint", sourceUrl: "https://www.livemint.com/", category: "portfolio", publishedAt: "2026-11-12T09:15:00Z" },
    { id: "ril-3", title: "Reliance advances its green energy manufacturing programme", description: "Solar components and storage investments move into a new execution phase.", summary: "Reliance is advancing green-energy manufacturing projects covering solar modules, storage and related components. The company is linking domestic capacity expansion with long-term energy-transition demand. The investment is relevant because cost reduction and supply reliability can determine project returns. The key takeaway is that execution milestones matter more than announced capacity alone.", imageUrl: image("photo-1473341304170-971dccb5ac1e"), sourceName: "CNBC", sourceUrl: "https://www.cnbc.com/", category: "portfolio", publishedAt: "2026-09-08T14:20:00Z" },
  ],
  "TCS": [
    { id: "tcs-1", title: "TCS wins a multi-year digital transformation mandate", description: "The contract expands work in cloud modernisation and enterprise AI.", summary: "TCS has secured a multi-year mandate to modernise applications and expand digital operations for a global client. The work includes cloud migration, data integration and responsible AI pilots. The win matters because enterprise transformation budgets remain a core driver of IT-services growth. The key takeaway is that deal quality and AI monetisation will be closely watched.", imageUrl: image("photo-1516321318423-f06f85e504b3"), sourceName: "The Hindu Business", sourceUrl: "https://www.thehindu.com/business/", category: "portfolio", publishedAt: "2026-12-15T10:00:00Z" },
    { id: "tcs-2", title: "TCS outlines cautious enterprise technology outlook", description: "Management highlights resilient demand alongside tighter project approvals.", summary: "TCS management expects stable but selective enterprise technology spending across major markets. Cloud programmes continue while discretionary projects face longer approval cycles. The outlook matters for Nifty IT valuation and hiring trends. The key takeaway is that discipline and deal conversion may outweigh broad revenue growth this quarter.", imageUrl: image("photo-1522071820081-009f0129c71c"), sourceName: "Economic Times", sourceUrl: "https://economictimes.indiatimes.com/", category: "portfolio", publishedAt: "2026-10-21T08:40:00Z" },
  ],
  "HDFC Bank": [
    { id: "hdfc-1", title: "HDFC Bank balances credit growth with liquidity discipline", description: "Loan growth remains strong while deposit mobilisation stays a priority.", summary: "HDFC Bank is balancing credit expansion with deposit growth and funding discipline after integration-related adjustments. Management is prioritising asset quality and sustainable growth over rapid loan expansion. The update matters for banking-sector margins and competition for retail deposits. The key takeaway is that balance-sheet quality should remain the central focus for investors.", imageUrl: image("photo-1556761175-b413da4baf72"), sourceName: "Livemint", sourceUrl: "https://www.livemint.com/", category: "portfolio", publishedAt: "2026-12-10T13:10:00Z" },
    { id: "hdfc-2", title: "HDFC Bank expands digital lending services", description: "New customer journeys aim to shorten loan approvals and improve access.", summary: "HDFC Bank is expanding digital lending journeys for retail and small-business customers. Faster verification and credit assessment may improve approval speed while requiring robust risk controls. The initiative matters as banks compete on convenience and credit quality. The key takeaway is that digital distribution can support growth without sacrificing underwriting discipline.", imageUrl: image("photo-1563013544-824ae1b704d3"), sourceName: "CNBC", sourceUrl: "https://www.cnbc.com/", category: "portfolio", publishedAt: "2026-09-17T12:25:00Z" },
  ],
};
