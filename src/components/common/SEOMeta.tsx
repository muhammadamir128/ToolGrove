"use client";

import { useEffect } from "react";
import { useStore } from "@/lib/store";
import { getToolById, getCategoryById } from "@/lib/tools-data";

const DEFAULT_TITLE = "ToolsGrove - 1000+ Free Online Utility Tools";
const DEFAULT_DESC = "Free online tools for PDF, calculators, finance, text, SEO, developer tasks and more. No signup required.";

function setMetaTag(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setLinkRel(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

export function SEOMeta() {
  const { view, activeToolId, searchQuery, activeCategoryId } = useStore();

  useEffect(() => {
    let title = DEFAULT_TITLE;
    let description = DEFAULT_DESC;

    if (view === "tool" && activeToolId) {
      const tool = getToolById(activeToolId);
      if (tool) {
        const cat = getCategoryById(tool.categoryId);
        title = `${tool.name} - Free Online Tool | ToolsGrove`;
        description = `${tool.description} ${cat ? `Part of ${cat.name}.` : ""} Free, no signup required. Use it instantly in your browser.`;
      }
    } else if (view === "category" && activeCategoryId) {
      const cat = getCategoryById(activeCategoryId);
      if (cat) {
        title = `${cat.name} - Free Online Tools | ToolsGrove`;
        description = `Browse ${cat.name.toLowerCase()} — ${cat.description}. Free, no signup required.`;
      }
    } else if (view === "search" && searchQuery) {
      title = `Search: ${searchQuery} | ToolsGrove`;
      description = `Search results for "${searchQuery}" on ToolsGrove.`;
    } else if (view === "favorites") {
      title = "Your Favorites | ToolsGrove";
      description = "Your saved tools on ToolsGrove.";
    } else if (view === "recent") {
      title = "Recently Used Tools | ToolsGrove";
      description = "Tools you've recently used on ToolsGrove.";
    } else if (view === "stats") {
      title = "Platform Statistics | ToolsGrove";
      description = "Analytics and insights across all ToolsGrove tools.";
    } else if (view === "blog") {
      title = "ToolsGrove Blog - Guides & Tutorials";
      description = "Guides, tutorials, and tips to get the most from our tools.";
    } else if (view === "compare") {
      title = "Compare Tools | ToolsGrove";
      description = "Side-by-side tool comparison.";
    } else if (view === "admin") {
      title = "Admin Control Panel | ToolsGrove";
      description = "ToolsGrove Administrator Control Panel.";
    }

    document.title = title;
    setMetaTag("name", "description", description);
    setMetaTag("property", "og:title", title);
    setMetaTag("property", "og:description", description);
    setMetaTag("property", "og:type", view === "tool" ? "article" : "website");
    setMetaTag("property", "og:site_name", "ToolsGrove");
    setMetaTag("name", "twitter:card", "summary_large_image");
    setMetaTag("name", "twitter:title", title);
    setMetaTag("name", "twitter:description", description);
    setLinkRel("canonical", window.location.href);
    setLinkRel("icon", "/favicon.svg");
    setLinkRel("apple-touch-icon", "/favicon.svg");

    // JSON-LD structured data for SEO
    let jsonLd: object;
    if (view === "tool" && activeToolId) {
      const tool = getToolById(activeToolId);
      if (tool) {
        const cat = getCategoryById(tool.categoryId);
        jsonLd = {
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: tool.name,
          description: tool.description,
          applicationCategory: cat?.name || "Utility",
          operatingSystem: "Web Browser",
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
          },
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: tool.rating,
            ratingCount: tool.likes,
            bestRating: 5,
            worstRating: 1,
          },
        };
      } else {
        jsonLd = {
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "ToolsGrove",
          url: window.location.href,
        };
      }
    } else {
      jsonLd = {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "ToolsGrove",
        description: "1000+ free online utility tools",
        url: window.location.href,
        potentialAction: {
          "@type": "SearchAction",
          target: `${window.location.origin}/?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      };
    }

    let scriptEl = document.head.querySelector<HTMLScriptElement>('script[type="application/ld+json"]');
    if (!scriptEl) {
      scriptEl = document.createElement("script");
      scriptEl.setAttribute("type", "application/ld+json");
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(jsonLd);
  }, [view, activeToolId, searchQuery, activeCategoryId]);

  return null;
}
