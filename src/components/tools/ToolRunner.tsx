"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Heart,
  ChevronRight,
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
  Clock as ClockIcon,
  Image as ImageIcon,
  ShieldCheck,
  BarChart3,
  Wrench,
  Home as HomeIcon,
  Zap,
  ArrowRight,
  FunctionSquare,
  Percent,
  TrendingUp,
  Banknote,
  CreditCard,
  Landmark,
  Ruler,
  Thermometer,
  Cake,
  Scale,
  Flame,
  Tag,
  Images,
  Combine,
  Scissors,
  RotateCw,
  Stamp,
  Crop,
  FileOutput,
  Braces,
  FileSpreadsheet,
  Binary,
  FileCode2,
  Link2,
  Palette,
  FileCode,
  Hash,
  Radio,
  Divide,
  Spline,
  Ratio,
  Hexagon,
  SpellCheck,
} from "lucide-react";
import { useStore } from "@/lib/store";
import {
  getToolById,
  getCategoryById,
  getToolsByCategory,
} from "@/lib/tools-data";
import { getLazyToolComponent } from "./implementations";
import { ToolGuideCard } from "./ToolGuideCard";
import { Reviews } from "./Reviews";
import { RecentlyViewed } from "./RecentlyViewed";
import { SocialShare } from "./SocialShare";
import { ToolExportBar } from "./ToolExportBar";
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
  Clock: ClockIcon,
  Image: ImageIcon,
  ShieldCheck,
  BarChart3,
  Wrench,
  FunctionSquare,
  Percent,
  TrendingUp,
  Banknote,
  CreditCard,
  Landmark,
  Ruler,
  Thermometer,
  Cake,
  Scale,
  Flame,
  Tag,
  Images,
  Combine,
  Scissors,
  RotateCw,
  Stamp,
  Crop,
  FileOutput,
  Braces,
  FileSpreadsheet,
  Binary,
  FileCode2,
  Link2,
  Palette,
  FileCode,
  Hash,
  Radio,
  Divide,
  Spline,
  Ratio,
  Hexagon,
  Spellcheck: SpellCheck,
};

const accentTileMap: Record<string, string> = {
  emerald:
    "bg-emerald-50 text-emerald-600 border-emerald-200/80 dark:bg-emerald-500/12 dark:text-emerald-400 dark:border-emerald-400/20",
  rose:
    "bg-rose-50 text-rose-600 border-rose-200/80 dark:bg-rose-500/12 dark:text-rose-400 dark:border-rose-400/20",
  violet:
    "bg-violet-50 text-violet-600 border-violet-200/80 dark:bg-violet-500/12 dark:text-violet-400 dark:border-violet-400/20",
  sky:
    "bg-sky-50 text-sky-600 border-sky-200/80 dark:bg-sky-500/12 dark:text-sky-400 dark:border-sky-400/20",
  amber:
    "bg-amber-50 text-amber-600 border-amber-200/80 dark:bg-amber-500/12 dark:text-amber-400 dark:border-amber-400/20",
  indigo:
    "bg-indigo-50 text-indigo-600 border-indigo-200/80 dark:bg-indigo-500/12 dark:text-indigo-400 dark:border-indigo-400/20",
  teal:
    "bg-teal-50 text-teal-600 border-teal-200/80 dark:bg-teal-500/12 dark:text-teal-400 dark:border-teal-400/20",
  pink:
    "bg-pink-50 text-pink-600 border-pink-200/80 dark:bg-pink-500/12 dark:text-pink-400 dark:border-pink-400/20",
  blue:
    "bg-blue-50 text-blue-600 border-blue-200/80 dark:bg-blue-500/12 dark:text-blue-400 dark:border-blue-400/20",
  purple:
    "bg-purple-50 text-purple-600 border-purple-200/80 dark:bg-purple-500/12 dark:text-purple-400 dark:border-purple-400/20",
  orange:
    "bg-orange-50 text-orange-600 border-orange-200/80 dark:bg-orange-500/12 dark:text-orange-400 dark:border-orange-400/20",
  cyan:
    "bg-cyan-50 text-cyan-600 border-cyan-200/80 dark:bg-cyan-500/12 dark:text-cyan-400 dark:border-cyan-400/20",
  red:
    "bg-red-50 text-red-600 border-red-200/80 dark:bg-red-500/12 dark:text-red-400 dark:border-red-400/20",
  lime:
    "bg-lime-50 text-lime-700 border-lime-200/80 dark:bg-lime-500/12 dark:text-lime-400 dark:border-lime-400/20",
  slate:
    "bg-slate-100 text-slate-700 border-slate-200/80 dark:bg-slate-500/15 dark:text-slate-300 dark:border-slate-400/20",
};

