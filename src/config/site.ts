export const PORTFOLIO_ACCESS = {
  isFreeUntil: "2027-04-30",
  label: "Free until April 2027",
  postPromoMessage: "Portfolio Company Research will transition to a subscription plan after April 2027.",
};

export const siteConfig = {
  name: "Inkbyte",
  description: "Independent perspective on the stories shaping our world.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://YOUR_DOMAIN.com",
  contactEmail: "people.voice@gmail.com",
  menu: [
    { label: "Home", href: "/" },
    { label: "World Events", href: "/world-events" },
    { label: "Startup", href: "/startup" },
    { label: "Student", href: "/student" },
    { label: "Highlights", href: "/highlights" },
    { label: "Portfolio", href: "/portfolio" },
  ],
  colors: {
    background: "#FFFFFF",
    dark: "#141414",
    accent: "#FF4B12",
  },
  rssFeeds: [
    { name: "BBC World", url: "https://feeds.bbci.co.uk/news/world/rss.xml", category: "world-events" },
    { name: "TechCrunch", url: "https://techcrunch.com/feed/", category: "portfolio" },
    { name: "CNBC", url: "https://www.cnbc.com/id/100003114/device/rss/rss.html", category: "latest" },
    { name: "ScienceDaily", url: "https://www.sciencedaily.com/rss/all.xml", category: "highlights" },
    { name: "ESPN", url: "https://site.api.espn.com/apis/site/v2/sports/news", category: "personal" },
    { name: "The Hindu", url: "https://www.thehindu.com/news/national/feeder/default.rss", category: "world-events" },
  ],
  analytics: {
    ga4Id: "",
    gtmId: "",
  },
};
