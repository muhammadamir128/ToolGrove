"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Wand2 } from "lucide-react";
import { useStore } from "@/lib/store";
import { getRecommendations } from "@/lib/recommendations";
import { getCategoryById } from "@/lib/tools-data";
import { ToolCard } from "@/components/tools/ToolCard";
import { cn } from "@/lib/utils";

export function RecommendationsSection() {
  const { recentTools, favorites, openTool } = useStore();

  const recommendations = getRecommendations(recentTools, favorites, 4);
  const hasHistory = recentTools.length > 0 || favorites.length > 0;

  if (recommendations.length === 0) return null;

  return (
    <section className="relative mx-auto w-full max-w-[1720px] px-4 py-12 sm:px-6 lg:px-8 xl:px-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-6"
      >
        <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-100 to-purple-100 px-3 py-1 text-xs font-semibold text-violet-700 dark:from-violet-950/50 dark:to-purple-950/50 dark:text-violet-400">
          <Wand2 className="h-3.5 w-3.5" />
          AI-POWERED
        </div>
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Recommended for You
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {hasHistory
                ? "Personalized suggestions based on your activity"
                : "Popular tools to get you started"}
            </p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {recommendations.map((rec, idx) => {
          const cat = getCategoryById(rec.tool.categoryId);
          return (
            <motion.button
              key={rec.tool.id}
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              whileHover={{ y: -6, scale: 1.015 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => openTool(rec.tool.id)}
              className="group relative overflow-hidden rounded-2xl border border-violet-200/90 bg-white p-4 text-left shadow-card transition-all duration-300 hover:border-violet-400 hover:shadow-xl hover:shadow-violet-500/10 dark:border-violet-900/50 dark:bg-slate-900 dark:hover:border-violet-600/70 dark:hover:shadow-violet-950/40"
            >
              {/* Shimmer sweep */}
              <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 dark:via-white/5 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full" />

              {/* Gradient glow */}
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br from-violet-400/20 to-purple-400/20 blur-2xl transition-opacity group-hover:opacity-80" />

              <div className="relative flex items-start gap-3">
                <div className={cn("flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-md transition-all duration-300 group-hover:scale-115 group-hover:rotate-6 group-hover:shadow-lg", cat?.color || "from-violet-500 to-purple-500")}>
                  <Sparkles className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-semibold text-slate-900 dark:text-white transition-colors group-hover:text-violet-600 dark:group-hover:text-violet-400">
                    {rec.tool.name}
                  </h3>
                  <p className="mt-0.5 line-clamp-2 text-xs text-slate-500 dark:text-slate-400">
                    {rec.tool.description}
                  </p>
                </div>
              </div>

              {/* Reason badge */}
              <div className="relative mt-3 flex items-center justify-between">
                <span className="inline-flex items-center gap-1 rounded-full bg-violet-50 px-2 py-0.5 text-[10px] font-medium text-violet-600 dark:bg-violet-950/30 dark:text-violet-400">
                  <Wand2 className="h-2.5 w-2.5" />
                  {rec.reason}
                </span>
                <span className="flex items-center gap-1 text-xs font-medium text-violet-600 opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 dark:text-violet-400">
                  Try now
                  <ArrowRight className="h-3 w-3" />
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
