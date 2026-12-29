import type { MetadataRoute } from "next";
import { blogArticles } from "@/lib/blog-data";
import { blogPath, categoryPath, toolPath } from "@/lib/routes";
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
    entry("/tools", 0.9),
    ...categories.map((cat) => entry(categoryPath(cat.id), 0.9)),
    ...allTools.map((tool) => entry(toolPath(tool.id), tool.popular ? 0.8 : 0.7)),
    entry("/blog", 0.7),
    ...blogArticles.map((article) => entry(blogPath(article.id), 0.6)),
    ...["/compare", "/contact", "/request-tool", "/about", "/privacy", "/terms", "/cookies"].map((path) =>
      entry(path, 0.5)
    ),
  ];
}
