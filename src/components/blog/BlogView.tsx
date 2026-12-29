"use client";

import { useEffect, useState, useMemo, type FormEvent, type ReactNode } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronRight,
  Clock,
  Search,
  Star,
  Tag,
  X,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { blogArticles, type BlogArticle } from "@/lib/blog-data";
import { cn } from "@/lib/utils";

interface CategoryTheme {
  bannerBg: string;
  badgeCls: string;
  glowCls: string;
  accentHex: string;
}

const CATEGORY_THEMES: Record<string, CategoryTheme> = {
  "PDF Tools": {
    bannerBg: "from-[#3a1f28] via-[#28202c] to-[#13292d]",
    badgeCls:
      "border-rose-300/60 bg-rose-50 text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/15 dark:text-rose-300",
    glowCls: "hover:border-rose-400/60 dark:hover:border-emerald-500/45",
    accentHex: "#f43f5e",
  },
  Security: {
    bannerBg: "from-[#0b272c] via-[#0e222f] to-[#0a1b22]",
    badgeCls:
      "border-emerald-300/60 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300",
    glowCls: "hover:border-emerald-400/70 dark:hover:border-emerald-500/50",
    accentHex: "#10b981",
  },
  "Web & SEO": {
    bannerBg: "from-[#122638] via-[#132234] to-[#0e2929]",
    badgeCls:
      "border-amber-300/60 bg-amber-50 text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-300",
    glowCls: "hover:border-amber-400/60 dark:hover:border-emerald-500/45",
    accentHex: "#f59e0b",
  },
  Developer: {
    bannerBg: "from-[#161e3c] via-[#181f38] to-[#0f1d2e]",
    badgeCls:
      "border-indigo-300/60 bg-indigo-50 text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/15 dark:text-indigo-300",
    glowCls: "hover:border-indigo-400/60 dark:hover:border-emerald-500/45",
    accentHex: "#6366f1",
  },
  "Image Tools": {
    bannerBg: "from-[#2b173c] via-[#211c3a] to-[#122436]",
    badgeCls:
      "border-violet-300/60 bg-violet-50 text-violet-700 dark:border-violet-500/30 dark:bg-violet-500/15 dark:text-violet-300",
    glowCls: "hover:border-violet-400/60 dark:hover:border-emerald-500/45",
    accentHex: "#a855f7",
  },
  Finance: {
    bannerBg: "from-[#0d282e] via-[#10262b] to-[#142a22]",
    badgeCls:
      "border-teal-300/60 bg-teal-50 text-teal-700 dark:border-teal-500/30 dark:bg-teal-500/15 dark:text-teal-300",
    glowCls: "hover:border-teal-400/60 dark:hover:border-emerald-500/45",
    accentHex: "#14b8a6",
  },
};

const DEFAULT_THEME: CategoryTheme = CATEGORY_THEMES.Security;

function getTheme(category: string): CategoryTheme {
  return CATEGORY_THEMES[category] ?? DEFAULT_THEME;
}

