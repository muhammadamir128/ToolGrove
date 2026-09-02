"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft, Search, Calculator, FileText, Repeat, Type, Globe,
  Code2, DollarSign, HeartPulse, GraduationCap, Sparkles, Clock,
  Image as ImageIcon, ShieldCheck, BarChart3, Wrench, SlidersHorizontal,
} from "lucide-react";
import { useStore } from "@/lib/store";
import {
  getCategoryById, getToolsByCategory, categories,
} from "@/lib/tools-data";
import { ToolCard } from "./ToolCard";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Calculator, FileText, Repeat, Type, Globe, Code2, DollarSign,
  HeartPulse, GraduationCap, Sparkles, Clock, Image: ImageIcon,
  ShieldCheck, BarChart3, Wrench,
};

type FilterType = "all" | "implemented" | "popular" | "new";

export function CategoryView() {
  const { activeCategoryId, goHome, openCategory } = useStore();
  const [filter, setFilter] = useState<FilterType>("all");
  const [search, setSearch] = useState("");

  const category = activeCategoryId ? getCategoryById(activeCategoryId) : null;
  const tools = activeCategoryId ? getToolsByCategory(activeCategoryId) : [];

  const filtered = useMemo(() => {
    let result = tools;
    if (filter === "implemented") result = result.filter((t) => t.implemented);
    if (filter === "popular") result = result.filter((t) => t.popular);
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (t) => t.name.toLowerCase().includes(q) || t.description.toLowerCase().includes(q)
      );
    }
    return result;
  }, [tools, filter, search]);

  if (!category) return null;
  const Icon = iconMap[category.iconName] || Wrench;

  const filters: { value: FilterType; label: string }[] = [
    { value: "all", label: "All Tools" },
    { value: "implemented", label: "Ready to Use" },
    { value: "popular", label: "Popular" },
    { value: "new", label: "New" },
  ];

  return (
    <div className="min-h-[60vh] bg-gradient-to-b from-emerald-50/30 to-white dark:from-emerald-950/10 dark:to-slate-950">
      {/* Category hero banner */}
      <div className="relative overflow-hidden border-b border-slate-200 dark:border-slate-800">
        <div className={cn("absolute inset-0 bg-gradient-to-br opacity-5", category.color)} />
        <div className="absolute inset-0 bg-grid-pattern-sm opacity-40" />
        <div className="relative mx-auto w-full max-w-[1720px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8 xl:px-12">
          <button
            onClick={goHome}
            className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-emerald-600 dark:text-slate-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </button>

          <div className="flex items-center gap-4">
            <div className={cn("flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-xl", category.color)}>
              <Icon className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                {category.name}
              </h1>
              <p className="mt-1 text-slate-600 dark:text-slate-400">
                {category.description} · {tools.length} tools available
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters + search */}
      <div className="sticky top-[105px] z-30 border-b border-slate-200 bg-white/90 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex w-full max-w-[1720px] flex-col gap-3 px-4 py-3 sm:px-6 lg:px-8 xl:px-12 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {filters.map((f) => (
              <button
                key={f.value}
                onClick={() => setFilter(f.value)}
                className={cn(
                  "rounded-full px-3 py-1.5 text-xs font-semibold transition-all",
                  filter === f.value
                    ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-500/25"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div className="relative md:w-64">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Search in ${category.name}...`}
              className="w-full rounded-full border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm outline-none transition-colors focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </div>
        </div>
      </div>

      {/* Tools grid */}
      <div className="mx-auto w-full max-w-[1720px] px-4 py-8 sm:px-6 lg:px-8 xl:px-12">
        {filtered.length > 0 ? (
          <>
            <div className="mb-4 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
              <SlidersHorizontal className="h-4 w-4" />
              Showing {filtered.length} of {tools.length} tools
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5">
              {filtered.map((tool, idx) => (
                <ToolCard key={tool.id} tool={tool} index={idx} />
              ))}
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 dark:bg-slate-800">
              <Search className="h-8 w-8 text-slate-400" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
              No tools found
            </h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Try a different search or filter
            </p>
          </div>
        )}

        {/* Other categories */}
        <div className="mt-16">
          <h2 className="mb-4 text-lg font-bold text-slate-900 dark:text-white">
            Explore Other Categories
          </h2>
          <div className="flex flex-wrap gap-2">
            {categories.filter((c) => c.id !== category.id).map((cat) => {
              const CatIcon = iconMap[cat.iconName] || Wrench;
              return (
                <button
                  key={cat.id}
                  onClick={() => openCategory(cat.id)}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition-all hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                >
                  <div className={cn("flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br text-white", cat.color)}>
                    <CatIcon className="h-3.5 w-3.5" />
                  </div>
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
