import type { MetadataRoute } from "next";
import { categories, allTools } from "@/lib/tools-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://toolsgrove.com";
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
  ];

  // Category pages
  const categoryPages: MetadataRoute.Sitemap = categories.map((cat) => ({
    url: `${baseUrl}/?category=${cat.id}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  // Popular and implemented tool pages
  const toolPages: MetadataRoute.Sitemap = allTools
    .filter((t) => t.popular || t.implemented)
    .map((tool) => ({
      url: `${baseUrl}/?tool=${tool.id}`,
      lastModified: new Date(tool.lastUpdated),
      changeFrequency: "monthly" as const,
      priority: tool.popular ? 0.8 : 0.7,
    }));

  return [...staticPages, ...categoryPages, ...toolPages];
}