function ArticleArtwork({ category, variant = "card" }: { category: string; variant?: "featured" | "card" }) {
  const isFeatured = variant === "featured";
  const cls = isFeatured
    ? "h-full w-full transition-transform duration-500 group-hover:scale-105"
    : "h-full w-full transition-transform duration-500 group-hover:scale-105";

  switch (category) {
    case "PDF Tools":
      return (
        <svg viewBox="0 0 280 160" fill="none" className={cls} aria-hidden>
          <circle cx="140" cy="80" r="68" fill="rgb(16 185 129)" fillOpacity="0.12" />
          {/* Left PDF document */}
          <rect x="64" y="34" width="66" height="84" rx="10" transform="rotate(-7 64 34)" fill="#f43f5e" fillOpacity="0.9" />
          <path d="M77 62h30M79 74h22M81 86h26" stroke="white" strokeOpacity="0.7" strokeWidth="3" strokeLinecap="round" />
          <text x="80" y="106" fill="white" fontSize="13" fontWeight="800" fontFamily="sans-serif" transform="rotate(-7 80 106)">
            PDF
          </text>
          {/* Swap arrows */}
          <path d="M134 52c16-6 28 2 32 14" stroke="#34d399" strokeWidth="4" strokeLinecap="round" />
          <path d="M161 62l6 6 5-8" stroke="#34d399" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M146 112c-16 6-28-2-32-14" stroke="#34d399" strokeWidth="4" strokeLinecap="round" />
          <path d="M119 102l-6-6-5 8" stroke="#34d399" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          {/* Right sheet document */}
          <rect x="156" y="42" width="66" height="84" rx="10" transform="rotate(6 156 42)" fill="#e2e8f0" fillOpacity="0.95" />
          <rect x="166" y="60" width="22" height="16" rx="3" transform="rotate(6 166 60)" fill="#10b981" />
          <rect x="192" y="63" width="20" height="16" rx="3" transform="rotate(6 192 63)" fill="#3b82f6" />
          <path d="M165 89h42M164 101h32" stroke="#64748b" strokeOpacity="0.6" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case "Security":
      return (
        <svg viewBox="0 0 280 160" fill="none" className={cls} aria-hidden>
          <circle cx="140" cy="80" r="66" fill="rgb(16 185 129)" fillOpacity="0.14" />
          {/* Network grid lines */}
          <path d="M40 80h46M194 80h46M140 16v18M140 126v18M68 42l26 16M186 102l26 16M212 42l-26 16M94 102l-26 16" stroke="#10b981" strokeOpacity="0.32" strokeWidth="2" strokeLinecap="round" />
          <circle cx="40" cy="80" r="4" fill="#34d399" fillOpacity="0.7" />
          <circle cx="240" cy="80" r="4" fill="#34d399" fillOpacity="0.7" />
          <circle cx="68" cy="42" r="3.5" fill="#2dd4bf" fillOpacity="0.7" />
          <circle cx="212" cy="42" r="3.5" fill="#2dd4bf" fillOpacity="0.7" />
          {/* Padlock */}
          <path d="M114 70V54a26 26 0 0 1 52 0v16" stroke="#5eead4" strokeWidth="8" strokeLinecap="round" />
          <rect x="100" y="68" width="80" height="58" rx="14" fill="#10b981" fillOpacity="0.28" stroke="#34d399" strokeWidth="3" />
          <circle cx="140" cy="92" r="7" fill="#ecfdf5" />
          <path d="M140 97v12" stroke="#ecfdf5" strokeWidth="5" strokeLinecap="round" />
          {/* Shield check */}
          <path d="M188 86l18 6v14c0 12-7.5 21-18 25-10.5-4-18-13-18-25V92l18-6z" fill="#0d9488" stroke="#99f6e4" strokeWidth="2" />
          <path d="M181 108l5 5 10-11" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "Web & SEO":
      return (
        <svg viewBox="0 0 280 160" fill="none" className={cls} aria-hidden>
          <rect x="50" y="28" width="166" height="106" rx="12" fill="white" fillOpacity="0.08" stroke="rgb(148 163 184)" strokeOpacity="0.3" strokeWidth="2" />
          <circle cx="68" cy="42" r="3.5" fill="#fb7185" />
          <circle cx="80" cy="42" r="3.5" fill="#fbbf24" />
          <circle cx="92" cy="42" r="3.5" fill="#34d399" />
          {/* Bars */}
          <rect x="74" y="96" width="18" height="22" rx="4" fill="#38bdf8" fillOpacity="0.65" />
          <rect x="102" y="82" width="18" height="36" rx="4" fill="#34d399" fillOpacity="0.7" />
          <rect x="130" y="68" width="18" height="50" rx="4" fill="#10b981" fillOpacity="0.85" />
          <rect x="158" y="54" width="18" height="64" rx="4" fill="#2dd4bf" fillOpacity="0.9" />
          {/* Trend line */}
          <path d="M74 90l32-16 28-14 34-18" stroke="#fbbf24" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="168" cy="42" r="4.5" fill="#fbbf24" />
          {/* Magnifier */}
          <circle cx="204" cy="96" r="20" fill="#0f172a" fillOpacity="0.65" stroke="#5eead4" strokeWidth="4" />
          <path d="M219 111l14 14" stroke="#5eead4" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case "Developer":
      return (
        <svg viewBox="0 0 280 160" fill="none" className={cls} aria-hidden>
          <path d="M74 42c-16 0-16 28-28 38 12 10 12 38 28 38" stroke="#818cf8" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M206 42c16 0 16 28 28 38-12 10-12 38-28 38" stroke="#818cf8" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="88" y="34" width="104" height="92" rx="10" fill="#0f172a" fillOpacity="0.7" stroke="#6366f1" strokeOpacity="0.45" strokeWidth="2" />
          <rect x="102" y="50" width="44" height="7" rx="3.5" fill="#34d399" fillOpacity="0.85" />
          <rect x="152" y="50" width="24" height="7" rx="3.5" fill="#fbbf24" fillOpacity="0.85" />
          <rect x="112" y="66" width="32" height="7" rx="3.5" fill="#60a5fa" fillOpacity="0.85" />
          <rect x="150" y="66" width="28" height="7" rx="3.5" fill="#e2e8f0" fillOpacity="0.55" />
          <rect x="112" y="82" width="52" height="7" rx="3.5" fill="#a78bfa" fillOpacity="0.85" />
          <rect x="102" y="98" width="38" height="7" rx="3.5" fill="#2dd4bf" fillOpacity="0.85" />
          <rect x="146" y="98" width="22" height="7" rx="3.5" fill="#fb7185" fillOpacity="0.85" />
        </svg>
      );
    case "Image Tools":
      return (
        <svg viewBox="0 0 280 160" fill="none" className={cls} aria-hidden>
          <circle cx="140" cy="80" r="60" fill="#a855f7" fillOpacity="0.14" />
          {/* Image frame */}
          <rect x="86" y="42" width="108" height="76" rx="12" fill="white" fillOpacity="0.12" stroke="#c4b5fd" strokeWidth="3" />
          <circle cx="114" cy="66" r="9" fill="#fbbf24" />
          <path d="M92 108l30-30 22 20 18-16 26 26H92z" fill="#34d399" fillOpacity="0.85" />
          {/* Compress arrows */}
          <path d="M46 80h26M62 70l10 10-10 10" stroke="#e9d5ff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M234 80h-26M218 70l-10 10 10 10" stroke="#e9d5ff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 280 160" fill="none" className={cls} aria-hidden>
          <rect x="64" y="96" width="22" height="30" rx="5" fill="#14b8a6" fillOpacity="0.65" />
          <rect x="96" y="78" width="22" height="48" rx="5" fill="#10b981" fillOpacity="0.75" />
          <rect x="128" y="58" width="22" height="68" rx="5" fill="#34d399" fillOpacity="0.88" />
          <rect x="160" y="38" width="22" height="88" rx="5" fill="#5eead4" fillOpacity="0.95" />
          <path d="M62 84c34-6 58-24 106-52" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
          <path d="M156 30l14 1-5 13" stroke="#fbbf24" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Coins */}
          <ellipse cx="212" cy="116" rx="22" ry="7" fill="#f59e0b" />
          <ellipse cx="212" cy="106" rx="22" ry="7" fill="#fbbf24" />
          <ellipse cx="212" cy="96" rx="22" ry="7" fill="#fcd34d" />
          <text x="116" y="42" fill="#5eead4" fontSize="22" fontWeight="800" fontFamily="sans-serif">
            %
          </text>
        </svg>
      );
  }
}

function renderInlineMarkdown(text: string): ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith("**") && token.endsWith("**") && token.length > 4) {
      return <strong key={idx} className="font-semibold text-slate-900 dark:text-white">{token.slice(2, -2)}</strong>;
    }
    if (token.startsWith("`") && token.endsWith("`") && token.length > 2) {
      return (
        <code
          key={idx}
          className="rounded bg-emerald-50 px-1.5 py-0.5 font-mono text-xs text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    return token;
  });
}

