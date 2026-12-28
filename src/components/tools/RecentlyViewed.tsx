"use client";

import { motion } from "framer-motion";
import {
  ChevronRight, Clock,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { getToolById, getCategoryById } from "@/lib/tools-data";
import { cn } from "@/lib/utils";

interface RecentlyViewedProps {
  currentToolId: string;
}

export function RecentlyViewed({ currentToolId }: RecentlyViewedProps) {
  const { recentTools, openTool } = useStore();

  // Filter out the current tool and get up to 6
  const recent = recentTools
    .filter((id) => id !== currentToolId)
    .map(getToolById)
    .filter(Boolean)
    .slice(0, 6);

  if (recent.length === 0) return null;

  return (
    <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          <Clock className="h-4 w-4 text-emerald-500" />
          Recently Viewed
        </h3>
        <span className="text-xs text-slate-500 dark:text-slate-400">
          {recent.length} {recent.length === 1 ? "tool" : "tools"}
        </span>
      </div>

      {/* Horizontal scrollable carousel */}
      <div className="flex gap-3 overflow-x-auto scrollbar-thin pb-2">
        {recent.map((tool, idx) => {
          if (!tool) return null;
          const cat = getCategoryById(tool.categoryId);
          return (
            <motion.button
              key={tool.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              onClick={() => openTool(tool.id)}
              className="group flex w-56 flex-shrink-0 flex-col rounded-xl border border-slate-200 bg-white p-3 text-left transition-all hover:border-emerald-300 hover:shadow-md dark:border-white/[0.08] dark:bg-[#0e1b22] dark:hover:border-emerald-500/45"
            >
              <div className="flex items-center gap-2.5">
                <div className={cn("flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br text-white shadow-sm transition-transform group-hover:scale-110", cat?.color || "from-emerald-500 to-teal-500")}>
                  <span className="text-[10px] font-bold">{tool.name.slice(0, 2).toUpperCase()}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-slate-900 dark:text-white">{tool.name}</p>
                  <p className="truncate text-[10px] text-slate-400">{cat?.name}</p>
                </div>
                <ChevronRight className="h-3.5 w-3.5 flex-shrink-0 text-slate-400 transition-all group-hover:translate-x-0.5 group-hover:text-emerald-600 dark:text-slate-500 dark:group-hover:text-emerald-400" />
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
