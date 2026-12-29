"use client";

import { useState, useMemo, type ReactNode } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft, Clock, Calendar, Search, Tag, ChevronRight,
  BookOpen, TrendingUp,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { blogArticles, type BlogArticle } from "@/lib/blog-data";
import { cn } from "@/lib/utils";

export function BlogView() {
  const { goHome } = useStore();
  const [search, setSearch] = useState("");
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);

  const filtered = useMemo(() => {
    if (!search.trim()) return blogArticles;
    const q = search.toLowerCase();
    return blogArticles.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.tags.some((t) => t.toLowerCase().includes(q))
    );
  }, [search]);

  if (activeArticle) {
    return <ArticleReader article={activeArticle} onBack={() => setActiveArticle(null)} />;
  }

  const featured = blogArticles.filter((a) => a.featured);
  const regular = filtered.filter((a) => !a.featured || !search);

  return (
    <div className="min-h-[60vh] bg-gradient-to-b from-emerald-50/30 to-white dark:from-emerald-950/10 dark:to-slate-950">
      {/* Header */}
      <div className="relative overflow-hidden border-b border-slate-200 bg-white/80 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/80">
        <div className="absolute inset-0 bg-grid-pattern opacity-30" />
        <div className="relative mx-auto w-full max-w-[1720px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8 xl:px-12">
          <button
            onClick={goHome}
            className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-emerald-600 dark:text-slate-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </button>
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-xl">
              <BookOpen className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                ToolsGrove Blog
              </h1>
              <p className="mt-1 text-slate-600 dark:text-slate-400">
                Guides, tutorials, and tips to get the most from our tools
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1720px] px-4 py-8 sm:px-6 lg:px-8 xl:px-12">
        {/* Search */}
        <div className="mb-8 flex justify-center">
          <div className="relative w-full max-w-lg">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search articles..."
              className="w-full rounded-full border border-slate-200 bg-white py-2.5 pl-12 pr-4 text-sm shadow-sm outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </div>
        </div>

        {!search && featured.length > 0 && (
          <>
            <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
              <TrendingUp className="h-5 w-5 text-emerald-500" />
              Featured Articles
            </h2>
            <div className="mb-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {featured.map((article, idx) => (
                <FeaturedCard key={article.id} article={article} index={idx} onClick={() => setActiveArticle(article)} />
              ))}
            </div>
          </>
        )}

        <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
          <BookOpen className="h-5 w-5 text-emerald-500" />
          {search ? `Search Results (${filtered.length})` : "All Articles"}
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {(search ? filtered : regular).map((article, idx) => (
            <ArticleCard key={article.id} article={article} index={idx} onClick={() => setActiveArticle(article)} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 dark:bg-slate-800">
              <Search className="h-8 w-8 text-slate-400" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">No articles found</h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Try a different search term</p>
          </div>
        )}
      </div>
    </div>
  );
}

function FeaturedCard({ article, index, onClick }: { article: BlogArticle; index: number; onClick: () => void }) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      onClick={onClick}
      className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-card transition-all hover:shadow-float dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="absolute right-0 top-0 h-32 w-32 bg-gradient-to-br from-emerald-400/10 to-teal-400/10 blur-2xl" />
      <div className="relative">
        <div className="mb-3 flex items-center gap-2">
          <span className="rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
            Featured
          </span>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            {article.category}
          </span>
        </div>
        <h3 className="mb-2 text-xl font-bold text-slate-900 transition-colors group-hover:text-emerald-600 dark:text-white dark:group-hover:text-emerald-400">
          {article.title}
        </h3>
        <p className="mb-4 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">{article.excerpt}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={cn("flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br text-xs font-bold text-white", article.authorColor)}>
              {article.authorAvatar}
            </div>
            <div>
              <p className="text-xs font-medium text-slate-700 dark:text-slate-300">{article.author}</p>
              <p className="text-[10px] text-slate-400">{article.date}</p>
            </div>
          </div>
          <span className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
            <Clock className="h-3 w-3" />
            {article.readTime} min
          </span>
        </div>
      </div>
    </motion.button>
  );
}