export function BlogView({ slug = null }: { slug?: string | null }) {
  const { goHome, openBlog } = useStore();
  const [articles, setArticles] = useState<BlogArticle[]>(blogArticles);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All Articles");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribing, setSubscribing] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/blog", { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.success && Array.isArray(data.articles) && data.articles.length > 0) {
          setArticles(data.articles);
        }
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  const activeArticle = useMemo(
    () => (slug ? articles.find((a) => a.id === slug) ?? null : null),
    [slug, articles]
  );

  const categoryOptions = useMemo(() => {
    const unique = Array.from(new Set(articles.map((a) => a.category)));
    return ["All Articles", ...unique];
  }, [articles]);

  const filtered = useMemo(() => {
    return articles.filter((article) => {
      const matchesCategory =
        activeCategory === "All Articles" || article.category === activeCategory;
      if (!matchesCategory) return false;
      if (!search.trim()) return true;
      const q = search.toLowerCase();
      return (
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q) ||
        article.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [articles, search, activeCategory]);

  const handleSubscribe = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setSubscribing(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: trimmed,
          source: "blog",
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        toast.error(data.error || "Could not subscribe right now.");
        return;
      }
      setNewsletterEmail("");
      toast.success(data.message || "Subscribed! We'll notify you about new guides.");
    } catch {
      toast.error("Could not reach the server. Please try again later.");
    } finally {
      setSubscribing(false);
    }
  };

  if (slug && activeArticle) {
    return <ArticleReader article={activeArticle} onBack={() => openBlog()} />;
  }

  const showFeatured = activeCategory === "All Articles" && !search.trim();
  const featured = articles.filter((a) => a.featured);

  return (
    <div className="min-h-[70vh] bg-slate-50/70 dark:bg-[#071016]">
      {/* Seamless hero header */}
      <section className="relative -mt-[84px] overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-emerald-50/80 via-emerald-50/25 to-slate-50/70 pt-[84px] dark:border-white/[0.07] dark:from-[#081d18] dark:via-[#071618] dark:to-[#071016]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_48%_75%_at_12%_65%,rgb(16_185_129/0.12),transparent_70%)] dark:bg-[radial-gradient(ellipse_48%_80%_at_12%_65%,rgb(16_185_129/0.16),transparent_70%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-grid-pattern-sm opacity-50 dark:opacity-25"
        />

        <div className="relative mx-auto w-full max-w-[1640px] px-4 pb-8 pt-6 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={goHome}
            className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-emerald-700 dark:text-slate-400 dark:hover:text-emerald-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </button>

          <div className="flex items-center gap-4">
            <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border border-emerald-200 bg-emerald-100/90 text-emerald-700 shadow-sm sm:h-14 sm:w-14 dark:border-emerald-500/25 dark:bg-emerald-500/15 dark:text-emerald-400">
              <BookOpen className="h-6 w-6 sm:h-7 sm:w-7" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                ToolsGrove Blog
              </h1>
              <p className="mt-0.5 text-sm text-slate-600 sm:text-[15px] dark:text-slate-400">
                Guides, tutorials, and practical tips to get the most from our tools.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1640px] px-4 py-8 sm:px-6 lg:px-8">
        {/* Search + category filter pills */}
        <div className="mb-10 flex flex-col items-center gap-4">
          <div className="relative w-full max-w-xl">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search articles, guides, or tutorials..."
              aria-label="Search blog articles"
              className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-10 text-sm text-slate-900 shadow-xs outline-none transition-all placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/15 dark:border-white/[0.1] dark:bg-[#0d1822] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-emerald-500/60"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-white/[0.08] dark:hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {categoryOptions.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all",
                    active
                      ? "border-emerald-500 bg-emerald-600 text-white shadow-[0_2px_10px_-2px_rgba(16,185,129,0.5)] dark:bg-emerald-500 dark:text-slate-950"
                      : "border-slate-200 bg-white text-slate-600 hover:border-emerald-300 hover:text-emerald-700 dark:border-white/[0.08] dark:bg-[#0d1822] dark:text-slate-300 dark:hover:border-white/[0.18] dark:hover:text-white"
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Articles */}
        {showFeatured && featured.length > 0 && (
          <section className="mb-12">
            <div className="mb-4 flex flex-wrap items-center gap-2.5">
              <h2 className="flex items-center gap-2 text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                <Star className="h-4 w-4 fill-emerald-500 text-emerald-500" />
                Featured Articles
              </h2>
              <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-500 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-400">
                Handpicked highlights
              </span>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              {featured.map((article, idx) => (
                <FeaturedCard
                  key={article.id}
                  article={article}
                  index={idx}
                  onClick={() => openBlog(article.id)}
                />
              ))}
            </div>
          </section>
        )}

        {/* All Articles */}
        <section>
          <div className="mb-4 flex flex-wrap items-center gap-2.5">
            <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
              {search.trim()
                ? `Search Results (${filtered.length})`
                : activeCategory !== "All Articles"
                  ? `${activeCategory} (${filtered.length})`
                  : "All Articles"}
            </h2>
            {!search.trim() && activeCategory === "All Articles" && (
              <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-500 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-400">
                Latest tutorials, tips, and deeper insights
              </span>
            )}
          </div>

          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((article, idx) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  index={idx}
                  onClick={() => openBlog(article.id)}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white py-16 text-center dark:border-white/[0.1] dark:bg-[#0d1822]">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 dark:bg-white/[0.06]">
                <Search className="h-7 w-7 text-slate-400" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-white">
                No articles found
              </h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Try a different keyword or select another category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setActiveCategory("All Articles");
                }}
                className="mt-4 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
              >
                Reset filters
              </button>
            </div>
          )}
        </section>

        {/* Newsletter strip */}
        <section className="mt-12 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 dark:border-white/[0.08] dark:bg-[#0c1620]">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Never miss an update.
              </h3>
              <p className="mt-0.5 text-xs text-slate-600 sm:text-sm dark:text-slate-400">
                Subscribe to the ToolsGrove newsletter for new tools, guides, and tips.
              </p>
            </div>
            <form
              onSubmit={handleSubscribe}
              className="flex w-full items-center gap-2 md:max-w-md"
            >
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email"
                aria-label="Email address for newsletter"
                className="h-10 min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 dark:border-white/[0.1] dark:bg-[#081217] dark:text-white dark:placeholder:text-slate-500"
              />
              <button
                type="submit"
                disabled={subscribing}
                className="h-10 shrink-0 rounded-xl bg-emerald-600 px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-500 disabled:opacity-60 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
              >
                {subscribing ? "..." : "Subscribe"}
              </button>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}

