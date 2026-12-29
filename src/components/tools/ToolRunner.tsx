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
  Lightbulb,
  Lock,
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
  getPopularTools,
} from "@/lib/tools-data";
import { ToolCard } from "./ToolCard";
import { getLazyToolComponent } from "./implementations";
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
      .slice(0, 6);
  }, [tool]);

  // Deduplicate against related tools so the sidebar never shows duplicates.
  const popular = useMemo(() => {
    if (!tool) return [];
    const relatedIds = new Set(related.map((t) => t.id));
    return getPopularTools()
      .filter((t) => t.id !== tool.id && !relatedIds.has(t.id))
      .slice(0, 4);
  }, [tool, related]);

  if (!tool) return null;

  const category = getCategoryById(tool.categoryId);
  const categoryToolCount = getToolsByCategory(tool.categoryId).length;
  const Icon = iconMap[tool.iconName] || Wrench;
  const isFav = favorites.includes(tool.id);

  const ToolComponent = tool.toolType ? getLazyToolComponent(tool.toolType) : null;

  return (
    <div className="min-h-[70vh] bg-slate-50/70 dark:bg-[#081217]">
      {/* Seamless Tool Hero (wraps behind the floating header pill) */}
      <section className="relative z-20 -mt-[84px] border-b border-slate-200/80 bg-gradient-to-b from-emerald-50/75 via-emerald-50/25 to-slate-50/70 pt-[84px] dark:border-white/[0.07] dark:from-[#081d18] dark:via-[#071618] dark:to-[#081217]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_48%_75%_at_12%_65%,rgb(16_185_129/0.12),transparent_70%)] dark:bg-[radial-gradient(ellipse_48%_80%_at_12%_65%,rgb(16_185_129/0.18),transparent_70%)]" />
          <div className="absolute inset-0 bg-grid-pattern-sm opacity-60 dark:opacity-35" />
        </div>

        <div className="relative mx-auto w-full max-w-[1640px] px-4 pb-6 pt-5 sm:px-6 lg:px-8">
          {/* Inline Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-slate-500 sm:text-sm dark:text-slate-400"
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
            <span className="truncate font-semibold text-slate-900 dark:text-slate-200">
              {tool.name}
            </span>
          </nav>

          {/* Back link */}
          {category && (
            <button
              type="button"
              onClick={() => openCategory(category.id)}
              className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-emerald-700 dark:text-slate-400 dark:hover:text-emerald-400"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to {category.name}
            </button>
          )}

          {/* Header row: icon + title + badge + actions */}
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.25 }}
                className={cn(
                  "flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-[0_10px_28px_-8px_rgba(16,185,129,0.45)] ring-4 ring-white/80 sm:h-16 sm:w-16 dark:ring-white/[0.06]",
                  category?.color ?? "from-emerald-500 to-teal-600"
                )}
              >
                <Icon className="h-7 w-7 sm:h-8 sm:w-8" />
              </motion.div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                    {tool.name}
                  </h1>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:border-white/[0.12] dark:bg-white/[0.06] dark:text-slate-300">
                    <Zap className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                    Free &amp; Secure · Client-Side
                  </span>
                </div>
                <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-slate-300/85">
                  {tool.description}. No file upload required — fast local processing right in your browser.
                </p>
              </div>
            </div>

            {/* Right Action Buttons */}
            <div className="flex shrink-0 flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => toggleFavorite(tool.id)}
                className={cn(
                  "inline-flex h-10 items-center gap-2 rounded-xl border px-4 text-sm font-medium transition-all",
                  isFav
                    ? "border-rose-300 bg-rose-50 text-rose-700 shadow-xs hover:bg-rose-100 dark:border-rose-500/40 dark:bg-rose-950/45 dark:text-rose-300"
                    : "border-slate-200 bg-white text-slate-700 shadow-xs hover:border-emerald-300 hover:bg-emerald-50/50 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-white/[0.2] dark:hover:bg-white/[0.08]"
                )}
              >
                <Heart
                  className={cn(
                    "h-4 w-4 transition-transform",
                    isFav ? "fill-rose-500 text-rose-500" : "text-slate-500 dark:text-slate-400"
                  )}
                />
                <span>{isFav ? "Saved to Favorites" : "Save to Favorites"}</span>
              </button>

              <SocialShare toolName={tool.name} toolDescription={tool.description} />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="mx-auto w-full max-w-[1640px] px-4 py-7 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Main Tool Workspace */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_2px_12px_-4px_rgba(15,23,42,0.06)] sm:p-6 dark:border-white/[0.08] dark:bg-[#0e1b22] dark:shadow-[0_6px_28px_-12px_rgba(0,0,0,0.45)]"
            >
              <div id="tool-runner-content">
                {/* A lookup of components built once at module load, not a new one per render. */}
                {/* eslint-disable-next-line react-hooks/static-components */}
                {ToolComponent && <ToolComponent />}
              </div>

              {/* Export and Action toolbar */}
              <ToolExportBar toolName={tool.name} />
            </motion.div>

            {/* How to use */}
            <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_2px_12px_-4px_rgba(15,23,42,0.06)] sm:p-6 dark:border-white/[0.08] dark:bg-[#0e1b22]">
              {tool.toolType === "url-encoder" ? (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                    <h2 className="text-base font-bold text-slate-900 dark:text-white">
                      How to use {tool.name}
                    </h2>
                    <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300/85">
                      <li>Paste your plain or percent-encoded URL text in the input box.</li>
                      <li>Click <strong className="font-semibold text-slate-900 dark:text-white">Encode URL</strong> or <strong className="font-semibold text-slate-900 dark:text-white">Decode URL</strong> to convert instantly.</li>
                      <li>Use the quick actions above or export bar below to copy, download, or print results.</li>
                    </ol>
                    <p className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200/70 bg-amber-50/60 px-3 py-2 text-xs text-amber-800 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-300">
                      <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <span>
                        <strong>100% Client-Side:</strong> Processing happens locally in your browser — your data never leaves your device.
                      </span>
                    </p>
                  </div>
                  <div className="md:border-l md:border-slate-100 md:pl-6 dark:md:border-white/[0.07]">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      Common URL Encoded Characters
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm">
                      {[
                        { code: "%20", char: " ", label: "[Space]" },
                        { code: "%2F", char: "/", label: "[Slash]" },
                        { code: "%3F", char: "?", label: "[Question]" },
                        { code: "%26", char: "&", label: "[Ampersand]" },
                        { code: "%3D", char: "=", label: "[Equals]" },
                        { code: "%3A", char: ":", label: "[Colon]" },
                      ].map((row) => (
                        <li
                          key={row.code}
                          className="grid grid-cols-[64px_24px_28px_1fr] items-center gap-2 text-xs sm:text-sm"
                        >
                          <code className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                            {row.code}
                          </code>
                          <span className="text-slate-400">→</span>
                          <span className="font-mono font-semibold text-slate-900 dark:text-white">
                            {row.char.trim() || "\u00A0"}
                          </span>
                          <span className="text-slate-500 dark:text-slate-400">{row.label}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <div className="flex items-start gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400">
                    <Lightbulb className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-base font-bold text-slate-900 dark:text-white">
                      How to use {tool.name}
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300/85">
                      Enter your data or upload files above and the tool processes everything
                      instantly in your browser. All calculations run locally — your data never
                      leaves your device. Use the export toolbar to copy, download, or print results.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Reviews & Ratings */}
            <Reviews toolId={tool.id} toolName={tool.name} />

            {/* Recently Viewed carousel */}
            <RecentlyViewed currentToolId={tool.id} />
          </div>

          {/* Right Sidebar */}
          <aside className="space-y-6 lg:col-span-4">
            {/* Related tools in category */}
            {related.length > 0 && (
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <h2 className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    <ArrowRight className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                    Related {category?.name ?? "Tools"}
                  </h2>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {categoryToolCount} tools available
                  </span>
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

            {/* Popular tools (deduplicated against related) */}
            {popular.length > 0 && (
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <h2 className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                    Popular Elsewhere
                  </h2>
                </div>
                <div className="space-y-2.5">
                  {popular.map((t) => {
                    const cat = getCategoryById(t.categoryId);
                    return (
                      <MiniToolCard
                        key={t.id}
                        toolId={t.id}
                        name={t.name}
                        desc={t.description}
                        iconName={t.iconName}
                        accent={cat?.accent ?? "emerald"}
                      />
                    );
                  })}
                </div>
              </div>
            )}
          </aside>
        </div>

        {/* Bottom Related Grid */}
        {related.length > 0 && (
          <div className="mt-12 border-t border-slate-200/80 pt-10 dark:border-white/[0.07]">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                More in {category?.name}
              </h2>
              {category && (
                <button
                  type="button"
                  onClick={() => openCategory(category.id)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
                >
                  View all {categoryToolCount}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {related.slice(0, 4).map((t, idx) => (
                <ToolCard key={t.id} tool={t} index={idx} />
              ))}
            </div>
          </div>
        )}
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
    <button
      type="button"
      onClick={() => openTool(toolId)}
      className="group flex w-full items-center gap-3.5 rounded-2xl border border-slate-200 bg-white p-3.5 text-left shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-all hover:border-emerald-400 hover:shadow-[0_8px_22px_-12px_rgba(16,185,129,0.28)] dark:border-white/[0.08] dark:bg-[#0e1b22] dark:hover:border-emerald-500/45 dark:hover:bg-[#11212a]"
    >
      <div
        className={cn(
          "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-105",
          tileStyle
        )}
      >
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-slate-900 transition-colors group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-400">
          {name}
        </p>
        <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">{desc}</p>
      </div>
      <ChevronRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-emerald-600 dark:text-slate-500 dark:group-hover:text-emerald-400" />
    </button>
  );
}
