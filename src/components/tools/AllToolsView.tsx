"use client";

import { useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  BarChart3,
  Calculator,
  Check,
  ChevronDown,
  Clock,
  Code2,
  DollarSign,
  FileText,
  Globe,
  GraduationCap,
  HeartPulse,
  Image as ImageIcon,
  LayoutGrid,
  List,
  Repeat,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Type,
  Wrench,
  X,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ToolCard } from "@/components/tools/ToolCard";
import { allTools, categories, totalToolCount } from "@/lib/tools-data";
import { cn } from "@/lib/utils";

type SortType = "popular" | "az" | "za";

const sortLabels: Record<SortType, string> = {
  popular: "Popular",
  az: "Name (A–Z)",
  za: "Name (Z–A)",
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Calculator,
  FileText,
  Repeat,
  Type,
  Globe,
  Code2,
  DollarSign,
  HeartPulse,
  GraduationCap,
  Sparkles,
  Clock,
  Image: ImageIcon,
  ShieldCheck,
  BarChart3,
  Wrench,
};

export function AllToolsView() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [popularOnly, setPopularOnly] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sort, setSort] = useState<SortType>("popular");
  const resultsRef = useRef<HTMLDivElement>(null);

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
      return [...list].sort((a, b) => Number(Boolean(b.popular)) - Number(Boolean(a.popular)));
    }
    if (sort === "az") return [...list].sort((a, b) => a.name.localeCompare(b.name));
    return [...list].sort((a, b) => b.name.localeCompare(a.name));
  }, [search, selectedCategory, popularOnly, sort]);

  const hasFilter = search.trim().length > 0 || selectedCategory !== "all" || popularOnly;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-[70vh] bg-slate-50/70 pb-16 dark:bg-[#040d0f]">
      {/* STYLE 02 · Search-First Compact HUD Hero */}
      <section className="relative -mt-[84px] overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-emerald-50/80 via-emerald-50/25 to-slate-50/70 pt-[84px] dark:border-white/[0.06] dark:from-[#081B15] dark:via-[#061316] dark:to-[#040d0f]">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 h-[280px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/[0.12] blur-[100px] dark:bg-emerald-400/[0.14]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-grid-pattern-sm opacity-45 dark:opacity-20"
        />

        <div className="relative mx-auto w-full max-w-[1440px] px-4 pb-8 pt-9 text-center sm:px-6 sm:pt-11 lg:px-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px] dark:text-white">
            All Online{" "}
            <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-600 bg-clip-text text-transparent dark:from-emerald-300 dark:via-teal-300 dark:to-emerald-400">
              Tools
            </span>
          </h1>

          <p className="mx-auto mt-2.5 max-w-2xl text-sm text-slate-600 sm:text-[15px] dark:text-slate-300/75">
            Instant access to {totalToolCount} free browser-based tools across {categories.length}{" "}
            categories. No account required.
          </p>

          {/* Centered Glowing Command Search Bar */}
          <form
            role="search"
            onSubmit={handleSearchSubmit}
            className="mx-auto mt-6 flex max-w-[740px] items-center gap-2 rounded-xl border border-slate-200/90 bg-white/95 p-1.5 shadow-[0_12px_36px_-14px_rgba(15,23,42,0.12)] backdrop-blur-md transition-all focus-within:border-emerald-500 focus-within:ring-4 focus-within:ring-emerald-500/15 dark:border-emerald-400/25 dark:bg-[#0a1616]/95 dark:shadow-[0_0_40px_-16px_rgba(52,211,153,0.45),0_16px_42px_-16px_rgba(0,0,0,0.72)] dark:focus-within:border-emerald-400/55"
          >
            <Search
              aria-hidden
              className="ml-2.5 h-4 w-4 shrink-0 text-slate-400 dark:text-emerald-200/55"
            />
            <input
              id="all-tools-search"
              name="q"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search all tools"
              placeholder="What tool do you need today? (e.g. PDF to Word, Base64)..."
              className="h-9.5 min-w-0 flex-1 bg-transparent px-1 text-[13.5px] text-slate-900 outline-none placeholder:text-slate-400 focus-visible:outline-none dark:text-white dark:placeholder:text-slate-400"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="rounded-md p-1 text-slate-400 transition-colors hover:bg-slate-200 hover:text-slate-600 dark:hover:bg-white/[0.1] dark:hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(
                  new KeyboardEvent("keydown", { key: "k", ctrlKey: true, bubbles: true })
                )
              }
              title="Open quick command palette (Ctrl+K)"
              className="hidden shrink-0 items-center rounded-md border border-slate-200/90 bg-slate-100/85 px-2 py-1 font-mono text-[10.5px] font-medium leading-none text-slate-500 transition-colors hover:border-emerald-400/50 hover:text-emerald-700 sm:inline-flex dark:border-white/[0.1] dark:bg-white/[0.06] dark:text-slate-300 dark:hover:border-emerald-400/45 dark:hover:text-emerald-200"
            >
              ⌘ K
            </button>
            <button
              type="submit"
              className="group inline-flex h-9.5 shrink-0 items-center gap-1.5 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 px-4 text-xs font-semibold text-white shadow-[0_6px_18px_-6px_rgba(16,185,129,0.55)] transition-all hover:from-emerald-500 hover:to-teal-500 active:scale-95 dark:from-emerald-400 dark:to-teal-500 dark:text-[#04211a] dark:hover:from-emerald-300 dark:hover:to-teal-400"
            >
              <span>Search Tools</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </form>
        </div>
      </section>

      {/* Single-Row Sleek Sticky Filter & Control HUD */}
      <div className="sticky top-[84px] z-30 border-b border-slate-200/80 bg-white/92 backdrop-blur-xl dark:border-white/[0.06] dark:bg-[#071113]/92">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-2.5 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:px-8">
          {/* Category Pills with Icons (horizontal scroll on narrow viewports) */}
          <div
            onWheel={(e) => {
              if (e.deltaY !== 0) e.currentTarget.scrollLeft += e.deltaY;
            }}
            style={{
              maskImage: "linear-gradient(to right, black 0%, black 92%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to right, black 0%, black 92%, transparent 100%)",
            }}
            className="no-scrollbar flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto pb-0.5 pr-6 lg:pb-0"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={cn(
                "shrink-0 rounded-lg border px-3 py-1.5 text-[11.5px] font-semibold transition-all",
                selectedCategory === "all"
                  ? "border-emerald-500 bg-emerald-600 text-white shadow-[0_4px_14px_-4px_rgba(16,185,129,0.5)] dark:border-emerald-400/70 dark:bg-emerald-500/20 dark:text-emerald-200"
                  : "border-slate-200 bg-white text-slate-600 hover:border-emerald-300 hover:text-emerald-700 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-300 dark:hover:border-white/[0.16] dark:hover:text-white"
              )}
            >
              All ({totalToolCount})
            </button>

            {categories.map((cat) => {
              const Icon = iconMap[cat.iconName] || Wrench;
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={cn(
                    "inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11.5px] font-medium transition-all",
                    active
                      ? "border-emerald-500 bg-emerald-600 text-white shadow-[0_4px_14px_-4px_rgba(16,185,129,0.5)] dark:border-emerald-400/70 dark:bg-emerald-500/20 dark:text-emerald-200"
                      : "border-slate-200 bg-white text-slate-600 hover:border-emerald-300 hover:text-emerald-700 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-300 dark:hover:border-white/[0.16] dark:hover:text-white"
                  )}
                >
                  <Icon
                    className={cn(
                      "h-3 w-3 shrink-0",
                      active ? "text-white dark:text-emerald-300" : "text-emerald-600/80 dark:text-emerald-400/80"
                    )}
                  />
                  <span>{cat.name}</span>
                </button>
              );
            })}
          </div>

          {/* Right Controls: Popular Only | Sort Dropdown | View Dropdown */}
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setPopularOnly((v) => !v)}
              aria-pressed={popularOnly}
              className={cn(
                "inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-[11.5px] font-semibold transition-all",
                popularOnly
                  ? "border-amber-400/70 bg-amber-500/15 text-amber-700 dark:border-amber-400/50 dark:bg-amber-400/15 dark:text-amber-300"
                  : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-white/[0.09] dark:bg-white/[0.03] dark:text-slate-300 dark:hover:border-white/[0.18] dark:hover:text-white"
              )}
            >
              <Star
                className={cn(
                  "h-3 w-3",
                  popularOnly
                    ? "fill-amber-500 text-amber-500 dark:fill-amber-300 dark:text-amber-300"
                    : "text-amber-500 dark:text-amber-300/80"
                )}
              />
              <span>Popular Only</span>
            </button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-[11.5px] font-medium text-slate-700 transition-colors hover:border-slate-300 dark:border-white/[0.09] dark:bg-white/[0.03] dark:text-slate-200 dark:hover:border-white/[0.18]"
                >
                  <span className="text-slate-400 dark:text-slate-400">Sort:</span>
                  <span className="font-semibold">{sortLabels[sort]}</span>
                  <ChevronDown className="h-3 w-3 opacity-60" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-40 rounded-xl border border-slate-200 bg-white p-1 shadow-xl dark:border-white/[0.1] dark:bg-[#071113]"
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

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-[11.5px] font-medium text-slate-700 transition-colors hover:border-slate-300 dark:border-white/[0.09] dark:bg-white/[0.03] dark:text-slate-200 dark:hover:border-white/[0.18]"
                >
                  <span className="text-slate-400 dark:text-slate-400">View:</span>
                  <span className="inline-flex items-center gap-1 font-semibold">
                    {viewMode === "grid" ? (
                      <>
                        <LayoutGrid className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                        Grid
                      </>
                    ) : (
                      <>
                        <List className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                        List
                      </>
                    )}
                  </span>
                  <ChevronDown className="h-3 w-3 opacity-60" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-32 rounded-xl border border-slate-200 bg-white p-1 shadow-xl dark:border-white/[0.1] dark:bg-[#071113]"
              >
                <DropdownMenuItem
                  onClick={() => setViewMode("grid")}
                  className="flex cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-xs font-medium"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <LayoutGrid className="h-3.5 w-3.5" /> Grid
                  </span>
                  {viewMode === "grid" && <Check className="h-3.5 w-3.5 text-emerald-500" />}
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => setViewMode("list")}
                  className="flex cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-xs font-medium"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <List className="h-3.5 w-3.5" /> List
                  </span>
                  {viewMode === "list" && <Check className="h-3.5 w-3.5 text-emerald-500" />}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* Results Area */}
      <div
        ref={resultsRef}
        className="mx-auto w-full max-w-[1440px] scroll-mt-[150px] px-4 pt-6 sm:px-6 lg:px-8"
      >
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 sm:text-sm dark:text-slate-400">
          <span>
            Showing{" "}
            <strong className="font-semibold text-slate-900 dark:text-white">
              {filtered.length}
            </strong>{" "}
            of{" "}
            <strong className="font-semibold text-slate-900 dark:text-white">
              {totalToolCount}
            </strong>{" "}
            tools available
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
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white px-6 py-20 text-center dark:border-white/[0.1] dark:bg-[#0a1616]">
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
