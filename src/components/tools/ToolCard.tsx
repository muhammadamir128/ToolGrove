"use client";

import { motion } from "framer-motion";
import {
  Heart,
  ArrowRight,
  Wrench,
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
  CheckCircle2,
  GitCompare,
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
import { type Tool, getCategoryById } from "@/lib/tools-data";
import { useStore } from "@/lib/store";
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
  CheckCircle2,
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

interface ToolCardProps {
  tool: Tool;
  index?: number;
  layout?: "grid" | "list";
}

export function ToolCard({ tool, index = 0, layout = "grid" }: ToolCardProps) {
  const { openTool, toggleFavorite, favorites, toggleCompare, compareList, ratings } = useStore();
  const category = getCategoryById(tool.categoryId);
  const Icon = iconMap[tool.iconName] || Wrench;
  const isFav = favorites.includes(tool.id);
  const isComparing = compareList.includes(tool.id);
  const liveRating = ratings[tool.id];
  const tileStyle =
    accentTileMap[category?.accent ?? "emerald"] ?? accentTileMap.emerald;

  if (layout === "list") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.99 }}
        viewport={{ once: true, margin: "-20px" }}
        transition={{ duration: 0.25, delay: Math.min((index % 10) * 0.025, 0.2) }}
        onClick={() => openTool(tool.id)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openTool(tool.id);
          }
        }}
        className="group flex cursor-pointer items-center gap-4 rounded-2xl border border-slate-200 bg-white px-4 py-3.5 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-all duration-200 hover:border-emerald-400 hover:shadow-[0_8px_24px_-12px_rgba(16,185,129,0.28)] dark:border-white/[0.08] dark:bg-[#0e1b22] dark:hover:border-emerald-500/45 dark:hover:bg-[#11212a]"
      >
        <div
          className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-105",
            tileStyle
          )}
        >
          <Icon className="h-5 w-5" />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="truncate font-semibold text-slate-900 transition-colors group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-400">
              {tool.name}
            </h3>
            {tool.popular && (
              <span className="shrink-0 rounded-full bg-rose-500 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
                Popular
              </span>
            )}
            <span className="hidden rounded-md border border-slate-200/80 bg-slate-50 px-2 py-0.5 text-[10px] font-medium text-slate-600 sm:inline-flex dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-400">
              {category?.name || "Tool"}
            </span>
          </div>
          <p className="mt-0.5 truncate text-xs text-slate-600 dark:text-slate-400">
            {tool.description}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleCompare(tool.id);
            }}
            className={cn(
              "hidden h-8 w-8 items-center justify-center rounded-lg border transition-colors sm:inline-flex",
              isComparing
                ? "border-violet-300 bg-violet-50 text-violet-600 dark:border-violet-500/40 dark:bg-violet-950/50 dark:text-violet-400"
                : "border-transparent text-slate-400 hover:border-slate-200 hover:bg-slate-50 hover:text-violet-600 dark:text-slate-500 dark:hover:border-white/[0.1] dark:hover:bg-white/[0.05] dark:hover:text-violet-400"
            )}
            aria-label="Add to compare"
            title="Add to compare"
          >
            <GitCompare className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(tool.id);
            }}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-transparent text-slate-400 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-500 dark:text-slate-500 dark:hover:border-rose-500/30 dark:hover:bg-rose-950/30 dark:hover:text-rose-400"
            aria-label="Add to favorites"
            title="Favorite"
          >
            <Heart className={cn("h-4 w-4", isFav && "fill-rose-500 text-rose-500")} />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              openTool(tool.id);
            }}
            className="group/btn inline-flex h-8 items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 text-xs font-semibold text-white shadow-xs transition-all hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-400"
          >
            <span>Launch</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5" />
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.3, delay: Math.min((index % 8) * 0.035, 0.24) }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.99 }}
      onClick={() => openTool(tool.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openTool(tool.id);
        }
      }}
      className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-gradient-to-br from-emerald-50/55 via-white to-white p-5 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.06)] transition-all duration-300 hover:border-emerald-400/80 hover:shadow-[0_16px_38px_-14px_rgba(16,185,129,0.25)] dark:border-white/[0.09] dark:from-[#0b2a23] dark:via-[#09191d] dark:to-[#070f13] dark:shadow-[0_8px_28px_-12px_rgba(0,0,0,0.65)] dark:hover:border-emerald-400/45 dark:hover:shadow-[0_18px_40px_-14px_rgba(16,185,129,0.28)]"
    >
      {/* Velvet ambient radial mesh glow behind the icon */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-8 -top-8 h-36 w-36 rounded-full bg-emerald-400/20 blur-3xl transition-opacity duration-300 group-hover:opacity-100 dark:bg-emerald-500/25 dark:opacity-75"
      />
      {/* Crisp top specular highlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-emerald-400/50 via-emerald-200/30 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100 dark:from-emerald-300/45 dark:via-emerald-500/20"
      />

      {/* Top row: Glowing icon tile + minimal favorite heart */}
      <div className="relative flex items-center justify-between gap-3">
        <div
          className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-[0_8px_22px_-6px_rgba(16,185,129,0.55)] ring-1 ring-white/25 transition-transform duration-200 group-hover:scale-105",
            category?.color ?? "from-emerald-500 to-teal-500"
          )}
        >
          <Icon className="h-5 w-5" />
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(tool.id);
          }}
          className={cn(
            "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all active:scale-90",
            isFav
              ? "text-emerald-600 dark:text-emerald-400"
              : "text-slate-400 hover:bg-slate-100 hover:text-emerald-600 dark:text-slate-500 dark:hover:bg-white/[0.06] dark:hover:text-emerald-400"
          )}
          aria-label={isFav ? "Remove from favorites" : "Add to favorites"}
          title={isFav ? "Saved" : "Favorite"}
        >
          <Heart className={cn("h-4 w-4 transition-transform", isFav && "fill-current scale-110")} />
        </button>
      </div>

      {/* Full-width Title + Description */}
      <div className="relative mt-4">
        <h3 className="text-[17px] font-bold leading-snug tracking-tight text-slate-900 transition-colors group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-300">
          {tool.name}
        </h3>
        <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-slate-600 dark:text-slate-400">
          {tool.description}
        </p>
      </div>

      {/* Muted Pill Tags + Bottom Action Bar */}
      <div className="relative mt-auto pt-4">
        <div className="flex flex-wrap items-center gap-1.5 pb-4">
          <span className="inline-flex items-center rounded-full border border-slate-200/80 bg-slate-100/85 px-2.5 py-0.5 text-[11px] font-medium text-slate-600 dark:border-white/[0.08] dark:bg-white/[0.06] dark:text-slate-300">
            {category?.name || "Tool"}
          </span>
          {tool.popular && (
            <span className="inline-flex items-center rounded-full border border-emerald-200/80 bg-emerald-50/90 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:border-white/[0.1] dark:bg-white/[0.08] dark:text-slate-200">
              Popular
            </span>
          )}
          {liveRating && liveRating.count > 0 && (
            <span className="inline-flex items-center gap-1 rounded-full border border-amber-200/80 bg-amber-50 px-2 py-0.5 text-[10px] font-semibold tabular-nums text-amber-700 dark:border-amber-500/25 dark:bg-amber-500/10 dark:text-amber-300">
              ★ {liveRating.rating.toFixed(1)}
              <span className="opacity-75">({liveRating.count})</span>
            </span>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 pt-3.5 dark:border-white/[0.07]">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleCompare(tool.id);
            }}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg px-1.5 py-1 text-xs font-medium transition-colors",
              isComparing
                ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            )}
            aria-label="Add to compare"
            title="Add to compare"
          >
            <GitCompare className="h-3.5 w-3.5" />
            <span>{isComparing ? "Added" : "Compare"}</span>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              openTool(tool.id);
            }}
            className="group/btn inline-flex h-8.5 items-center gap-1.5 rounded-lg bg-gradient-to-r from-emerald-700 to-teal-700 px-3.5 text-xs font-semibold text-emerald-50 shadow-[0_6px_16px_-6px_rgba(14,107,80,0.48)] transition-all hover:from-emerald-600 hover:to-teal-600 active:scale-95 dark:from-emerald-500 dark:to-teal-500 dark:text-white dark:shadow-[0_6px_18px_-6px_rgba(16,185,129,0.65)] dark:hover:from-emerald-400 dark:hover:to-teal-400"
          >
            <span>Launch</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
