export type NewsArticle = {
  id: string;
  title: string;
  description: string;
  summary: string;
  key_points?: string[];
  sector_impact?: { headwind: string[]; tailwind: string[] } | null;
  event_tag?: "Earnings" | "Orders & Deals" | "Regulatory" | "Expansion" | "Market Move";
  sentiment?: "positive" | "risk" | "neutral";
  entry_type?: "news" | "announcement";
  imageUrl: string;
  sourceName: string;
  sourceUrl: string;
  category: string;
  publishedAt: string;
};

const image = (id: string, width = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

export const mockNews: NewsArticle[] = [
  {
    id: "1",
    title: "A new era of global cities takes shape",
    description: "Urban planners are rethinking how megacities grow, move and connect through climate-ready infrastructure and more walkable neighborhoods.",
    summary: "Cities around the world are shifting from car-first expansion toward connected, climate-ready neighborhoods. New planning efforts combine public transit, denser housing and local services to reduce emissions while improving daily life. The changes matter because major urban centers house most of the global population and influence national energy use, inequality and economic growth. The key takeaway is that resilient urban design is becoming practical infrastructure rather than an experimental design trend.",
    key_points: ["Transit and walkability are central to new city plans.", "Local services may reduce emissions and commute times.", "Resilient design is increasingly treated as essential infrastructure."],
    imageUrl: image("photo-1449824913935-59a10b8d2000"),
    sourceName: "World Review",
    sourceUrl: "https://www.bbc.com/news/world",
    category: "world-events",
    publishedAt: "2026-12-26T08:30:00Z",
  },
  {
    id: "2",
    title: "Markets find fresh momentum as technology leads",
    description: "Technology shares lifted global indexes as investors reacted to earnings updates, lower inflation and improving expectations for 2027.",
    summary: "Global markets ended the session higher, led by technology companies reporting resilient demand and stronger-than-expected earnings. Investors also welcomed signs that inflation pressures are easing, creating room for steadier policy and lower borrowing costs. The move matters because technology is a major weighting in many benchmarks and its momentum can influence retirement funds, currency markets and business investment. The key takeaway is that sentiment is improving, but future gains remain dependent on earnings growth and central-bank credibility.",
    key_points: ["Technology earnings led the global market advance.", "Cooling inflation improved growth expectations.", "Sustainable gains still depend on policy and earnings."],
    imageUrl: image("photo-1611974789855-9c2a0a7236a3", 700),
    sourceName: "The Ledger",
    sourceUrl: "https://www.cnbc.com/world/",
    category: "latest",
    publishedAt: "2026-12-26T07:15:00Z",
  },
  {
    id: "3",
    title: "Inside the race to build cleaner oceans",
    description: "A new generation of marine innovators is scaling projects that recover plastic waste and restore threatened coastal ecosystems.",
    summary: "Researchers and startups are joining forces to tackle ocean pollution with collection systems, recycled materials and coastal restoration projects. Several programs now turn discarded fishing nets and plastic into durable manufacturing inputs while tracking the waste removed from waterways. The efforts matter because plastic pollution threatens marine food chains, tourism economies and vulnerable coastal communities. The key takeaway is that ocean cleanup is increasingly combining local recovery with industrial reuse.",
    key_points: ["Marine teams are combining cleanup and restoration.", "Recovered plastic is becoming a manufacturing input.", "Local coastal economies benefit from healthier waters."],
    imageUrl: image("photo-1484291470158-b8f8d608850d", 700),
    sourceName: "Ocean Journal",
    sourceUrl: "https://www.thehindu.com/sci-tech/",
    category: "highlights",
    publishedAt: "2026-12-26T06:45:00Z",
  },
  {
    id: "4",
    title: "The small islands rewriting the travel map",
    description: "Visitors are choosing quieter islands and longer stays while local communities redesign tourism around restoration and culture.",
    summary: "Small island destinations are replacing high-volume tourism with slower stays that support local businesses and protect natural resources. Community-led policies are limiting overcrowding, preserving cultural traditions and directing visitor fees toward conservation and infrastructure. This approach matters as climate exposure and overtourism put added pressure on fragile island economies. The key takeaway is that a smaller, longer and more locally beneficial travel model can protect both communities and ecosystems.",
    key_points: ["Longer stays are displacing short, high-volume trips.", "Visitor revenue is increasingly funding conservation.", "Community control is becoming central to destination planning."],
    imageUrl: image("photo-1507525428034-b723cf961d3e", 700),
    sourceName: "Atlas",
    sourceUrl: "https://www.bbc.com/travel",
    category: "personal",
    publishedAt: "2026-12-26T05:20:00Z",
  },
  {
    id: "5",
    title: "AI is changing the rhythm of modern work",
    description: "The next workplace is becoming collaborative and ambient as AI systems help teams prioritize, summarize and create.",
    summary: "Artificial intelligence is moving beyond isolated automation tools and into the daily rhythm of meetings, planning and creative work. Organizations are using it to summarize documents, surface priorities and reduce repetitive administration so employees can focus on decisions and relationships. The shift matters because productivity gains may be offset by weak governance, skills gaps or excessive monitoring. The key takeaway is that the most successful workplaces will pair capable tools with clear human oversight.",
    key_points: ["AI is shifting into everyday collaborative workflows.", "Employee oversight remains essential for responsible use.", "Training and governance determine whether gains are durable."],
    imageUrl: image("photo-1518770660439-4636190af475"),
    sourceName: "Tech Wire",
    sourceUrl: "https://techcrunch.com/",
    category: "portfolio",
    publishedAt: "2026-12-26T04:10:00Z",
  },
  {
    id: "6",
    title: "Europe's high-speed rail network enters a bold phase",
    description: "Night trains and new cross-border corridors are bringing European cities closer with faster, lower-carbon journeys.",
    summary: "European rail operators are investing in more night services and cross-border routes as travelers look for alternatives to short-haul flights. Coordinated timetables, modern rolling stock and simplified ticketing can make long-distance rail more practical for both residents and visitors. The development matters because transport is a major source of emissions and rail networks can strengthen regional connectivity. The key takeaway is that a successful network depends on coordination across operators and national borders.",
    key_points: ["New night trains expand lower-carbon travel choices.", "Cross-border ticketing remains a major practical challenge.", "Regional connectivity could improve with coordinated schedules."],
    imageUrl: image("photo-1473448912268-2022ce9509d8"),
    sourceName: "Transit",
    sourceUrl: "https://www.reuters.com/world/europe/",
    category: "world-events",
    publishedAt: "2025-12-24T09:00:00Z",
  },
  {
    id: "7",
    title: "A laboratory breakthrough brings fusion closer",
    description: "Scientists report longer and more stable experimental runs, offering a practical step toward compact fusion energy.",
    summary: "Fusion researchers have sustained experimental conditions for longer periods while reducing the instability that can interrupt reactions. Improved materials, magnetic controls and real-time measurement are helping teams turn laboratory milestones into repeatable results. The progress matters because reliable fusion could provide low-carbon, high-output power, although commercial systems remain difficult and expensive. The key takeaway is that stability improvements are important, but grid-scale deployment is still a long-term project.",
    key_points: ["Longer experimental runs improve confidence in fusion control.", "Advanced materials and sensors reduce instability.", "Commercial deployment remains a difficult long-term goal."],
    imageUrl: image("photo-1532094349884-543bc11b234d"),
    sourceName: "Science Daily",
    sourceUrl: "https://www.sciencedaily.com/",
    category: "popular",
    publishedAt: "2025-12-24T08:00:00Z",
  },
  {
    id: "8",
    title: "The neighborhood cafés shaping a quieter culture",
    description: "Independent cafés are becoming neighborhood anchors for work, conversation and a renewed sense of local community.",
    summary: "Independent cafés are adapting to changing routines by offering flexible seating, local programming and places where remote workers and neighbors can gather. Owners are mixing hospitality with community events, artist partnerships and small retail to create stable and distinctive businesses. This matters as many cities seek to restore active streets and social connection after major shifts in work patterns. The key takeaway is that everyday shared spaces can strengthen neighborhood identity and local economies.",
    key_points: ["Cafés are evolving into flexible community spaces.", "Local partnerships help independent owners stay resilient.", "Shared places support social connection and neighborhood life."],
    imageUrl: image("photo-1445116572660-236099ec97a0"),
    sourceName: "The Observer",
    sourceUrl: "https://www.thehindu.com/news/cities/",
    category: "personal",
    publishedAt: "2025-12-24T07:00:00Z",
  },
  {
    id: "9",
    title: "Bengaluru AI startup expands into enterprise automation",
    description: "A fast-growing Indian software team is scaling AI tools for manufacturing, logistics and financial operations.",
    summary: "A Bengaluru-founded AI startup is moving from pilot projects to broader enterprise deployments across manufacturing and logistics. The company builds tools that help operations teams automate document review, forecasting and routine quality checks. The expansion matters as Indian technology firms increasingly compete for global enterprise budgets while adapting products to local compliance and infrastructure needs. The key takeaway is that practical, sector-specific AI products are becoming a major startup growth opportunity.",
    key_points: ["The startup is expanding enterprise automation deployments.", "Manufacturing and logistics are its fastest-growing markets.", "Sector-specific AI products are gaining global demand."],
    imageUrl: image("photo-1522071820081-009f0129c71c"),
    sourceName: "YourStory",
    sourceUrl: "https://yourstory.com/",
    category: "startup",
    publishedAt: "2026-12-27T07:45:00Z",
  },
  {
    id: "10",
    title: "Indian climate-tech founders close a new growth round",
    description: "Investors are backing an India-led platform that helps factories track emissions and improve energy efficiency.",
    summary: "A group of climate-tech founders in India has raised fresh growth capital to expand software that measures factory emissions and energy use. The platform combines operational data with reporting tools for suppliers, regulators and enterprise customers. The funding matters because manufacturers face rising pressure to disclose environmental performance while controlling costs. The key takeaway is that measurement software is becoming a practical bridge between sustainability targets and factory operations.",
    key_points: ["The round will fund expansion across industrial markets.", "The platform connects emissions data with cost controls.", "Enterprise reporting demand is accelerating adoption."],
    imageUrl: image("photo-1497366754035-f200968a6e72"),
    sourceName: "Inc42",
    sourceUrl: "https://inc42.com/",
    category: "startup",
    publishedAt: "2026-12-27T06:30:00Z",
  },
  {
    id: "11",
    title: "Global battery startup launches a modular storage network",
    description: "The company is combining battery systems with software to support grids and commercial buildings worldwide.",
    summary: "A global battery startup has introduced a modular storage system designed for rapid deployment across commercial buildings and local grids. Its software coordinates charging, backup power and energy sales to improve reliability and reduce costs. The launch matters as electricity demand rises and intermittent renewable generation requires more flexible storage. The key takeaway is that software-enabled infrastructure may be as important as the batteries themselves.",
    key_points: ["Modular units can be deployed at different scales.", "Software manages charging, backup and energy sales.", "Storage flexibility supports renewable-heavy grids."],
    imageUrl: image("photo-1473341304170-971dccb5ac1e"),
    sourceName: "TechCrunch",
    sourceUrl: "https://techcrunch.com/category/startups/",
    category: "startup",
    publishedAt: "2026-12-27T05:15:00Z",
  },
  {
    id: "12",
    title: "Enterprise software startup sees demand across Asia",
    description: "A cross-border SaaS company is expanding after customers adopted its procurement and compliance platform.",
    summary: "A cross-border enterprise software startup is accelerating expansion across Asia after adding procurement, compliance and supplier-management customers. The company differentiates itself through localized workflows and integrations for regional finance systems. The growth matters because businesses are modernizing fragmented operations while facing more complex regulatory requirements. The key takeaway is that regional depth can be a competitive advantage in the crowded enterprise software market.",
    key_points: ["The SaaS platform is expanding across Asian markets.", "Localized integrations reduce adoption friction.", "Compliance needs are driving procurement software demand."],
    imageUrl: image("photo-1556761175-b413da4baf72"),
    sourceName: "Crunchbase News",
    sourceUrl: "https://news.crunchbase.com/",
    category: "startup",
    publishedAt: "2026-12-27T04:00:00Z",
  },
];
