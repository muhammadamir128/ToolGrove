"use client";

import { motion } from "framer-motion";
import { Flame } from "lucide-react";
import { getPopularTools } from "@/lib/tools-data";
import { ToolCard } from "@/components/tools/ToolCard";

export function PopularTools() {
  const popular = getPopularTools();

  return (
    <section id="popular-section" className="relative mx-auto w-full max-w-[1720px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 xl:px-12">
      {/* Popular tools */}
      <div>
        <div className="mb-6 flex items-end justify-between">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="mb-2 inline-flex items-center gap-2 rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-600 dark:bg-orange-950/50 dark:text-orange-400"
            >
              <Flame className="h-3.5 w-3.5" />
              POPULAR
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.06 }}
              className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
            >
              Popular Tools
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.12 }}
              className="mt-1 text-sm text-slate-600 dark:text-slate-400"
            >
              Everyday favourites, ready in one click
            </motion.p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {popular.slice(0, 12).map((tool, idx) => (
            <ToolCard key={tool.id} tool={tool} index={idx} />
          ))}
        </div>
      </div>

    </section>
  );
}