function FeaturedCard({
  article,
  index,
  onClick,
}: {
  article: BlogArticle;
  index: number;
  onClick: () => void;
}) {
  const theme = getTheme(article.category);

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.08 }}
      whileHover={{ y: -3 }}
      onClick={onClick}
      className={cn(
        "group grid grid-cols-1 overflow-hidden rounded-2xl border border-slate-200/90 bg-white text-left shadow-[0_4px_20px_-8px_rgba(15,23,42,0.08)] transition-all duration-300 hover:shadow-[0_14px_34px_-12px_rgba(16,185,129,0.2)] sm:grid-cols-[210px_1fr] dark:border-white/[0.08] dark:bg-[#0d1822]",
        theme.glowCls
      )}
    >
      {/* Left illustration panel */}
      <div
        className={cn(
          "relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br p-3 sm:h-auto",
          theme.bannerBg
        )}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-grid-pattern-sm opacity-20"
        />
        <ArticleArtwork category={article.category} variant="featured" />
      </div>

      {/* Right content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-emerald-500 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-950">
            Featured
          </span>
          <span
            className={cn(
              "rounded-full border px-2.5 py-0.5 text-[10px] font-semibold",
              theme.badgeCls
            )}
          >
            {article.category}
          </span>
        </div>

        <h3 className="text-lg font-bold leading-snug text-slate-900 transition-colors group-hover:text-emerald-700 sm:text-xl dark:text-white dark:group-hover:text-emerald-400">
          {article.title}
        </h3>
        <p className="mt-2 line-clamp-3 flex-1 text-xs leading-relaxed text-slate-600 sm:text-[13px] dark:text-slate-400">
          {article.excerpt}
        </p>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-3.5 dark:border-white/[0.07]">
          <div className="flex min-w-0 items-center gap-2.5">
            <div
              className={cn(
                "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-[11px] font-bold text-white shadow-xs",
                article.authorColor
              )}
            >
              {article.authorAvatar}
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-slate-800 dark:text-slate-200">
                {article.author}
              </p>
              <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                {article.date} · {article.readTime} min read
              </p>
            </div>
          </div>

          <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-emerald-700 transition-colors group-hover:text-emerald-600 dark:text-emerald-400">
            Read Article
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </motion.button>
  );
}

function ArticleCard({
  article,
  index,
  onClick,
}: {
  article: BlogArticle;
  index: number;
  onClick: () => void;
}) {
  const theme = getTheme(article.category);

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.25) }}
      whileHover={{ y: -4 }}
      onClick={onClick}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white text-left shadow-[0_2px_12px_-4px_rgba(15,23,42,0.06)] transition-all duration-300 hover:shadow-[0_14px_30px_-12px_rgba(16,185,129,0.18)] dark:border-white/[0.08] dark:bg-[#0d1822]",
        theme.glowCls
      )}
    >
      {/* Top illustrated banner */}
      <div
        className={cn(
          "relative flex h-40 items-center justify-center overflow-hidden bg-gradient-to-br p-3",
          theme.bannerBg
        )}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-grid-pattern-sm opacity-20"
        />
        <ArticleArtwork category={article.category} />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <span
          className={cn(
            "mb-3 inline-flex w-fit rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider",
            theme.badgeCls
          )}
        >
          {article.category}
        </span>

        <h3 className="text-[15px] font-bold leading-snug text-slate-900 transition-colors group-hover:text-emerald-700 sm:text-base dark:text-white dark:group-hover:text-emerald-400">
          {article.title}
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-xs leading-relaxed text-slate-600 sm:text-[13px] dark:text-slate-400">
          {article.excerpt}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] text-slate-500 dark:border-white/[0.07] dark:text-slate-400">
          <span className="tabular-nums">
            {article.date} · {article.readTime} min read
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400">
            Read
            <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </motion.button>
  );
}

