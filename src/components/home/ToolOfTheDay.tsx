"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { Calendar, ArrowRight, Sparkles } from "lucide-react";
import { useStore } from "@/lib/store";
import { allTools, getCategoryById } from "@/lib/tools-data";
import { cn } from "@/lib/utils";

// Deterministic selection based on day of year so it's stable per day
function getDayOfYear(): number {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - start.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

export function ToolOfTheDay() {
  const { openTool } = useStore();

  const tool = useMemo(() => {
    return allTools[getDayOfYear() % allTools.length];
  }, []);

  const cat = getCategoryById(tool.categoryId);

  return (
    <section className="relative mx-auto w-full max-w-[1720px] px-4 py-12 sm:px-6 lg:px-8 xl:px-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50 via-orange-50 to-amber-50 shadow-xl dark:border-amber-900/50 dark:from-amber-950/30 dark:via-orange-950/30 dark:to-amber-950/30"
      >
        {/* Decorative elements */}
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-amber-300/30 blur-3xl" />
        <div className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-orange-300/30 blur-3xl" />
        <div className="absolute right-8 top-8 animate-float-slow">
          <Sparkles className="h-12 w-12 text-amber-400/40" />
        </div>

        <div className="relative grid grid-cols-1 gap-6 p-8 sm:p-10 lg:grid-cols-2 lg:items-center">
          {/* Left: Badge + info */}
          <div>
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="mb-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg"
            >
              <Calendar className="h-3.5 w-3.5" />
              Tool of the Day
            </motion.div>

            <h2 className="mb-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              {tool.name}
            </h2>

            <div className="mb-4 flex items-center gap-2">
              <span className={cn("rounded-md bg-gradient-to-r px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white", cat?.color)}>
                {cat?.name}
              </span>
            </div>

            <p className="mb-6 text-slate-600 dark:text-slate-300">
              {tool.description}
            </p>

            <button
              onClick={() => openTool(tool.id)}
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-600 to-orange-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-amber-500/30 transition-all hover:shadow-xl hover:shadow-amber-500/40 active:scale-95"
            >
              Try it now
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* Right: Preview card */}
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, x: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="group/totd relative mx-auto max-w-sm rounded-2xl border border-amber-200/90 bg-white/90 p-6 shadow-2xl backdrop-blur transition-all duration-300 hover:border-amber-400 hover:shadow-amber-500/15 dark:border-amber-900/50 dark:bg-slate-900/90"
            >
              <div className="mb-4 flex items-center justify-between">
                <div className={cn("flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg transition-transform duration-300 group-hover/totd:scale-110 group-hover/totd:rotate-3", cat?.color)}>
                  <span className="text-lg font-bold">{tool.name.slice(0, 2).toUpperCase()}</span>
                </div>
              </div>
              <h3 className="mb-2 text-lg font-bold text-slate-900 dark:text-white">{tool.name}</h3>
              <p className="mb-4 text-sm text-slate-600 dark:text-slate-400">{tool.description}</p>
              <div className="flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-800">
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Free to use
                </span>
                <span className="text-xs text-slate-400">No sign-up</span>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
