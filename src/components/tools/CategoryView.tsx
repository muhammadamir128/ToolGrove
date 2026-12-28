"use client";

import { useState, useMemo } from "react";
import {
  ArrowLeft,
  Search,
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
  Image as ImageIcon,
  ShieldCheck,
  BarChart3,
  Wrench,
  SlidersHorizontal,
  LayoutGrid,
  List,
  ArrowUpDown,
  X,
  Check,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useStore } from "@/lib/store";
import { getCategoryById, getToolsByCategory, categories } from "@/lib/tools-data";
import { ToolCard } from "./ToolCard";
import { cn } from "@/lib/utils";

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

const motifSymbols: Record<string, string[]> = {
  calculators: ["+", "−", "÷", "×", "√", "%"],
  "pdf-tools": ["PDF", "A4", "↗", "▤", "✂", "⊞"],
  converters: ["⇄", "HEX", "CSV", "JSON", "°C", "px"],
  "text-tools": ["Aa", "¶", "∑", "“”", "≡", "#"],
  "web-seo-tools": ["</>", "SEO", "⌘", "URL", "H1", "@"],
  "developer-tools": ["{ }", "=>", "[]", "&&", "01", "$_"],
  "finance-tools": ["$", "%", "↗", "€", "£", "¥"],
  "health-fitness": ["♥", "kg", "cm", "BMI", "cal", "+"],
  education: ["GPA", "π", "∑", "A+", "√", "f(x)"],
  generators: ["*", "✦", "QR", "#", "ID", "◎"],
  "date-time": ["24h", "UTC", "Δt", "GMT", "ms", "◷"],
  "image-tools": ["px", "SVG", "PNG", "JPG", "4K", "◻"],
  "security-crypto": ["SHA", "AES", "0x", "KEY", "2FA", "✦"],
  "data-analysis": ["σ", "μ", "∑", "R²", "CSV", "%"],
  "misc-tools": ["★", "01", "XIV", "α", "Ω", "⌘"],
};

type FilterType = "all" | "popular";
type SortType = "popular" | "az" | "za";

const sortLabels: Record<SortType, string> = {
  popular: "Popular",
  az: "Name (A–Z)",
  za: "Name (Z–A)",
};

