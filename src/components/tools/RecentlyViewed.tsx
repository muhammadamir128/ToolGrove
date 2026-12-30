"use client";

import { motion } from "framer-motion";
import { ChevronRight, Clock } from "lucide-react";
import { useStore } from "@/lib/store";
import { getToolById, getCategoryById } from "@/lib/tools-data";
import { cn } from "@/lib/utils";

interface RecentlyViewedProps {
  currentToolId: string;
}

export function RecentlyViewed({ currentToolId }: RecentlyViewedProps) {
  const { recentTools, openTool } = useStore();

  const recent = recentTools
    .filter((id) => id !== currentToolId)
    .map(getToolById)
    .filter(Boolean)
    .slice(0, 4);

  if (recent.length === 0) return null;

  return (
    <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_2px_12px_-4px_rgba(15,23,42,0.06)] dark:border-white/[0.08] dark:bg-[#0a1616]">
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-[15px] font-bold tracking-tight text-slate-900 dark:text-white">
          <Clock className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          Recently Viewed
        </h2>
        <span className="font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400">
          {recent.length} {recent.length === 1 ? "tool" : "tools"}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {recent.map((tool, idx) => {
          if (!tool) return null;
          const cat = getCategoryById(tool.categoryId);
          return (
            <motion.button
              key={tool.id}
              type="button"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: idx * 0.04 }}
              onClick={() => openTool(tool.id)}
              className="group flex items-center gap-3 rounded-xl border border-slate-200/90 bg-slate-50/70 px-3 py-2.5 text-left transition-all hover:border-emerald-400 hover:bg-emerald-50/50 dark:border-white/[0.07] dark:bg-white/[0.03] dark:hover:border-emerald-400/45 dark:hover:bg-white/[0.06]"
            >
              <div
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br text-white shadow-sm transition-transform duration-200 group-hover:scale-105",
                  cat?.color || "from-emerald-500 to-teal-500"
                )}
              >
                <span className="text-[11px] font-bold">
                  {tool.name.slice(0, 2).toUpperCase()}
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold text-slate-900 transition-colors group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-300">
                  {tool.name}
                </p>
                {cat && (
                  <p className="truncate text-[10px] text-slate-500 dark:text-slate-400">
                    {cat.name}
                  </p>
                )}
              </div>
              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-emerald-600 dark:text-slate-500 dark:group-hover:text-emerald-400" />
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
