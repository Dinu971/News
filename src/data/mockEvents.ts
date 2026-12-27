import { mockNews, type NewsArticle } from "./mockNews";

export type WorldEventCategory =
  | "conflicts"
  | "energy-power"
  | "markets-stocks"
  | "economy-budget"
  | "ai-tech"
  | "food-climate"
  | "business-trade"
  | "commodities-metals"
  | "currency-bonds"
  | "supply-chain-shipping";
export type MarketImpact = "bullish" | "bearish" | "volatile" | "neutral";

export type WorldEvent = {
  id: string;
  slug: string;
  title: string;
  category: WorldEventCategory;
  status: "live" | "upcoming" | "resolved";
  region: "Europe" | "India" | "Global";
  context_summary: string;
  target_date: string | null;
  keywords_json: string[];
  stats_json: Array<{ label: string; value: string }>;
  india_market_impact: MarketImpact;
  impact_reason: string;
  affected_sectors_json: string[];
  related_slugs_json?: WorldEventCategory[];
  ripple_chain_json?: Array<{ step: string; detail: string }>;
  sector_impact_json?: { headwind: string[]; tailwind: string[] };
  article_count: number;
  latest_headline?: string;
};

export const mockEvents: WorldEvent[] = [
  {
    id: "evt_india_budget_2027",
    slug: "india-union-budget-2027-28",
    title: "India Union Budget 2027–28",
    category: "economy-budget",
    status: "upcoming",
    region: "India",
    context_summary: "India's first full Union Budget after the Income-tax Act, 2025 took effect.",
    target_date: "2027-02-01",
    keywords_json: ["union budget", "budget 2027", "nirmala sitharaman", "economic survey", "halwa ceremony", "finance bill", "ltcg", "stt"],
    stats_json: [
      { label: "Expected Date", value: "Feb 1, 2027" },
      { label: "RBI Repo Rate", value: "6.00%" },
      { label: "Capex Pitch", value: "₹12.7L Cr" },
    ],
    india_market_impact: "volatile",
    impact_reason: "Possible tax relief, capex outlay (~₹12.7L Cr ask), or STT/LTCG changes directly swing Nifty 50, Defence, Infra, and Consumption stocks.",
    affected_sectors_json: ["Defence", "Infrastructure", "Consumption", "Capital Markets"],
    sector_impact_json: { headwind: ["Capital Markets"], tailwind: ["Defence", "Infrastructure", "Consumption"] },
    article_count: 3,
  },
  {
    id: "evt_rbi_mpc_feb_2027",
    slug: "rbi-mpc-policy-feb-2027",
    title: "RBI MPC Policy Meeting (Feb 3–5, 2027)",
    category: "markets-stocks",
    status: "upcoming",
    region: "India",
    context_summary: "The RBI policy meeting could reset borrowing costs and bank credit demand across India.",
    target_date: "2027-02-05",
    keywords_json: ["rbi mpc", "repo rate", "monetary policy", "reserve bank of india", "rbi governor", "calibrated tightening"],
    stats_json: [{ label: "Repo Rate", value: "6.00%" }, { label: "Window", value: "Feb 3–5" }, { label: "Bias", value: "Calibrated Tightening" }],
    india_market_impact: "volatile",
    impact_reason: "Any surprise hike or hold drives Banks, NBFCs, Auto and Realty through rate-sensitive earnings and EMIs.",
    affected_sectors_json: ["Banks", "NBFCs", "Real Estate", "Auto"],
    sector_impact_json: { headwind: ["Real Estate", "Auto"], tailwind: ["Banks", "NBFCs"] },
    article_count: 3,
  },
  {
    id: "evt_middle_east_oil",
    slug: "middle-east-crude-oil-shock",
    title: "Middle East Conflict & Crude Oil Shock",
    category: "conflicts",
    status: "live",
    region: "Europe",
    context_summary: "Middle East tensions can disrupt energy corridors and lift crude oil benchmarks.",
    target_date: null,
    keywords_json: ["iran", "israel", "middle east", "crude oil", "brent", "opec", "hormuz", "strait of hormuz"],
    stats_json: [{ label: "Oil Risk", value: "Above $100" }, { label: "India Import", value: "~88%" }, { label: "Status", value: "Live" }],
    india_market_impact: "bearish",
    impact_reason: "Oil spikes widen the deficit, weaken the Rupee, and squeeze Aviation, Paint and Tyre margins.",
    affected_sectors_json: ["Oil & Gas", "Paints", "Aviation", "Tyres"],
    sector_impact_json: { headwind: ["Aviation", "Paints", "Tyres", "OMCs"], tailwind: ["Upstream Oil", "Renewables"] },
    article_count: 5,
  },
  {
    id: "evt_russia_ukraine",
    slug: "russia-ukraine-war",
    title: "Russia–Ukraine War & Power Grid Attacks",
    category: "conflicts",
    status: "live",
    region: "Europe",
    context_summary: "Strikes on Ukrainian power and energy infrastructure are raising grid-outage and winter fuel risks across Europe.",
    target_date: null,
    keywords_json: ["ukraine", "russia", "kyiv", "power plant", "power grid", "energy infrastructure", "lng", "gas pipeline"],
    stats_json: [{ label: "Status", value: "Active Conflict" }, { label: "Region", value: "Eastern Europe" }, { label: "Updates", value: "Live Feed" }],
    india_market_impact: "bearish",
    impact_reason: "Higher imported crude/gas costs pressure Aviation, Paints, Tyres and the Rupee while upstream energy, renewables and defence may draw interest.",
    affected_sectors_json: ["Aviation", "Paints", "Tyres", "OMCs", "Upstream Oil", "Renewables", "Defence"],
    related_slugs_json: ["energy-power", "commodities-metals", "supply-chain-shipping"],
    ripple_chain_json: [
      { step: "Trigger", detail: "Strikes on power and energy infrastructure heighten grid-outage and winter fuel risks in Ukraine and Europe." },
      { step: "Global Shock", detail: "Natural gas, LNG and crude oil supply-risk premiums rise while investors pivot toward safer USD assets." },
      { step: "India Impact", detail: "Aviation, paints, tyres and the rupee face pressure while upstream energy, renewables and defence may find defensive interest." },
    ],
    sector_impact_json: { headwind: ["Aviation", "Paints", "Tyres", "OMCs"], tailwind: ["Upstream Oil", "Renewables", "Defence"] },
    article_count: 5,
  },
  {
    id: "evt_global_energy_crisis",
    slug: "global-energy-crisis",
    title: "Global Energy Crisis & LNG Supply Shocks",
    category: "energy-power",
    status: "live",
    region: "Global",
    context_summary: "Power-grid attacks, OPEC+ supply decisions and LNG shocks are raising global energy-security risks.",
    target_date: null,
    keywords_json: ["power plant", "power grid", "energy crisis", "opec", "brent crude", "natural gas", "lng", "blackout", "refinery", "coal shortage"],
    stats_json: [{ label: "Watch", value: "Energy Supply" }, { label: "Import Risk", value: "High" }, { label: "Status", value: "Live" }],
    india_market_impact: "volatile",
    impact_reason: "Higher global energy prices can increase India import costs and inflation while supporting upstream producers and renewables.",
    affected_sectors_json: ["Oil & Gas", "Power Utilities", "Renewables", "Aviation"],
    related_slugs_json: ["conflicts", "commodities-metals", "currency-bonds", "supply-chain-shipping"],
    ripple_chain_json: [
      { step: "Trigger", detail: "Power-grid disruption or supply cuts reduce available generation and fuel." },
      { step: "Global Shock", detail: "LNG, oil and coal prices rise while energy-security premiums expand." },
      { step: "India Impact", detail: "Energy-intensive sectors face cost pressure while upstream oil and renewable names may benefit." },
    ],
    sector_impact_json: { headwind: ["Aviation", "Paints", "Tyres", "OMCs"], tailwind: ["Upstream Oil", "Renewables", "Power Utilities"] },
    article_count: 4,
  },
  {
    id: "evt_ai_capex_cycle",
    slug: "global-ai-capex-tech-valuation",
    title: "Global AI Capex & Tech Valuation Cycle",
    category: "ai-tech",
    status: "live",
    region: "Global",
    context_summary: "Hyperscaler AI spending and US technology valuations are shaping global tech risk.",
    target_date: null,
    keywords_json: ["ai spending", "hyperscaler", "nvidia", "ai bubble", "semiconductor", "data center", "openai", "anthropic"],
    stats_json: [{ label: "AI Capex", value: "~$6T" }, { label: "Watch", value: "US Tech" }, { label: "Status", value: "Live" }],
    india_market_impact: "volatile",
    impact_reason: "Hyperscaler AI spending and disorderly US AI-stock sell-offs ripple into Indian IT exporters and EMS/semiconductor plays.",
    affected_sectors_json: ["Nifty IT", "Semiconductors", "EMS", "Data Centres"],
    sector_impact_json: { headwind: ["High-Valuation IT"], tailwind: ["Nifty IT", "EMS", "Semiconductors"] },
    article_count: 4,
  },
  {
    id: "evt_food_monsoon_inflation",
    slug: "food-crisis-monsoon-cpi",
    title: "Global Food Crisis, Monsoon & CPI Inflation",
    category: "food-climate",
    status: "live",
    region: "India",
    context_summary: "Food supply and monsoon risks are a direct driver of CPI, RBI policy and rural demand.",
    target_date: null,
    keywords_json: ["food inflation", "cpi inflation", "monsoon", "el nino", "wheat export", "food crisis", "pulses", "rice export"],
    stats_json: [{ label: "CPI Watch", value: "FY27" }, { label: "Risk", value: "Monsoon" }, { label: "Pressure", value: "Food Prices" }],
    india_market_impact: "bearish",
    impact_reason: "Food inflation and weak monsoon risks keep CPI elevated, limiting RBI cuts and pressuring FMCG rural demand.",
    affected_sectors_json: ["FMCG", "Agro-Chem", "Fertilizers", "Rural Retail"],
    sector_impact_json: { headwind: ["FMCG", "Rural Retail"], tailwind: ["Agro-Chem", "Fertilizers"] },
    article_count: 4,
  },
  {
    id: "evt_india_us_trade",
    slug: "india-us-trade-global-tariffs",
    title: "India–US Trade Deal & Global Tariffs",
    category: "business-trade",
    status: "live",
    region: "Global",
    context_summary: "Tariff changes and a possible bilateral trade breakthrough can reshape export margins.",
    target_date: null,
    keywords_json: ["india us trade", "trade deal", "tariff", "customs duty", "export policy", "wto", "free trade agreement"],
    stats_json: [{ label: "Watch", value: "Tariffs" }, { label: "Exports", value: "India–US" }, { label: "Status", value: "Negotiating" }],
    india_market_impact: "bullish",
    impact_reason: "Customs duty shifts and bilateral breakthroughs directly improve export margins for Pharma, Textiles, Engineering Goods and IT.",
    affected_sectors_json: ["Pharma", "Textiles", "Auto Ancillaries", "Exports"],
    sector_impact_json: { headwind: ["Import-Dependent Manufacturing"], tailwind: ["Pharma", "Textiles", "Exports"] },
    article_count: 3,
  },
];