function ArticleReader({ article, onBack }: { article: BlogArticle; onBack: () => void }) {
  const { goHome } = useStore();
  const paragraphs = article.content.split("\n\n");
  const theme = getTheme(article.category);

  return (
    <div className="min-h-[70vh] bg-slate-50/70 dark:bg-[#071016]">
      {/* Breadcrumb bar */}
      <div className="border-b border-slate-200/80 bg-white/85 backdrop-blur-xl dark:border-white/[0.07] dark:bg-[#0a141c]/85">
        <div className="mx-auto max-w-4xl px-4 py-3 sm:px-6">
          <div className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
            <button
              type="button"
              onClick={goHome}
              className="hover:text-emerald-600 dark:hover:text-emerald-400"
            >
              Home
            </button>
            <ChevronRight className="h-3.5 w-3.5" />
            <button
              type="button"
              onClick={onBack}
              className="hover:text-emerald-600 dark:hover:text-emerald-400"
            >
              Blog
            </button>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="truncate font-medium text-slate-800 dark:text-slate-200">
              {article.title}
            </span>
          </div>
        </div>
      </div>

      <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
        <button
          type="button"
          onClick={onBack}
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Blog
        </button>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm dark:border-white/[0.08] dark:bg-[#0d1822]"
        >
          {/* Illustrated article header banner */}
          <div
            className={cn(
              "relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br sm:h-52",
              theme.bannerBg
            )}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-grid-pattern-sm opacity-20"
            />
            <div className="h-36 w-72 sm:h-44 sm:w-80">
              <ArticleArtwork category={article.category} />
            </div>
          </div>

          <div className="p-6 sm:p-8 lg:p-10">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              {article.featured && (
                <span className="rounded-full bg-emerald-500 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-950">
                  Featured
                </span>
              )}
              <span
                className={cn(
                  "rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider",
                  theme.badgeCls
                )}
              >
                {article.category}
              </span>
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              {article.title}
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-4 border-b border-slate-100 pb-6 dark:border-white/[0.08]">
              <div className="flex items-center gap-2.5">
                <div
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br text-xs font-bold text-white shadow-xs",
                    article.authorColor
                  )}
                >
                  {article.authorAvatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    {article.author}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Author</p>
                </div>
              </div>
              <div className="h-8 w-px bg-slate-200 dark:bg-white/[0.08]" />
              <span className="flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400">
                <Calendar className="h-4 w-4" />
                {article.date}
              </span>
              <span className="flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400">
                <Clock className="h-4 w-4" />
                {article.readTime} min read
              </span>
            </div>

            {/* Tags */}
            <div className="my-6 flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-300"
                >
                  <Tag className="h-3 w-3" />
                  {tag}
                </span>
              ))}
            </div>

            {/* Content */}
            <div className="max-w-none space-y-4 text-slate-700 dark:text-slate-300">
              {paragraphs.map((p, i) => {
                if (p.startsWith("# ")) return null;
                if (p.startsWith("## ")) {
                  return (
                    <h2 key={i} className="pt-4 text-xl font-bold text-slate-900 dark:text-white">
                      {p.replace("## ", "")}
                    </h2>
                  );
                }
                if (p.startsWith("### ")) {
                  return (
                    <h3 key={i} className="pt-2 text-lg font-bold text-slate-900 dark:text-white">
                      {p.replace("### ", "")}
                    </h3>
                  );
                }
                if (p.match(/^\d+\.\s/m) || p.startsWith("- ")) {
                  const items = p.split("\n").filter((l) => l.trim());
                  const isOrdered = items[0]?.match(/^\d+\./);
                  const ListTag = isOrdered ? "ol" : "ul";
                  return (
                    <ListTag
                      key={i}
                      className={
                        isOrdered
                          ? "ml-6 list-decimal space-y-1.5"
                          : "ml-6 list-disc space-y-1.5"
                      }
                    >
                      {items.map((item, j) => (
                        <li key={j}>{renderInlineMarkdown(item.replace(/^(\d+\.|-)\s/, ""))}</li>
                      ))}
                    </ListTag>
                  );
                }
                return (
                  <p key={i} className="leading-relaxed">
                    {renderInlineMarkdown(p)}
                  </p>
                );
              })}
            </div>

            {/* Author bio */}
            <div className="mt-10 rounded-2xl border border-emerald-200/80 bg-emerald-50/60 p-5 dark:border-emerald-500/20 dark:bg-emerald-950/25">
              <div className="flex items-center gap-4">
                <div
                  className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br text-sm font-bold text-white shadow-md",
                    article.authorColor
                  )}
                >
                  {article.authorAvatar}
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">{article.author}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Contributor at ToolsGrove
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </article>
    </div>
  );
}
