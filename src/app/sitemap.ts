import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";
import { SERVICES } from "@/data/services";
import { getPublishableProjects } from "@/data/portfolio";
import { BLOG_ARTICLES } from "@/data/blog";

const STATIC_ROUTE_DATES: Record<string, string> = {
  "": "2026-12-22",
  "/about": "2026-12-19",
  "/services": "2026-12-19",
  "/portfolio": "2026-12-22",
  "/pricing": "2026-12-19",
  "/process": "2026-12-19",
  "/blog": "2026-10-15",
  "/careers": "2026-12-19",
  "/contact": "2026-12-22",
  "/privacy-policy": "2026-12-22",
  "/terms-and-conditions": "2026-12-19",
};

const SERVICES_LAST_MODIFIED = new Date("2026-12-23");
const PORTFOLIO_LAST_MODIFIED = new Date("2026-12-22");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = Object.entries(STATIC_ROUTE_DATES).map(
    ([path, lastMod]) => ({
      url: `${SITE_URL}${path}`,
      lastModified: new Date(lastMod),
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : path === "/pricing" ? 0.9 : 0.8,
    })
  );

  const serviceRoutes = SERVICES.map((s) => ({
    url: `${SITE_URL}/services/${s.slug}`,
    lastModified: SERVICES_LAST_MODIFIED,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const portfolioRoutes = getPublishableProjects().map((p) => ({
    url: `${SITE_URL}/portfolio/${p.slug}`,
    lastModified: PORTFOLIO_LAST_MODIFIED,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const blogRoutes = BLOG_ARTICLES.map((a) => ({
    url: `${SITE_URL}/blog/${a.slug}`,
    lastModified: new Date(a.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes, ...portfolioRoutes, ...blogRoutes];
}
