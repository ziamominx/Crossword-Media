import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { serviceRoutes, verticals } from "@/content/services";
import { projects } from "@/content/work";
import { articles } from "@/content/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const now = new Date();

  const staticRoutes: { path: string; priority: number; frequency: "weekly" | "monthly" | "yearly" }[] = [
    { path: "/", priority: 1, frequency: "weekly" },
    { path: "/about", priority: 0.8, frequency: "monthly" },
    { path: "/services", priority: 0.9, frequency: "monthly" },
    { path: "/our-work", priority: 0.8, frequency: "monthly" },
    { path: "/industries", priority: 0.8, frequency: "monthly" },
    { path: "/insights", priority: 0.8, frequency: "weekly" },
    { path: "/contact", priority: 0.9, frequency: "monthly" },
    { path: "/privacy", priority: 0.3, frequency: "yearly" },
    { path: "/terms", priority: 0.3, frequency: "yearly" },
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${base}${route.path}`,
      lastModified: now,
      changeFrequency: route.frequency,
      priority: route.priority,
    })),
    ...verticals.filter((vertical) => vertical.path !== "/").map((vertical) => ({
      url: `${base}${vertical.path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...serviceRoutes.map((route) => ({
      url: `${base}/services/${route.vertical}/${route.service}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...projects.map((project) => ({
      url: `${base}/our-work/${project.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...articles.map((article) => ({
      url: `${base}/insights/${article.slug}`,
      lastModified: new Date(article.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
