"use client";

import { motion } from "framer-motion";
import {
  Star, Eye, Clock, Heart, Calendar, ArrowRight, Wrench,
  Calculator, FileText, Repeat, Type, Globe, Code2, DollarSign,
  HeartPulse, GraduationCap, Sparkles, Clock as ClockIcon,
  Image as ImageIcon, ShieldCheck, BarChart3, CheckCircle2,
  GitCompare,
} from "lucide-react";
import { type Tool, getCategoryById } from "@/lib/tools-data";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Calculator, FileText, Repeat, Type, Globe, Code2, DollarSign,
  HeartPulse, GraduationCap, Sparkles, Clock: ClockIcon, Image: ImageIcon,
  ShieldCheck, BarChart3, Wrench, CheckCircle2,
};

interface ToolCardProps {
  tool: Tool;
  index?: number;
}

export function ToolCard({ tool, index = 0 }: ToolCardProps) {
  const { openTool, toggleFavorite, favorites, toggleCompare, compareList } = useStore();
  const category = getCategoryById(tool.categoryId);
  const Icon = iconMap[tool.iconName] || Wrench;
  const isFav = favorites.includes(tool.id);
  const isComparing = compareList.includes(tool.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35, delay: Math.min((index % 8) * 0.04, 0.28) }}
      whileHover={{ y: -6, scale: 1.012 }}
      whileTap={{ scale: 0.985 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-card transition-all duration-300 hover:border-emerald-400 hover:shadow-xl hover:shadow-emerald-500/10 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-500/70 dark:hover:shadow-emerald-950/40"
    >
      {/* Subtle shine sweep on hover */}
      <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 dark:via-white/5 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full" />

      {/* Top section */}
      <div className="flex items-start gap-3 p-4">
        <div
          className={cn(
            "flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-md transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3 group-hover:shadow-lg",
            category?.color || "from-emerald-500 to-teal-500"
          )}
        >
          <Icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-105" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <h3 className="truncate font-semibold text-slate-900 dark:text-white transition-colors group-hover:text-emerald-700 dark:group-hover:text-emerald-400">
              {tool.name}
            </h3>
            {tool.isNew && (
              <span className="flex-shrink-0 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white shadow-xs animate-pulse">
                New
              </span>
            )}
            {tool.popular && (
              <span className="flex-shrink-0 rounded-full bg-gradient-to-r from-rose-400 to-pink-500 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white shadow-xs">
                Hot
              </span>
            )}
          </div>
          <p className="mt-0.5 line-clamp-2 text-xs text-slate-500 dark:text-slate-400">
            {tool.description}
          </p>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(tool.id);
          }}
          className="flex-shrink-0 rounded-lg p-1.5 text-slate-300 transition-all duration-200 hover:scale-110 active:scale-90 hover:bg-rose-50 hover:text-rose-500 dark:hover:bg-rose-950/30"
          aria-label="Add to favorites"
        >
          <Heart className={cn("h-4 w-4 transition-all duration-200", isFav && "fill-rose-500 text-rose-500 scale-110")} />
        </button>
      </div>

      {/* Category tag */}
      <div className="px-4">
        <span
          className={cn(
            "inline-block rounded-md bg-gradient-to-r px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white",
            category?.color || "from-emerald-500 to-teal-500"
          )}
        >
          {category?.name || "Tool"}
        </span>
      </div>

      {/* Rating */}
      <div className="flex items-center gap-2 px-4 pt-2">
        <div className="flex items-center">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              className={cn(
                "h-3.5 w-3.5",
                star <= Math.round(tool.rating)
                  ? "fill-amber-400 text-amber-400"
                  : "fill-slate-200 text-slate-200 dark:fill-slate-700 dark:text-slate-700"
              )}
            />
          ))}
        </div>
        <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
          {tool.rating.toFixed(1)}
        </span>
      </div>

      {/* Stats */}
      <div className="mt-3 flex items-center gap-4 border-t border-slate-100 px-4 py-2.5 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
        <span className="flex items-center gap-1">
          <Eye className="h-3.5 w-3.5" />
          {formatNum(tool.views)}
        </span>
        <span className="flex items-center gap-1">
          <Clock className="h-3.5 w-3.5" />
          {formatNum(tool.usage)}
        </span>
        <span className="flex items-center gap-1">
          <Heart className="h-3.5 w-3.5" />
          {formatNum(tool.likes)}
        </span>
      </div>

      {/* Footer */}
      <div className="mt-auto flex items-center justify-between border-t border-slate-100 px-4 py-3 dark:border-slate-800">
        <div className="flex items-center gap-1.5">
          <span className="flex items-center gap-1 text-[11px] text-slate-400">
            <Calendar className="h-3 w-3" />
            {tool.lastUpdated}
          </span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleCompare(tool.id);
            }}
            className={cn(
              "rounded-md p-1 transition-colors",
              isComparing
                ? "bg-violet-100 text-violet-600 dark:bg-violet-950/50 dark:text-violet-400"
                : "text-slate-300 hover:bg-violet-50 hover:text-violet-500 dark:hover:bg-violet-950/30"
            )}
            aria-label="Add to compare"
            title="Add to compare"
          >
            <GitCompare className="h-3.5 w-3.5" />
          </button>
        </div>
        <button
          onClick={() => openTool(tool.id)}
          className={cn(
            "group/btn flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-200 active:scale-95",
            tool.implemented
              ? "bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-md shadow-emerald-500/25 hover:shadow-lg hover:shadow-emerald-500/40 group-hover:scale-105"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
          )}
        >
          {tool.implemented ? "Launch" : "Preview"}
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-1" />
        </button>
      </div>
    </motion.div>
  );
}

function formatNum(n: number): string {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
  if (n >= 1000) return (n / 1000).toFixed(1) + "K";
  return n.toString();
}
