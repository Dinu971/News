import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/world-events",
    "/startup",
    "/topics",
    "/student",
    "/highlights",
    "/portfolio",
    "/about",
    "/privacy-policy",
    "/terms",
  ];

  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "always" : "daily",
    priority: route === "" ? 1 : 0.8,
  }));
}
