CREATE TABLE IF NOT EXISTS articles (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  summary TEXT NOT NULL,
  key_points TEXT,
  image_url TEXT,
  source_name TEXT NOT NULL,
  source_url TEXT NOT NULL UNIQUE,
  category TEXT NOT NULL CHECK (
    category IN ('world-events', 'personal', 'highlights', 'portfolio', 'startup', 'latest', 'popular')
  ),
  is_hero INTEGER DEFAULT 0,
  is_highlight INTEGER DEFAULT 0,
  is_popular INTEGER DEFAULT 0,
  published_at TEXT NOT NULL,
  event_id TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_articles_category_published
  ON articles (category, published_at DESC);
CREATE INDEX IF NOT EXISTS idx_articles_published
  ON articles (published_at DESC);
CREATE INDEX IF NOT EXISTS idx_articles_featured
  ON articles (is_hero, is_highlight, is_popular, published_at DESC);

CREATE INDEX IF NOT EXISTS idx_articles_event_id
  ON articles (event_id, published_at DESC);

-- Existing D1 migration: run these only when upgrading an older events table.
-- ALTER TABLE events ADD COLUMN india_market_impact TEXT;
-- ALTER TABLE events ADD COLUMN impact_reason TEXT;
-- ALTER TABLE events ADD COLUMN affected_sectors_json TEXT;
-- ALTER TABLE events ADD COLUMN related_slugs_json TEXT;
-- ALTER TABLE events ADD COLUMN ripple_chain_json TEXT;
-- ALTER TABLE events ADD COLUMN sector_impact_json TEXT;

CREATE TABLE IF NOT EXISTS events (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  category TEXT NOT NULL CHECK (
    category IN ('conflicts', 'energy-power', 'markets-stocks', 'economy-budget', 'ai-tech', 'food-climate', 'business-trade', 'commodities-metals', 'currency-bonds', 'supply-chain-shipping')
  ),
  status TEXT NOT NULL CHECK (status IN ('live', 'upcoming', 'resolved')),
  region TEXT NOT NULL,
  context_summary TEXT NOT NULL,
  target_date TEXT,
  keywords_json TEXT NOT NULL,
  stats_json TEXT,
  india_market_impact TEXT NOT NULL DEFAULT 'neutral' CHECK (
    india_market_impact IN ('bullish', 'bearish', 'volatile', 'neutral')
  ),
  impact_reason TEXT NOT NULL DEFAULT '',
  affected_sectors_json TEXT,
  related_slugs_json TEXT,
  ripple_chain_json TEXT,
  sector_impact_json TEXT,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

INSERT OR IGNORE INTO events
  (id, slug, title, category, status, region, context_summary, target_date, keywords_json, stats_json, india_market_impact, impact_reason, affected_sectors_json, related_slugs_json, ripple_chain_json, sector_impact_json)
VALUES
  (
    'evt_india_budget_2027',
    'india-union-budget-2027-28',
    'India Union Budget 2027–28',
    'economy-budget',
    'upcoming',
    'India',
    'India''s first full Union Budget after the Income-tax Act, 2025 took effect. Key watchpoints include middle-class tax relief, defence and infrastructure capex, manufacturing incentives, and AI/MSME policy.',
    '2027-02-01',
    '["union budget","budget 2027","nirmala sitharaman","economic survey","halwa ceremony","finance bill","ltcg","stt"]',
    '[{"label":"Expected Date","value":"Feb 1, 2027"},{"label":"RBI Repo Rate","value":"6.00%"},{"label":"Capex Pitch","value":"₹12.7L Cr"}]',
    'volatile',
    'Possible tax relief, capex outlay (~₹12.7L Cr ask), or STT/LTCG changes directly swing Nifty 50, Defence, Infra, and Consumption stocks.',
    '["Defence","Infrastructure","Consumption","Capital Markets"]',
    '["economy-budget","markets-stocks","supply-chain-shipping"]',
    '[{"step":"Trigger","detail":"Tax, spending or fiscal-policy changes reset domestic demand and investment expectations."},{"step":"Global Shock","detail":"Policy changes alter foreign inflows and Nifty risk sentiment."},{"step":"India Impact","detail":"Defence, infrastructure, consumption and capital-market stocks react to the Budget outlook."}]',
    '{"headwind":[],"tailwind":["Defence","Infrastructure","Consumption"]}'
  ),
  (
    'evt_rbi_mpc_feb_2027',
    'rbi-mpc-policy-feb-2027',
    'RBI MPC Policy Meeting (Feb 3–5, 2027)',
    'markets-stocks',
    'upcoming',
    'India',
    'The RBI policy meeting could reset borrowing costs and bank credit demand across India.',
    '2027-02-05',
    '["rbi mpc","repo rate","monetary policy","reserve bank of india","rbi governor","calibrated tightening"]',
    '[{"label":"Repo Rate","value":"6.00%"},{"label":"Window","value":"Feb 3–5"},{"label":"Bias","value":"Calibrated Tightening"}]',
    'volatile',
    'After the Dec 4, 2026 rate move, any surprise hike or hold drives Banks, NBFCs, Auto, and Realty.',
    '["Banks","NBFCs","Real Estate","Auto"]',
    '["markets-stocks","currency-bonds","economy-budget"]',
    '[{"step":"Trigger","detail":"RBI changes or signals its policy rate stance."},{"step":"Global Shock","detail":"Bond yields, capital flows and currency expectations adjust."},{"step":"India Impact","detail":"Banks, NBFCs, real estate and autos face changing borrowing costs."}]',
    '{"headwind":["Real Estate","Auto"],"tailwind":["Banks","NBFCs"]}'
  ),
  (
    'evt_middle_east_oil',
    'middle-east-crude-oil-shock',
    'Middle East Conflict & Crude Oil Shock',
    'conflicts',
    'live',
    'Global',
    'Middle East tensions can disrupt energy corridors and lift crude oil benchmarks.',
    NULL,
    '["iran","israel","middle east","crude oil","brent","opec","hormuz","strait of hormuz"]',
    '[{"label":"Oil Risk","value":"Above $100"},{"label":"India Import","value":"~88%"},{"label":"Status","value":"Live"}]',
    'bearish',
    'India imports ~88% of its crude oil. Oil spikes widen the deficit, weaken the Rupee, and squeeze Aviation, Paint, and Tyre margins.',
    '["Oil & Gas","Paints","Aviation","Tyres"]',
    '["energy-power","commodities-metals","currency-bonds","supply-chain-shipping"]',
    '[{"step":"Trigger","detail":"Energy infrastructure attacks or Middle East escalation raise supply-security fears."},{"step":"Global Shock","detail":"Natural gas, crude oil and freight premiums rise while investors seek safer USD assets."},{"step":"India Impact","detail":"Aviation, paints, tyres and the rupee come under pressure while upstream oil and defence see support."}]',
    '{"headwind":["Aviation","Paints","Tyres","OMCs"],"tailwind":["Upstream Oil","Renewables","Defence"]}'
  ),
  (
    'evt_ai_capex_cycle',
    'global-ai-capex-tech-valuation',
    'Global AI Capex & Tech Valuation Cycle',
    'ai-tech',
    'live',
    'Global',
    'Hyperscaler AI spending and US technology valuations are shaping global tech risk.',
    NULL,
    '["ai spending","hyperscaler","nvidia","ai bubble","semiconductor","data center","openai","anthropic"]',
    '[{"label":"AI Capex","value":"~$6T"},{"label":"Watch","value":"US Tech"},{"label":"Status","value":"Live"}]',
    'volatile',
    'Hyperscaler AI spending and disorderly US AI-stock sell-offs ripple into Indian IT exporters and EMS/semiconductor plays.',
    '["Nifty IT","Semiconductors","EMS","Data Centres"]',
    '["markets-stocks","currency-bonds","commodities-metals"]',
    '[{"step":"Trigger","detail":"Hyperscaler AI spending or chip export rules change global technology investment."},{"step":"Global Shock","detail":"US technology valuations, semiconductor demand and data-centre buildouts shift."},{"step":"India Impact","detail":"Indian IT exporters and EMS/semiconductor-linked stocks react to demand and valuation changes."}]',
    '{"headwind":["High-Valuation IT"],"tailwind":["Nifty IT","EMS","Semiconductors","Data Centres"]}'
  ),
  (
    'evt_food_monsoon_inflation',
    'food-crisis-monsoon-cpi',
    'Global Food Crisis, Monsoon & CPI Inflation',
    'food-climate',
    'live',
    'India',
    'Food supply and monsoon risks are a direct driver of CPI, RBI policy and rural demand.',
    NULL,
    '["food inflation","cpi inflation","monsoon","el nino","wheat export","food crisis","pulses","rice export"]',
    '[{"label":"CPI Watch","value":"FY27"},{"label":"Risk","value":"Monsoon"},{"label":"Pressure","value":"Food Prices"}]',
    'bearish',
    'Food inflation and weak monsoon risks keep CPI elevated, limiting RBI cuts and pressuring FMCG rural demand.',
    '["FMCG","Agro-Chem","Fertilizers","Rural Retail"]',
    '["economy-budget","commodities-metals","currency-bonds"]',
    '[{"step":"Trigger","detail":"Monsoon or crop-supply disruptions change food availability."},{"step":"Global Shock","detail":"Grain and input prices rise across global commodity markets."},{"step":"India Impact","detail":"Food inflation limits RBI flexibility and pressures FMCG and rural demand."}]',
    '{"headwind":["FMCG","Rural Retail"],"tailwind":["Agro-Chem","Fertilizers"]}'
  ),
  (
    'evt_india_us_trade',
    'india-us-trade-global-tariffs',
    'India–US Trade Deal & Global Tariffs',
    'business-trade',
    'live',
    'Global',
    'Tariff changes and a possible bilateral trade breakthrough can reshape export margins.',
    NULL,
    '["india us trade","trade deal","tariff","customs duty","export policy","wto","free trade agreement"]',
    '[{"label":"Watch","value":"Tariffs"},{"label":"Exports","value":"India–US"},{"label":"Status","value":"Negotiating"}]',
    'bullish',
    'Customs duty shifts and bilateral breakthroughs directly improve export margins for Pharma, Textiles, Engineering Goods and IT.',
    '["Pharma","Textiles","Auto Ancillaries","Exports"]',
    '["currency-bonds","supply-chain-shipping","commodities-metals"]',
    '[{"step":"Trigger","detail":"Tariffs or trade agreements change customs and market-access rules."},{"step":"Global Shock","detail":"Global supply chains reprice export demand and freight flows."},{"step":"India Impact","detail":"Pharma, textiles, engineering exporters and IT margins move with duties and currency."}]',
    '{"headwind":["Import-Dependent Manufacturing"],"tailwind":["Pharma","Textiles","Exports"]}'
  ),
  (
    'evt_russia_ukraine',
    'russia-ukraine-war',
    'Russia–Ukraine War',
    'conflicts',
    'live',
    'Europe',
    'Ongoing conflict involving repeated strikes on power and energy infrastructure across Ukraine and Europe.',
    NULL,
    '["ukraine","russia","kyiv","zelenskyy","moscow","donetsk","crimea","ceasefire","power plant","power grid","energy infrastructure","electricity","substation","lng","gas pipeline"]',
    '[{"label":"Status","value":"Active Conflict"},{"label":"Region","value":"Eastern Europe"},{"label":"Updates","value":"Live Feed"}]',
    'bearish',
    'Higher imported crude/gas costs pressure Aviation, Paints, Tyres and the Rupee while upstream energy, renewables and defence may draw interest.',
    '["Aviation","Paints","Tyres","OMCs","Upstream Oil","Renewables","Defence"]',
    '["energy-power","commodities-metals","supply-chain-shipping"]',
    '[{"step":"Trigger","detail":"Strikes on power and energy infrastructure heighten grid-outage and winter fuel risks in Ukraine and Europe."},{"step":"Global Shock","detail":"Natural gas, LNG and crude oil supply-risk premiums rise; global investors pivot toward safer USD assets."},{"step":"India Impact","detail":"Aviation, paints, tyres and the rupee face pressure while upstream energy, renewables and defence may find defensive interest."}]',
    '{"headwind":["Aviation","Paints","Tyres","OMCs"],"tailwind":["Upstream Oil","Renewables","Defence"]}'
  ),
  (
    'evt_global_energy_crisis',
    'global-energy-crisis',
    'Global Energy Crisis & LNG Supply Shocks',
    'energy-power',
    'live',
    'Global',
    'Power-grid attacks, OPEC+ supply decisions and LNG shocks are raising global energy-security risks.',
    NULL,
    '["power plant","power grid","energy crisis","opec","brent crude","natural gas","lng","blackout","refinery","coal shortage"]',
    '[{"label":"Watch","value":"Energy Supply"},{"label":"Import Risk","value":"High"},{"label":"Status","value":"Live"}]',
    'volatile',
    'Higher global energy prices can increase India import costs and inflation while supporting upstream producers and renewables.',
    '["Oil & Gas","Power Utilities","Renewables","Aviation"],
    '["conflicts","commodities-metals","currency-bonds","supply-chain-shipping"]',
    '[{"step":"Trigger","detail":"Power-grid disruption or supply cuts reduce available generation and fuel."},{"step":"Global Shock","detail":"LNG, oil and coal prices rise while energy-security premiums expand."},{"step":"India Impact","detail":"Energy-intensive sectors face cost pressure while upstream oil and renewable names may benefit."}]',
    '{"headwind":["Aviation","Paints","Tyres","OMCs"],"tailwind":["Upstream Oil","Renewables","Power Utilities"]}'
  );

CREATE TABLE IF NOT EXISTS subscribers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE,
  subscribed_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS feed_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  feed_url TEXT NOT NULL,
  status TEXT NOT NULL,
  items_added INTEGER DEFAULT 0,
  error_message TEXT,
  ran_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