export function CategoryView({ categoryId }: { categoryId: string }) {
  const { goHome, openCategory } = useStore();
  const [filter, setFilter] = useState<FilterType>("all");
  const [sort, setSort] = useState<SortType>("popular");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [search, setSearch] = useState("");

  const category = getCategoryById(categoryId);
  const tools = useMemo(() => getToolsByCategory(categoryId), [categoryId]);
  const popularCount = useMemo(() => tools.filter((t) => t.popular).length, [tools]);

  const filtered = useMemo(() => {
    let result = [...tools];
    if (filter === "popular") result = result.filter((t) => t.popular);
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q)
      );
    }
    if (sort === "popular") {
      result.sort((a, b) => Number(Boolean(b.popular)) - Number(Boolean(a.popular)));
    } else if (sort === "az") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      result.sort((a, b) => b.name.localeCompare(a.name));
    }
    return result;
  }, [tools, filter, search, sort]);

  if (!category) return null;
  const Icon = iconMap[category.iconName] || Wrench;
  const symbols = motifSymbols[category.id] ?? ["✦", "◈", "↗", "◇", "+", "◎"];

  const hasActiveFilter = filter !== "all" || search.trim().length > 0;

  return (
    <div className="min-h-[70vh] bg-slate-50/70 dark:bg-[#081217]">
      {/* Seamless Category Hero Banner (wraps behind floating header pill) */}
      <section className="relative isolate -mt-[84px] overflow-hidden border-b border-emerald-100 bg-gradient-to-b from-emerald-50/90 via-emerald-50/40 to-white pt-[84px] dark:border-white/[0.07] dark:from-[#081d18] dark:via-[#071618] dark:to-[#081217]">
        {/* Radial ambient glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_75%_at_18%_65%,rgb(16_185_129/0.16),transparent_70%)] dark:bg-[radial-gradient(ellipse_50%_80%_at_18%_65%,rgb(16_185_129/0.22),transparent_70%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_40%_70%_at_88%_45%,rgb(16_185_129/0.12),transparent_70%)] dark:bg-[radial-gradient(ellipse_40%_70%_at_88%_45%,rgb(16_185_129/0.16),transparent_70%)]"
        />
        {/* Crisp subtle grid */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-grid-pattern-sm opacity-75 dark:opacity-55"
        />

        {/* Decorative floating motif symbols on the right */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[36%] select-none overflow-hidden lg:block"
        >
          <span className="absolute right-[18%] top-[24%] font-mono text-2xl font-bold text-emerald-600/20 dark:text-emerald-400/25">
            {symbols[0]}
          </span>
          <span className="absolute right-[5%] top-[34%] font-mono text-xl font-bold text-emerald-600/15 dark:text-emerald-400/20">
            {symbols[1]}
          </span>
          <span className="absolute right-[11%] top-[52%] font-mono text-3xl font-bold text-emerald-600/20 dark:text-emerald-400/25">
            {symbols[2]}
          </span>
          <span className="absolute right-[26%] top-[62%] font-mono text-2xl font-bold text-teal-600/18 dark:text-teal-400/22">
            {symbols[3]}
          </span>
          <span className="absolute right-[14%] bottom-[16%] font-mono text-3xl font-semibold text-emerald-600/20 dark:text-emerald-400/25">
            {symbols[4]}
          </span>
          <span className="absolute right-[4%] bottom-[28%] font-mono text-xl font-bold text-emerald-600/15 dark:text-emerald-400/20">
            {symbols[5]}
          </span>
        </div>

        <div className="relative mx-auto w-full max-w-[1640px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          <button
            type="button"
            onClick={goHome}
            className="mb-5 inline-flex items-center gap-1.5 rounded-lg px-1 py-0.5 text-sm font-medium text-slate-600 transition-colors hover:text-emerald-700 dark:text-slate-400 dark:hover:text-emerald-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </button>

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div
              className={cn(
                "flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-[0_10px_30px_-8px_rgba(16,185,129,0.55)] ring-4 ring-white/70 dark:ring-white/[0.06]",
                category.color
              )}
            >
              <Icon className="h-8 w-8" />
            </div>

            <div className="min-w-0">
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                {category.name}
              </h1>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300/85 sm:text-base">
                {category.description}. 100% free, fast, secure, and client-side.
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
                  <Sparkles className="h-3 w-3" />
                  {tools.length} Tools Available
                </span>
                {popularCount > 0 && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/80 px-3 py-1 text-xs font-medium text-slate-600 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-300">
                    {popularCount} Popular
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Filter & Toolbar Bar */}
      <div className="sticky top-[84px] z-30 border-b border-slate-200/90 bg-white/92 backdrop-blur-xl dark:border-white/[0.07] dark:bg-[#081217]/90">
        <div className="mx-auto flex w-full max-w-[1640px] flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          {/* Left: Filter pills */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setFilter("all")}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all",
                filter === "all"
                  ? "bg-emerald-600 text-white shadow-[0_2px_10px_-2px_rgba(5,150,105,0.5)] dark:bg-emerald-500"
                  : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-white/[0.18] dark:hover:bg-white/[0.08] dark:hover:text-white"
              )}
            >
              All Tools ({tools.length})
            </button>
            <button
              type="button"
              onClick={() => setFilter("popular")}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all",
                filter === "popular"
                  ? "bg-emerald-600 text-white shadow-[0_2px_10px_-2px_rgba(5,150,105,0.5)] dark:bg-emerald-500"
                  : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-white/[0.18] dark:hover:bg-white/[0.08] dark:hover:text-white"
              )}
            >
              Popular ({popularCount})
            </button>
          </div>

          {/* Right: Search + View toggle + Sort */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative min-w-0 flex-1 sm:w-64 sm:flex-none">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={`Search ${tools.length} ${category.name.toLowerCase()}...`}
                aria-label={`Search in ${category.name}`}
                className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50/80 pl-9 pr-8 text-xs text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/15 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-emerald-500/60 dark:focus:bg-white/[0.07]"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:bg-slate-200 hover:text-slate-600 dark:hover:bg-white/[0.1] dark:hover:text-white"
                >
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>

            {/* Grid / List View Switcher */}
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
                title="Grid view"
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
                title="List view"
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

            {/* Sort Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50/80 px-3 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-white dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-white/[0.18] dark:hover:bg-white/[0.08]"
                >
                  <ArrowUpDown className="h-3 w-3 text-slate-400" />
                  <span className="hidden sm:inline text-slate-500 dark:text-slate-400">Sort by:</span>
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
      </div>

      {/* Main Content Grid / List */}
      <div className="mx-auto w-full max-w-[1640px] px-4 py-7 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2 text-sm text-slate-600 dark:text-slate-400">
          <span className="inline-flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-slate-400" />
            <span>
              Showing <strong className="font-semibold text-slate-900 dark:text-white">{filtered.length}</strong> of{" "}
              <strong className="font-semibold text-slate-900 dark:text-white">{tools.length}</strong> tools
            </span>
          </span>
          {hasActiveFilter && (
            <button
              type="button"
              onClick={() => {
                setFilter("all");
                setSearch("");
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
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white px-6 py-20 text-center dark:border-white/[0.1] dark:bg-[#0e1b22]">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 dark:bg-white/[0.06]">
              <Search className="h-7 w-7 text-slate-400" />
            </div>
            <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-white">
              No tools match your filter
            </h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Try a different keyword or reset the active filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter("all");
                setSearch("");
              }}
              className="mt-4 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
            >
              Show all {tools.length} tools
            </button>
          </div>
        )}

        {/* Explore Other Categories */}
        <div className="mt-14 border-t border-slate-200/80 pt-10 dark:border-white/[0.07]">
          <h2 className="mb-4 text-lg font-bold tracking-tight text-slate-900 dark:text-white">
            Explore Other Categories
          </h2>
          <div className="flex flex-wrap gap-2">
            {categories
              .filter((c) => c.id !== category.id)
              .map((cat) => {
                const CatIcon = iconMap[cat.iconName] || Wrench;
                return (
                  <button
                    type="button"
                    key={cat.id}
                    onClick={() => openCategory(cat.id)}
                    className="group inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 shadow-xs transition-all hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-700 dark:border-white/[0.08] dark:bg-[#0e1b22] dark:text-slate-300 dark:hover:border-emerald-500/45 dark:hover:bg-emerald-950/35 dark:hover:text-emerald-300"
                  >
                    <span
                      className={cn(
                        "flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br text-white transition-transform group-hover:scale-105",
                        cat.color
                      )}
                    >
                      <CatIcon className="h-3.5 w-3.5" />
                    </span>
                    <span>{cat.name}</span>
                  </button>
                );
              })}
          </div>
        </div>
      </div>
    </div>
  );
}