export function ToolRunner({ toolId }: { toolId: string }) {
  const { goHome, openCategory, toggleFavorite, favorites } = useStore();

  const tool = getToolById(toolId);

  const related = useMemo(() => {
    if (!tool) return [];
    return getToolsByCategory(tool.categoryId)
      .filter((t) => t.id !== tool.id)
      .slice(0, 4);
  }, [tool]);

  if (!tool) return null;

  const category = getCategoryById(tool.categoryId);
  const categoryToolCount = getToolsByCategory(tool.categoryId).length;
  const Icon = iconMap[tool.iconName] || Wrench;
  const isFav = favorites.includes(tool.id);

  const ToolComponent = tool.toolType ? getLazyToolComponent(tool.toolType) : null;

  return (
    <div className="min-h-[70vh] bg-slate-50/70 dark:bg-[#040d0f]">
      {/* Seamless Tool Hero (wraps behind the docked header) */}
      <section className="relative z-20 -mt-[84px] border-b border-slate-200/80 bg-gradient-to-b from-emerald-50/75 via-emerald-50/25 to-slate-50/70 pt-[84px] dark:border-white/[0.06] dark:from-[#081B15] dark:via-[#061316] dark:to-[#040d0f]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_48%_75%_at_12%_65%,rgb(16_185_129/0.12),transparent_70%)] dark:bg-[radial-gradient(ellipse_50%_80%_at_16%_60%,rgb(16_185_129/0.16),transparent_70%)]" />
          <div className="absolute inset-0 bg-grid-pattern-sm opacity-50 dark:opacity-25" />
        </div>

        <div className="relative mx-auto w-full max-w-[1440px] px-4 pb-6 pt-5 sm:px-6 lg:px-8">
          {/* Inline Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400"
          >
            <button
              type="button"
              onClick={goHome}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-emerald-700 dark:hover:text-emerald-400"
            >
              <HomeIcon className="h-3.5 w-3.5" />
              Home
            </button>
            <ChevronRight className="h-3.5 w-3.5 opacity-60" />
            {category && (
              <>
                <button
                  type="button"
                  onClick={() => openCategory(category.id)}
                  className="transition-colors hover:text-emerald-700 dark:hover:text-emerald-400"
                >
                  {category.name}
                </button>
                <ChevronRight className="h-3.5 w-3.5 opacity-60" />
              </>
            )}
            <span className="truncate font-semibold text-slate-900 dark:text-emerald-300">
              {tool.name}
            </span>
          </nav>

          {/* Header row: icon + title + actions */}
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.25 }}
                className={cn(
                  "flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-[0_10px_28px_-8px_rgba(16,185,129,0.5)] ring-4 ring-white/80 sm:h-14 sm:w-14 dark:ring-white/[0.06]",
                  category?.color ?? "from-emerald-500 to-teal-600"
                )}
              >
                <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
              </motion.div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                    {tool.name}
                  </h1>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[10.5px] font-semibold text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-500/10 dark:text-emerald-300">
                    <Zap className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                    Client-Side
                  </span>
                </div>
                <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-300/80">
                  {tool.description}. No file upload required — fast local processing in your browser.
                </p>
              </div>
            </div>

            {/* Right Action Buttons */}
            <div className="flex shrink-0 flex-wrap items-center gap-2">
              {category && (
                <button
                  type="button"
                  onClick={() => openCategory(category.id)}
                  className="hidden h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-medium text-slate-600 transition-colors hover:border-emerald-300 hover:text-emerald-700 xl:inline-flex dark:border-white/[0.09] dark:bg-white/[0.03] dark:text-slate-300 dark:hover:border-white/[0.2] dark:hover:text-white"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  {category.name}
                </button>
              )}
              <button
                type="button"
                onClick={() => toggleFavorite(tool.id)}
                className={cn(
                  "inline-flex h-9 items-center gap-2 rounded-xl border px-3.5 text-xs font-medium transition-all",
                  isFav
                    ? "border-rose-300 bg-rose-50 text-rose-700 shadow-xs hover:bg-rose-100 dark:border-rose-500/40 dark:bg-rose-950/45 dark:text-rose-300"
                    : "border-slate-200 bg-white text-slate-700 shadow-xs hover:border-emerald-300 hover:bg-emerald-50/50 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-white/[0.2] dark:hover:bg-white/[0.08]"
                )}
              >
                <Heart
                  className={cn(
                    "h-3.5 w-3.5 transition-transform",
                    isFav ? "fill-rose-500 text-rose-500" : "text-slate-500 dark:text-slate-400"
                  )}
                />
                <span>{isFav ? "Saved" : "Save to Favorites"}</span>
              </button>

              <SocialShare toolName={tool.name} toolDescription={tool.description} />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8">
        {tool.toolType === "pdf-merger" ? (
          /* Bento-Tiled Pipeline: 3 structured dashboard cards sit directly on canvas */
          <>
            <motion.div
              id="tool-runner-content"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              {/* eslint-disable-next-line react-hooks/static-components */}
              {ToolComponent && <ToolComponent />}
            </motion.div>

            {/* Compact Actions / Export Bar */}
            <ToolExportBar toolName={tool.name} />

            {/* 3-Column Bento Info Row: How to Use | Privacy Checklist | Related Tools */}
            <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <ToolGuideCard tool={tool} />
              </div>

              <aside className="lg:col-span-4">
                {related.length > 0 && (
                  <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_2px_12px_-4px_rgba(15,23,42,0.06)] sm:p-6 dark:border-white/[0.08] dark:bg-[#0a1616]">
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <h2 className="text-[15px] font-bold tracking-tight text-slate-900 dark:text-white">
                        Related {category?.name ?? "Tools"}
                      </h2>
                      {category && (
                        <button
                          type="button"
                          onClick={() => openCategory(category.id)}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
                        >
                          View all ({categoryToolCount})
                          <ArrowRight className="h-3 w-3" />
                        </button>
                      )}
                    </div>
                    <div className="space-y-2.5">
                      {related.map((t) => (
                        <MiniToolCard
                          key={t.id}
                          toolId={t.id}
                          name={t.name}
                          desc={t.description}
                          iconName={t.iconName}
                          accent={category?.accent ?? "emerald"}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </aside>
            </div>
          </>
        ) : tool.toolType === "basic-calculator" ? (
          /* Glassmorphic Bento Workspace: untouched compact calculator left + multi-panel Bento right */
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            {/* Left: Floating Compact Calculator Chassis (no giant empty outer box) */}
            <motion.div
              id="tool-runner-content"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:col-span-5 xl:col-span-4"
            >
              {/* eslint-disable-next-line react-hooks/static-components */}
              {ToolComponent && <ToolComponent />}
            </motion.div>

            {/* Right: Balanced Multi-Panel Bento Stack */}
            <div className="flex flex-col gap-5 lg:col-span-7 lg:pt-6 xl:col-span-8">
              <ToolGuideCard tool={tool} />

              {related.length > 0 && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_2px_12px_-4px_rgba(15,23,42,0.06)] sm:p-6 dark:border-white/[0.08] dark:bg-[#0a1616]">
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <h2 className="text-[15px] font-bold tracking-tight text-slate-900 dark:text-white">
                      Related {category?.name ?? "Tools"}
                    </h2>
                    {category && (
                      <button
                        type="button"
                        onClick={() => openCategory(category.id)}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
                      >
                        View all ({categoryToolCount})
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {related.map((t) => (
                      <MiniToolCard
                        key={t.id}
                        toolId={t.id}
                        name={t.name}
                        desc={t.description}
                        iconName={t.iconName}
                        accent={category?.accent ?? "emerald"}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : tool.toolType === "scientific-calculator" ? (
          <>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              {ToolComponent && (
                /* eslint-disable-next-line react-hooks/static-components */
                <ToolComponent
                  afterCalc={<ToolExportBar toolName={tool.name} />}
                  sidebarBottom={
                    related.length > 0 ? (
                      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_2px_12px_-4px_rgba(15,23,42,0.06)] dark:border-white/[0.08] dark:bg-[#0a1616]">
                        <div className="mb-4 flex items-center justify-between gap-2">
                          <h2 className="text-[15px] font-bold tracking-tight text-slate-900 dark:text-white">
                            Related {category?.name ?? "Tools"}
                          </h2>
                          {category && (
                            <button
                              type="button"
                              onClick={() => openCategory(category.id)}
                              className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
                            >
                              View all ({categoryToolCount})
                              <ArrowRight className="h-3 w-3" />
                            </button>
                          )}
                        </div>
                        <div className="space-y-2.5">
                          {related.map((t) => (
                            <MiniToolCard
                              key={t.id}
                              toolId={t.id}
                              name={t.name}
                              desc={t.description}
                              iconName={t.iconName}
                              accent={category?.accent ?? "emerald"}
                            />
                          ))}
                        </div>
                      </div>
                    ) : null
                  }
                />
              )}
            </motion.div>

            {/* Full-Width 2-Column Guide: How to Use | Quick Tips */}
            <div className="mt-6">
              <ToolGuideCard tool={tool} />
            </div>
          </>
        ) : (
          <>
            {/* Full-Width Interactive Tool Stage */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_2px_14px_-4px_rgba(15,23,42,0.06)] sm:p-6 dark:border-white/[0.08] dark:bg-[#071113] dark:shadow-[0_12px_36px_-16px_rgba(0,0,0,0.65)]"
            >
              <div id="tool-runner-content">
                {/* A lookup of components built once at module load, not a new one per render. */}
                {/* eslint-disable-next-line react-hooks/static-components */}
                {ToolComponent && <ToolComponent />}
              </div>
            </motion.div>

            {/* Full-Width Actions / Export Bar */}
            <ToolExportBar toolName={tool.name} />

            {/* 3-Column Bento Info Row: How to Use | Quick Tips | Related Tools */}
            <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <ToolGuideCard tool={tool} />
              </div>

              <aside className="lg:col-span-4">
                {related.length > 0 && (
                  <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_2px_12px_-4px_rgba(15,23,42,0.06)] sm:p-6 dark:border-white/[0.08] dark:bg-[#0a1616]">
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <h2 className="text-[15px] font-bold tracking-tight text-slate-900 dark:text-white">
                        Related {category?.name ?? "Tools"}
                      </h2>
                      {category && (
                        <button
                          type="button"
                          onClick={() => openCategory(category.id)}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
                        >
                          View all ({categoryToolCount})
                          <ArrowRight className="h-3 w-3" />
                        </button>
                      )}
                    </div>
                    <div className="space-y-2.5">
                      {related.map((t) => (
                        <MiniToolCard
                          key={t.id}
                          toolId={t.id}
                          name={t.name}
                          desc={t.description}
                          iconName={t.iconName}
                          accent={category?.accent ?? "emerald"}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </aside>
            </div>
          </>
        )}

        {/* Full-Width Recently Viewed Strip */}
        <RecentlyViewed currentToolId={tool.id} />

        {/* Reviews & Ratings */}
        <Reviews toolId={tool.id} toolName={tool.name} />
      </div>
    </div>
  );
}

function MiniToolCard({
  toolId,
  name,
  desc,
  iconName,
  accent,
}: {
  toolId: string;
  name: string;
  desc: string;
  iconName: string;
  accent: string;
}) {
  const { openTool } = useStore();
  const Icon = iconMap[iconName] || Wrench;
  const tileStyle = accentTileMap[accent] ?? accentTileMap.emerald;

  return (
    <motion.button
      type="button"
      whileHover={{ x: 2 }}
      whileTap={{ scale: 0.985 }}
      transition={{ duration: 0.15 }}
      onClick={() => openTool(toolId)}
      className="group flex w-full items-center gap-3 rounded-xl border border-slate-200/85 bg-slate-50/70 p-2.5 text-left transition-colors hover:border-emerald-400 hover:bg-emerald-50/50 dark:border-white/[0.07] dark:bg-white/[0.03] dark:hover:border-emerald-400/45 dark:hover:bg-white/[0.06]"
    >
      <div
        className={cn(
          "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3",
          tileStyle
        )}
      >
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-xs font-semibold text-slate-900 transition-colors group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-300">
          {name}
        </p>
        <p className="mt-0.5 truncate text-[11px] text-slate-500 dark:text-slate-400">{desc}</p>
      </div>
      <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-emerald-600 dark:text-slate-500 dark:group-hover:text-emerald-400" />
    </motion.button>
  );
}