function ArticleCard({ article, index, onClick }: { article: BlogArticle; index: number; onClick: () => void }) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.06 }}
      whileHover={{ y: -4 }}
      onClick={onClick}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-card transition-all hover:shadow-float dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="relative h-32 overflow-hidden bg-gradient-to-br from-emerald-500 to-teal-600">
        <div className="absolute inset-0 bg-grid-pattern opacity-20" />
        <div className="absolute inset-0 flex items-center justify-center">
          <BookOpen className="h-12 w-12 text-white/30" />
        </div>
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700 backdrop-blur">
          {article.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="mb-2 line-clamp-2 font-bold text-slate-900 transition-colors group-hover:text-emerald-600 dark:text-white dark:group-hover:text-emerald-400">
          {article.title}
        </h3>
        <p className="mb-3 line-clamp-2 flex-1 text-xs text-slate-600 dark:text-slate-400">{article.excerpt}</p>
        <div className="flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-800">
          <span className="flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
            <Calendar className="h-3 w-3" />
            {article.date}
          </span>
          <span className="flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
            <Clock className="h-3 w-3" />
            {article.readTime} min read
          </span>
        </div>
      </div>
    </motion.button>
  );
}

function renderInlineMarkdown(text: string): ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith("**") && token.endsWith("**") && token.length > 4) {
      return <strong key={idx}>{token.slice(2, -2)}</strong>;
    }
    if (token.startsWith("`") && token.endsWith("`") && token.length > 2) {
      return (
        <code
          key={idx}
          className="rounded bg-emerald-50 px-1.5 py-0.5 text-sm text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    return token;
  });
}

function ArticleReader({ article, onBack }: { article: BlogArticle; onBack: () => void }) {
  const { goHome } = useStore();
  const paragraphs = article.content.split("\n\n");

  return (
    <div className="min-h-[60vh] bg-gradient-to-b from-white to-emerald-50/30 dark:from-slate-950 dark:to-emerald-950/10">
      {/* Breadcrumb */}
      <div className="border-b border-slate-200 bg-white/80 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/80">
        <div className="mx-auto max-w-4xl px-4 py-3 sm:px-6">
          <div className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
            <button onClick={goHome} className="hover:text-emerald-600 dark:hover:text-emerald-400">Home</button>
            <ChevronRight className="h-3.5 w-3.5" />
            <button onClick={onBack} className="hover:text-emerald-600 dark:hover:text-emerald-400">Blog</button>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="truncate font-medium text-slate-700 dark:text-slate-300">{article.title}</span>
          </div>
        </div>
      </div>

      <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <button
          onClick={onBack}
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-emerald-600 dark:text-slate-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Blog
        </button>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="mb-4 flex items-center gap-2">
            <span className="rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
              {article.category}
            </span>
            {article.featured && (
              <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:bg-amber-950/50 dark:text-amber-400">
                Featured
              </span>
            )}
          </div>

          <h1 className="mb-4 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            {article.title}
          </h1>

          <div className="mb-8 flex flex-wrap items-center gap-4 border-b border-slate-200 pb-6 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <div className={cn("flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br text-sm font-bold text-white", article.authorColor)}>
                {article.authorAvatar}
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{article.author}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Author</p>
              </div>
            </div>
            <div className="h-8 w-px bg-slate-200 dark:bg-slate-700" />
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
          <div className="mb-6 flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <span key={tag} className="flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                <Tag className="h-3 w-3" />
                {tag}
              </span>
            ))}
          </div>

          {/* Content */}
          <div className="max-w-none space-y-4 text-slate-700 dark:text-slate-300">
            {paragraphs.map((p, i) => {
              if (p.startsWith("# ")) {
                return null;
              }
              if (p.startsWith("## ")) {
                return (
                  <h2 key={i} className="mt-8 text-xl font-bold text-slate-900 dark:text-white">
                    {p.replace("## ", "")}
                  </h2>
                );
              }
              if (p.startsWith("### ")) {
                return (
                  <h3 key={i} className="mt-6 text-lg font-bold text-slate-900 dark:text-white">
                    {p.replace("### ", "")}
                  </h3>
                );
              }
              // Check if it's a list
              if (p.match(/^\d+\.\s/m) || p.startsWith("- ")) {
                const items = p.split("\n").filter((l) => l.trim());
                const isOrdered = items[0]?.match(/^\d+\./);
                const ListTag = isOrdered ? "ol" : "ul";
                return (
                  <ListTag key={i} className={isOrdered ? "ml-6 list-decimal space-y-1.5" : "ml-6 list-disc space-y-1.5"}>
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
          <div className="mt-10 rounded-2xl border border-slate-200 bg-gradient-to-br from-emerald-50 to-teal-50 p-6 dark:border-slate-800 dark:from-emerald-950/30 dark:to-teal-950/30">
            <div className="flex items-center gap-4">
              <div className={cn("flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br text-lg font-bold text-white shadow-lg", article.authorColor)}>
                {article.authorAvatar}
              </div>
              <div>
                <p className="font-bold text-slate-900 dark:text-white">{article.author}</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">Contributor at ToolsGrove</p>
              </div>
            </div>
          </div>
        </motion.div>
      </article>
    </div>
  );
}
