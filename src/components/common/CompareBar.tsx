"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, GitCompare, ArrowRight } from "lucide-react";
import { useRoute } from "@/hooks/use-route";
import { useStore } from "@/lib/store";
import { getToolById, getCategoryById } from "@/lib/tools-data";
import { cn } from "@/lib/utils";

export function CompareBar() {
  const { compareList, toggleCompare, openCompare } = useStore();
  const { view } = useRoute();

  // Don't show on the compare page itself
  if (view === "compare" || compareList.length === 0) return null;

  const tools = compareList.map(getToolById).filter(Boolean);

  return (
    <AnimatePresence>
      {tools.length > 0 && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed bottom-6 left-1/2 z-40 -translate-x-1/2"
        >
          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl dark:border-slate-700 dark:bg-slate-900">
            {/* Selected tools */}
            <div className="flex items-center gap-2">
              {tools.map((tool) => {
                const cat = tool ? getCategoryById(tool.categoryId) : null;
                return (
                  <div key={tool?.id} className="relative">
                    <div
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br text-white shadow-md",
                        cat?.color || "from-emerald-500 to-teal-500"
                      )}
                    >
                      <span className="text-[10px] font-bold">
                        {tool?.name.slice(0, 2).toUpperCase()}
                      </span>
                    </div>
                    <button
                      onClick={() => tool && toggleCompare(tool.id)}
                      className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-white shadow-md transition-transform hover:scale-110"
                      aria-label="Remove from compare"
                    >
                      <X className="h-2.5 w-2.5" />
                    </button>
                  </div>
                );
              })}
              {Array.from({ length: 4 - tools.length }).map((_, i) => (
                <div
                  key={i}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-dashed border-slate-200 dark:border-slate-700"
                />
              ))}
            </div>

            <div className="h-8 w-px bg-slate-200 dark:bg-slate-700" />

            <button
              onClick={openCompare}
              disabled={tools.length < 2}
              className={cn(
                "flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all",
                tools.length >= 2
                  ? "bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-md hover:shadow-lg active:scale-95"
                  : "bg-slate-100 text-slate-400 dark:bg-slate-800"
              )}
            >
              <GitCompare className="h-4 w-4" />
              Compare ({tools.length})
              {tools.length >= 2 && <ArrowRight className="h-4 w-4" />}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
