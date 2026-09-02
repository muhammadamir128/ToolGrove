"use client";

import { motion } from "framer-motion";
import { Flame, ArrowRight, Star, Sparkles } from "lucide-react";
import { getPopularTools, getNewTools, allTools } from "@/lib/tools-data";
import { ToolCard } from "@/components/tools/ToolCard";
import { useStore } from "@/lib/store";

export function PopularTools() {
  const popular = getPopularTools();
  const newTools = getNewTools();
  const { openTool } = useStore();

  // Get some implemented tools for "Ready to use" section
  const readyToUse = allTools.filter((t) => t.implemented).slice(0, 8);

  return (
    <section className="relative mx-auto w-full max-w-[1720px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 xl:px-12">
      {/* Popular tools */}
      <div className="mb-12">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="mb-2 inline-flex items-center gap-2 rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-600 dark:bg-orange-950/50 dark:text-orange-400"
            >
              <Flame className="h-3.5 w-3.5" />
              TRENDING
            </motion.div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Popular Tools
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Most used tools by our community
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {popular.slice(0, 8).map((tool, idx) => (
            <ToolCard key={tool.id} tool={tool} index={idx} />
          ))}
        </div>
      </div>

      {/* New tools */}
      {newTools.length > 0 && (
        <div className="mb-12">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="mb-2 inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-950/50 dark:text-amber-400"
              >
                <Sparkles className="h-3.5 w-3.5" />
                JUST ADDED
              </motion.div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                New Tools
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Freshly added to our collection
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {newTools.slice(0, 8).map((tool, idx) => (
              <ToolCard key={tool.id} tool={tool} index={idx} />
            ))}
          </div>
        </div>
      )}

      {/* Ready to use - implemented tools */}
      <div>
        <div className="mb-6 flex items-end justify-between">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="mb-2 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400"
            >
              <Star className="h-3.5 w-3.5 fill-emerald-600 text-emerald-600 dark:fill-emerald-400 dark:text-emerald-400" />
              FULLY FUNCTIONAL
            </motion.div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Ready to Use Now
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              These tools are fully implemented and ready for instant use
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {readyToUse.map((tool, idx) => (
            <ToolCard key={tool.id} tool={tool} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