export const mockEventArticles: Record<string, NewsArticle[]> = {
  "evt_russia_ukraine": [
    {
      ...mockNews[5],
      id: "timeline-russia-power-1",
      title: "Russia attacks Ukrainian power plants as winter fuel risks rise",
      description: "Damage to energy infrastructure is raising outage, LNG and crude supply concerns across Europe and Asia.",
      summary: "Strikes on Ukrainian power and energy infrastructure have increased the risk of grid outages and emergency fuel demand as winter conditions persist. European utilities face tighter gas and LNG balances, while global investors reassess energy-security and freight risk. The developments matter for India because higher crude and gas prices can pressure imported-fuel margins and the Rupee. The key takeaway is that energy shocks can spread quickly from infrastructure damage to currencies and rate-sensitive industries.",
      sector_impact: { headwind: ["Aviation", "Paints", "Tyres", "OMCs"], tailwind: ["Upstream Oil", "Renewables", "Defence"] },
      publishedAt: "2026-12-27T08:35:00Z",
    },
  ],
  "evt_global_energy_crisis": [
    {
      ...mockNews[5],
      id: "timeline-energy-1",
      title: "Global LNG and power supply risk keeps energy stocks in focus",
      description: "Supply disruptions and OPEC+ decisions are raising the risk premium across fuel markets.",
      summary: "Power outages, refinery constraints and LNG supply concerns are keeping the global energy risk premium elevated. Utilities, import-dependent manufacturers and transport providers are facing wider cost uncertainty. For India, upstream producers may benefit while aviation, paints and tyre margins face higher input costs. The key takeaway is that energy-security disruptions create uneven sector effects across the market.",
      sector_impact: { headwind: ["Aviation", "Paints", "Tyres", "OMCs"], tailwind: ["Upstream Oil", "Renewables", "Power Utilities"] },
      publishedAt: "2026-12-27T08:20:00Z",
    },
  ],
  "evt_middle_east_oil": [
    mockNews[0],
    {
      ...mockNews[5],
      id: "timeline-ru-2",
      title: "Renewed strikes raise concern across the region",
      description: "Regional monitors reported fresh infrastructure and airspace risks after talks failed to produce a durable ceasefire.",
      summary: "Renewed strikes across the region have raised concern among security officials and nearby governments. Emergency teams continue to assess infrastructure damage while diplomats test whether limited pauses can create room for broader talks. The developments matter because escalation can affect energy routes, civilian movement and NATO readiness. The key takeaway is that short-term de-escalation remains fragile while pressure continues across several fronts.",
      publishedAt: "2026-12-27T07:30:00Z",
    },
  ],
  "evt_india_budget_2027": [
    {
      ...mockNews[1],
      id: "timeline-budget-1",
      title: "Government prepares final 2027–28 Budget priorities",
      description: "Officials are balancing tax relief, infrastructure spending and fiscal consolidation ahead of the parliamentary presentation.",
      summary: "The government is completing a final round of Budget consultations across ministries and industry groups. Policymakers are weighing household tax relief against infrastructure investment and a stable deficit path. The decisions matter for household demand, manufacturing incentives and borrowing needs throughout the next fiscal year. The key takeaway is that the Budget is likely to emphasize capacity building and measured support for consumption.",
      publishedAt: "2026-12-27T06:45:00Z",
    },
  ],
  "evt_rbi_mpc_feb_2027": [
    {
      ...mockNews[1],
      id: "timeline-rbi-1",
      title: "RBI policy outlook keeps rate-sensitive shares in focus",
      description: "Markets are watching liquidity, inflation and credit demand ahead of the February MPC window.",
      summary: "Investors are tracking the RBI's next policy message for changes in borrowing costs and credit demand. Banks and property developers remain sensitive to even a small shift in the policy stance. The update matters because rate expectations affect valuations across NBFCs, auto loans and real estate. The key takeaway is that policy direction may matter more than a single 25-basis-point decision.",
      publishedAt: "2026-12-27T08:10:00Z",
    },
  ],
  "evt_ai_capex_cycle": [
    {
      ...mockNews[4],
      id: "timeline-ai-1",
      title: "Global AI investment cycle reshapes technology valuations",
      description: "Hyperscaler spending remains strong while analysts debate the timing of returns.",
      summary: "Global technology firms are continuing to invest heavily in AI infrastructure, chips and data centres. Indian IT exporters may benefit from new enterprise projects while also reacting to volatility in overseas technology shares. The cycle matters because valuation resets can move Nifty IT and semiconductor-linked portfolios. The key takeaway is that spending growth and actual monetisation will determine the next phase.",
      publishedAt: "2026-12-27T07:55:00Z",
    },
  ],
  "evt_food_monsoon_inflation": [
    {
      ...mockNews[3],
      id: "timeline-food-1",
      title: "Monsoon and food prices remain a key CPI watch",
      description: "Commodity and weather updates are shaping expectations for rural demand and RBI policy.",
      summary: "Weather trends and food supply estimates are shaping the outlook for consumer inflation. A weaker rural cycle can pressure FMCG volumes, while fertiliser and agrochemical demand may remain uneven. The developments matter because persistent food inflation reduces room for interest-rate cuts. The key takeaway is that the next inflation print may be more important to markets than a single weather forecast.",
      publishedAt: "2026-12-27T07:20:00Z",
    },
  ],
  "evt_india_us_trade": [
    {
      ...mockNews[5],
      id: "timeline-trade-1",
      title: "India–US trade talks move tariff-sensitive sectors into focus",
      description: "Exporters are watching customs duties, market access and supply-chain commitments.",
      summary: "Negotiators are assessing tariff changes that could alter the competitiveness of Indian exports to the US. Pharma, textiles, engineering goods and select manufacturing suppliers remain closely watched. A breakthrough could improve order visibility and margins, while unresolved duties may keep exporters volatile. The key takeaway is that trade detail—not headline optimism—will determine sector impact.",
      publishedAt: "2026-12-27T06:50:00Z",
    },
  ],
};
