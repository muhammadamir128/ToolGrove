"use client";

import { useMemo, useState } from "react";
import { ArrowLeft, ArrowUpDown, Check, LayoutGrid, List, Search, Wrench, X } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ToolCard } from "@/components/tools/ToolCard";
import { useStore } from "@/lib/store";
import { allTools, categories, totalToolCount } from "@/lib/tools-data";
import { cn } from "@/lib/utils";

type SortType = "popular" | "az" | "za";

const sortLabels: Record<SortType, string> = {
  popular: "Popular",
  az: "Name (A–Z)",
  za: "Name (Z–A)",
};

export function AllToolsView() {
  const { goHome } = useStore();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [popularOnly, setPopularOnly] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sort, setSort] = useState<SortType>("popular");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = allTools.filter((tool) => {
      if (selectedCategory !== "all" && tool.categoryId !== selectedCategory) return false;
      if (popularOnly && !tool.popular) return false;
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.categoryId.toLowerCase().includes(q)
      );
    });
    if (sort === "popular") {
      return list.sort((a, b) => Number(Boolean(b.popular)) - Number(Boolean(a.popular)));
    }
    if (sort === "az") return list.sort((a, b) => a.name.localeCompare(b.name));
    return list.sort((a, b) => b.name.localeCompare(a.name));
  }, [search, selectedCategory, popularOnly, sort]);

  const hasFilter = search.trim().length > 0 || selectedCategory !== "all" || popularOnly;

  return (
    <div className="min-h-[70vh] bg-slate-50/70 pb-16 dark:bg-[#071016]">
      <section className="relative -mt-[84px] overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-emerald-50/80 via-emerald-50/25 to-slate-50/70 pt-[84px] dark:border-white/[0.07] dark:from-[#081d18] dark:via-[#071618] dark:to-[#071016]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_48%_75%_at_12%_65%,rgb(16_185_129/0.12),transparent_70%)] dark:bg-[radial-gradient(ellipse_48%_80%_at_12%_65%,rgb(16_185_129/0.16),transparent_70%)]"
        />
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid-pattern-sm opacity-45 dark:opacity-25" />
        <div className="relative mx-auto w-full max-w-[1640px] px-4 pb-8 pt-6 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={goHome}
            className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-emerald-700 dark:text-slate-400 dark:hover:text-emerald-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </button>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-lg sm:h-14 sm:w-14">
                <Wrench className="h-6 w-6 sm:h-7 sm:w-7" />
              </div>
              <div>
                <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                  All Online Tools
                </h1>
                <p className="mt-0.5 text-sm text-slate-600 sm:text-[15px] dark:text-slate-400">
                  Browse all {totalToolCount} free tools across {categories.length} categories — zero sign-up required.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="sticky top-[84px] z-30 border-b border-slate-200/80 bg-white/92 backdrop-blur-xl dark:border-white/[0.07] dark:bg-[#081217]/92">
        <div className="mx-auto flex w-full max-w-[1640px] flex-col gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative min-w-0 flex-1 sm:max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search all tools..."
                aria-label="Search all tools"
                className="h-9.5 w-full rounded-xl border border-slate-200 bg-slate-50/80 pl-10 pr-8 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/15 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-white dark:placeholder:text-slate-500"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:bg-slate-200 hover:text-slate-600 dark:hover:bg-white/[0.1] dark:hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setPopularOnly((v) => !v)}
                aria-pressed={popularOnly}
                className={cn(
                  "h-9 rounded-lg border px-3 text-xs font-semibold transition-colors",
                  popularOnly
                    ? "border-rose-400 bg-rose-500 text-white"
                    : "border-slate-200 bg-slate-50/80 text-slate-700 hover:border-slate-300 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-slate-300"
                )}
              >
                Popular Only
              </button>

              <div
                role="group"
                aria-label="Layout view"
                className="inline-flex h-9 items-center rounded-lg border border-slate-200 bg-slate-50/80 p-0.5 dark:border-white/[0.1] dark:bg-white/[0.04]"
              >
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  aria-pressed={viewMode === "grid"}
                  aria-label="Grid view"
                  className={cn(
                    "flex h-7.5 w-8 items-center justify-center rounded-md transition-colors",
                    viewMode === "grid"
                      ? "bg-white text-emerald-600 shadow-xs dark:bg-white/[0.12] dark:text-emerald-400"
                      : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                  )}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("list")}
                  aria-pressed={viewMode === "list"}
                  aria-label="List view"
                  className={cn(
                    "flex h-7.5 w-8 items-center justify-center rounded-md transition-colors",
                    viewMode === "list"
                      ? "bg-white text-emerald-600 shadow-xs dark:bg-white/[0.12] dark:text-emerald-400"
                      : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                  )}
                >
                  <List className="h-3.5 w-3.5" />
                </button>
              </div>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50/80 px-3 text-xs font-medium text-slate-700 hover:bg-white dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-slate-200"
                  >
                    <ArrowUpDown className="h-3 w-3 text-slate-400" />
                    <span className="font-semibold">{sortLabels[sort]}</span>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="w-40 rounded-xl border border-slate-200 bg-white p-1 shadow-xl dark:border-white/[0.1] dark:bg-[#0f1b21]"
                >
                  {(Object.keys(sortLabels) as SortType[]).map((key) => (
                    <DropdownMenuItem
                      key={key}
                      onClick={() => setSort(key)}
                      className="flex cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-xs font-medium"
                    >
                      <span>{sortLabels[key]}</span>
                      {sort === key && <Check className="h-3.5 w-3.5 text-emerald-500" />}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          <div
            onWheel={(e) => {
              if (e.deltaY !== 0) e.currentTarget.scrollLeft += e.deltaY;
            }}
            className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={cn(
                "shrink-0 rounded-full border px-3 py-1 text-xs font-semibold transition-all",
                selectedCategory === "all"
                  ? "border-emerald-500 bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950"
                  : "border-slate-200 bg-white text-slate-600 hover:border-emerald-300 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-300"
              )}
            >
              All ({totalToolCount})
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={cn(
                  "shrink-0 rounded-full border px-3 py-1 text-xs font-semibold transition-all",
                  selectedCategory === cat.id
                    ? "border-emerald-500 bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950"
                    : "border-slate-200 bg-white text-slate-600 hover:border-emerald-300 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-300"
                )}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1640px] px-4 pt-7 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2 text-sm text-slate-600 dark:text-slate-400">
          <span>
            Showing <strong className="text-slate-900 dark:text-white">{filtered.length}</strong> of{" "}
            <strong className="text-slate-900 dark:text-white">{totalToolCount}</strong> tools
          </span>
          {hasFilter && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setSelectedCategory("all");
                setPopularOnly(false);
              }}
              className="text-xs font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
            >
              Reset filters
            </button>
          )}
        </div>

        {filtered.length > 0 ? (
          viewMode === "grid" ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((tool, idx) => (
                <ToolCard key={tool.id} tool={tool} index={idx} layout="grid" />
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-2.5">
              {filtered.map((tool, idx) => (
                <ToolCard key={tool.id} tool={tool} index={idx} layout="list" />
              ))}
            </div>
          )
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white px-6 py-20 text-center dark:border-white/[0.1] dark:bg-[#0d1822]">
            <Search className="h-8 w-8 text-slate-400" />
            <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-white">
              No tools match your filters
            </h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Try a different keyword or clear the active category filter.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
