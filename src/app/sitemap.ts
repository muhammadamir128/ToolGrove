import type { MetadataRoute } from "next";
import { categoryPath, toolPath } from "@/lib/routes";
import { SITE_URL } from "@/lib/site";
import { categories, allTools } from "@/lib/tools-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (path: string, priority: number) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: "monthly" as const,
    priority,
  });

  return [
    entry("/", 1),
    ...categories.map((cat) => entry(categoryPath(cat.id), 0.9)),
    ...allTools.map((tool) => entry(toolPath(tool.id), tool.popular ? 0.8 : 0.7)),
    ...["/blog", "/contact", "/compare"].map((path) => entry(path, 0.5)),
  ];
}
