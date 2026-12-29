"use client";

import { useEffect } from "react";
import { useRoute } from "@/hooks/use-route";
import { DEFAULT_DESCRIPTION, pageMeta, routePath } from "@/lib/seo";
import { SITE_NAME } from "@/lib/site";
import { getArticleById } from "@/lib/blog-data";
import { getCategoryById, getToolById } from "@/lib/tools-data";

function setMetaTag(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

/** Keeps the head in step with client-side navigation and adds structured data. */
export function SEOMeta() {
  const { view, categoryId, toolId, blogSlug } = useRoute();

  useEffect(() => {
    const route = { view, categoryId, toolId, blogSlug };
    const { title, description } = pageMeta(route);
    const origin = window.location.origin;
    const url = origin + routePath(route);

    document.title = title;
    setMetaTag("name", "description", description);
    setMetaTag("property", "og:title", title);
    setMetaTag("property", "og:description", description);
    setMetaTag("property", "og:url", url);
    setMetaTag("name", "twitter:title", title);
    setMetaTag("name", "twitter:description", description);
    setCanonical(url);

    const tool = view === "tool" && toolId ? getToolById(toolId) : undefined;
    const article = view === "blog" && blogSlug ? getArticleById(blogSlug) : undefined;
    const jsonLd = tool
      ? {
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: tool.name,
          description: tool.description,
          url,
          applicationCategory: getCategoryById(tool.categoryId)?.name || "Utility",
          operatingSystem: "Web Browser",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        }
      : article
        ? {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: article.title,
            description: article.excerpt,
            author: { "@type": "Person", name: article.author },
            datePublished: article.date,
            url,
          }
        : {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: SITE_NAME,
            description: DEFAULT_DESCRIPTION,
            url: origin,
            potentialAction: {
              "@type": "SearchAction",
              target: `${origin}/search?q={search_term_string}`,
              "query-input": "required name=search_term_string",
            },
          };

    let script = document.head.querySelector<HTMLScriptElement>('script[type="application/ld+json"]');
    if (!script) {
      script = document.createElement("script");
      script.setAttribute("type", "application/ld+json");
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(jsonLd);
  }, [view, categoryId, toolId, blogSlug]);

  return null;
}
