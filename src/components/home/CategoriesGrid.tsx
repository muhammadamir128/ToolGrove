"use client";

import { motion } from "framer-motion";
import {
  Calculator, FileText, Repeat, Type, Globe, Code2, DollarSign,
  HeartPulse, GraduationCap, Sparkles, Clock, Image as ImageIcon,
  ShieldCheck, BarChart3, Wrench, ChevronRight,
} from "lucide-react";
import { categories, getToolsByCategory } from "@/lib/tools-data";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Calculator, FileText, Repeat, Type, Globe, Code2, DollarSign,
  HeartPulse, GraduationCap, Sparkles, Clock, Image: ImageIcon,
  ShieldCheck, BarChart3, Wrench,
};

export function CategoriesGrid() {
  const { openCategory } = useStore();

  return (
    <section id="categories-section" className="relative mx-auto w-full max-w-[1720px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 xl:px-12">
      {/* Section header */}
      <div className="mb-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-400"
        >
          <Wrench className="h-3.5 w-3.5" />
          EXPLORE
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl"
        >
          Explore Tool Categories
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mx-auto mt-3 max-w-2xl text-slate-600 dark:text-slate-400"
        >
          Browse our comprehensive collection of tools organized into {categories.length} categories
        </motion.p>
      </div>

      {/* Categories grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5">
        {categories.map((cat, idx) => {
          const Icon = iconMap[cat.iconName] || Wrench;
          const toolCount = getToolsByCategory(cat.id).length;
          return (
            <motion.button
              key={cat.id}
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.38, delay: (idx % 5) * 0.05 }}
              whileHover={{ y: -6, scale: 1.015 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => openCategory(cat.id)}
              className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-5 text-left shadow-card transition-all duration-300 hover:border-emerald-400 hover:shadow-xl hover:shadow-emerald-500/10 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-500/60 dark:hover:shadow-emerald-950/40"
            >
              {/* Shimmer sweep on hover */}
              <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 dark:via-white/5 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full" />

              {/* Hover gradient overlay */}
              <div
                className={cn(
                  "absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-300 group-hover:opacity-10",
                  cat.color
                )}
              />

              <div className="relative flex items-start gap-4">
                {/* Icon */}
                <div
                  className={cn(
                    "flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-lg transition-all duration-300 group-hover:scale-115 group-hover:rotate-6 group-hover:shadow-xl",
                    cat.color
                  )}
                >
                  <Icon className="h-6 w-6 transition-transform duration-300 group-hover:scale-105" />
                </div>

                {/* Text */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-bold text-slate-900 dark:text-white transition-colors group-hover:text-emerald-700 dark:group-hover:text-emerald-400">
                      {cat.name}
                    </h3>
                    <ChevronRight className="h-4 w-4 flex-shrink-0 text-slate-400 transition-all duration-200 group-hover:translate-x-1.5 group-hover:text-emerald-600 dark:text-slate-500 dark:group-hover:text-emerald-400" />
                  </div>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400 line-clamp-2">
                    {cat.description}
                  </p>
                  <div className="mt-3 flex items-center gap-2">
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600 transition-colors group-hover:bg-emerald-50 group-hover:text-emerald-700 dark:bg-slate-800 dark:text-slate-300 dark:group-hover:bg-emerald-950/60 dark:group-hover:text-emerald-300">
                      {toolCount} tools
                    </span>
                    <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0">
                      View all →
                    </span>
                  </div>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
