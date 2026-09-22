"use client";

import { motion } from "framer-motion";
import { TrendingUp, Flame, ArrowRight, Eye, BarChart3 } from "lucide-react";
import { useStore } from "@/lib/store";
import { allTools, getCategoryById, type Tool } from "@/lib/tools-data";
import { cn } from "@/lib/utils";

export function TrendingToolsSection() {
  const { openTool } = useStore();

  // Get top 6 tools by views (trending = most viewed + high rating)
  const trending = [...allTools]
    .sort((a, b) => b.views - a.views)
    .slice(0, 6);

  if (trending.length === 0) return null;

  return (
    <section className="relative mx-auto w-full max-w-[1720px] px-4 py-12 sm:px-6 lg:px-8 xl:px-12">
      {/* Section header */}
      <div className="mb-6 flex items-end justify-between">
        <div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mb-2 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-red-500 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-md"
          >
            <Flame className="h-3.5 w-3.5 animate-pulse" />
            Trending Now
          </motion.div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            Most Used Tools
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            The hottest tools our community is using right now
          </p>
        </div>
      </div>

      {/* Trending grid - compact list style */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6">
        {trending.map((tool, idx) => (
          <TrendingCard key={tool.id} tool={tool} rank={idx + 1} index={idx} onClick={() => openTool(tool.id)} />
        ))}
      </div>
    </section>
  );
}

function TrendingCard({
  tool,
  rank,
  index,
  onClick,
}: {
  tool: Tool;
  rank: number;
  index: number;
  onClick: () => void;
}) {
  const cat = getCategoryById(tool.categoryId);

  const rankStyles = {
    1: "bg-gradient-to-br from-amber-400 to-orange-500 text-white",
    2: "bg-gradient-to-br from-slate-300 to-slate-400 text-white dark:from-slate-500 dark:to-slate-600",
    3: "bg-gradient-to-br from-orange-300 to-amber-600 text-white",
  };

  return (
    <motion.button
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      whileHover={{ y: -5, scale: 1.015 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="group relative flex items-center gap-3 overflow-hidden rounded-xl border border-slate-200/90 bg-white p-4 text-left shadow-card transition-all duration-300 hover:border-orange-400 hover:shadow-xl hover:shadow-orange-500/10 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-orange-500/60 dark:hover:shadow-orange-950/40"
    >
      {/* Subtle shine sweep on hover */}
      <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 dark:via-white/5 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full" />

      {/* Rank badge */}
      <div className={cn(
        "flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl font-bold shadow-md transition-all duration-300 group-hover:scale-105 group-hover:rotate-2 group-hover:shadow-lg",
        rankStyles[rank as keyof typeof rankStyles] || "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
      )}>
        {rank <= 3 ? `#${rank}` : rank}
      </div>

      {/* Tool info */}
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <h3 className="truncate text-sm font-bold text-slate-900 dark:text-white transition-colors group-hover:text-orange-600 dark:group-hover:text-orange-400">{tool.name}</h3>
          {tool.implemented && (
            <span className="flex-shrink-0 rounded-full bg-emerald-100 px-1.5 py-0.5 text-[9px] font-bold uppercase text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400">
              Live
            </span>
          )}
        </div>
        <div className="mt-0.5 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span className={cn("rounded px-1.5 py-0.5 text-[9px] font-bold uppercase text-white bg-gradient-to-r", cat?.color)}>
            {cat?.name}
          </span>
          <span className="flex items-center gap-0.5">
            <Eye className="h-3 w-3" />
            {formatNum(tool.views)}
          </span>
          <span className="flex items-center gap-0.5">
            <BarChart3 className="h-3 w-3" />
            {formatNum(tool.usage)}
          </span>
        </div>
      </div>

      {/* Arrow */}
      <ArrowRight className="h-4 w-4 flex-shrink-0 text-slate-300 transition-all duration-200 group-hover:translate-x-1.5 group-hover:text-orange-500" />

      {/* Flame icon for top 3 */}
      {rank <= 3 && (
        <div className="absolute right-2 top-2 opacity-20 transition-all duration-300 group-hover:opacity-40 group-hover:scale-110">
          <Flame className="h-6 w-6 text-orange-500" />
        </div>
      )}
    </motion.button>
  );
}

function formatNum(n: number): string {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
  if (n >= 1000) return (n / 1000).toFixed(1) + "K";
  return n.toString();
}
