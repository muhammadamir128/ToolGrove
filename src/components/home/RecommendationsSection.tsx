"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Braces,
  Calculator,
  Clock,
  Code2,
  DollarSign,
  FileText,
  Globe,
  GraduationCap,
  HeartPulse,
  Image as ImageIcon,
  KeyRound,
  Link2,
  Repeat,
  ShieldCheck,
  Sparkles,
  Type,
  Wand2,
  Wrench,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { getRecommendations } from "@/lib/recommendations";
import { getCategoryById } from "@/lib/tools-data";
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
  Braces,
  Link2,
  KeyRound,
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
  green:
    "bg-green-50 text-green-600 border-green-200/80 dark:bg-green-500/12 dark:text-green-400 dark:border-green-400/20",
  fuchsia:
    "bg-fuchsia-50 text-fuchsia-600 border-fuchsia-200/80 dark:bg-fuchsia-500/12 dark:text-fuchsia-400 dark:border-fuchsia-400/20",
  slate:
    "bg-slate-100 text-slate-700 border-slate-200/80 dark:bg-slate-500/15 dark:text-slate-300 dark:border-slate-400/20",
};

export function RecommendationsSection() {
  const { recentTools, favorites, openTool } = useStore();

  const recommendations = getRecommendations(recentTools, favorites, 4);
  const hasHistory = recentTools.length > 0 || favorites.length > 0;

  if (recommendations.length === 0) return null;

  return (
    <section className="relative overflow-hidden py-14 sm:py-18">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl dark:bg-emerald-500/10"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-violet-400/10 blur-3xl dark:bg-violet-500/10"
      />

      <div className="relative mx-auto w-full max-w-[1720px] px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Centered header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-300">
            <Wand2 className="h-3.5 w-3.5" />
            For You
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Recommended for You
          </h2>
          <p className="mx-auto mt-2.5 max-w-xl text-sm text-slate-600 dark:text-slate-400 sm:text-base">
            {hasHistory
              ? "Hand-picked utilities tailored to your workflow"
              : "Popular utilities to get you started"}
          </p>
        </motion.div>

        {/* Clean 2x2 horizontal cards */}
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 md:grid-cols-2">
          {recommendations.map((rec, idx) => {
            const cat = getCategoryById(rec.tool.categoryId);
            const Icon = iconMap[rec.tool.iconName] || (cat ? iconMap[cat.iconName] : Wrench) || Wrench;
            const tileStyle = accentTileMap[cat?.accent ?? "emerald"] ?? accentTileMap.emerald;

            return (
              <motion.button
                key={rec.tool.id}
                type="button"
                initial={{ opacity: 0, y: 18, scale: 0.985 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.32, delay: idx * 0.05 }}
                whileHover={{ y: -3 }}
                onClick={() => openTool(rec.tool.id)}
                className="group flex w-full items-center gap-4 rounded-2xl border border-slate-200/90 bg-white/95 p-5 text-left shadow-[0_2px_10px_-4px_rgba(15,23,42,0.06)] transition-all duration-200 hover:border-emerald-400/80 hover:shadow-[0_12px_28px_-12px_rgba(16,185,129,0.2)] dark:border-white/[0.08] dark:bg-[#0d1822]/90 dark:shadow-[0_4px_18px_-8px_rgba(0,0,0,0.45)] dark:hover:border-emerald-500/45 dark:hover:bg-[#101f2b]"
              >
                <div
                  className={cn(
                    "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-105",
                    tileStyle
                  )}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-[15px] font-bold leading-snug text-slate-900 transition-colors group-hover:text-emerald-700 sm:text-base dark:text-white dark:group-hover:text-emerald-400">
                    {rec.tool.name}
                  </h3>
                  <p className="mt-0.5 line-clamp-1 text-xs text-slate-500 sm:text-[13px] dark:text-slate-400">
                    {rec.tool.description}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-medium text-slate-400 dark:text-slate-500">
                    {cat && (
                      <span className="text-slate-600 dark:text-slate-300">{cat.name}</span>
                    )}
                    <span aria-hidden>·</span>
                    <span className="inline-flex items-center gap-1 text-emerald-700/90 dark:text-emerald-400/90">
                      <Sparkles className="h-2.5 w-2.5" />
                      {rec.reason}
                    </span>
                  </div>
                </div>

                <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-all duration-200 group-hover:translate-x-1 group-hover:text-emerald-600 dark:text-slate-500 dark:group-hover:text-emerald-400" />
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
