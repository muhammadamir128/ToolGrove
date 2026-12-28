"use client";

import { motion } from "framer-motion";
import { ArrowLeft, BarChart3, ChevronRight, Clock, Heart, LayoutGrid, Wrench } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useStore } from "@/lib/store";
import { allTools, categories, getCategoryById, getToolById } from "@/lib/tools-data";

export function StatsView() {
  const { goHome, favorites, recentTools, openTool } = useStore();

  const categoryData = categories.map((cat) => ({
    name: cat.name,
    tools: allTools.filter((t) => t.categoryId === cat.id).length,
  }));

  const stats = [
    { label: "Tools", value: allTools.length, icon: Wrench },
    { label: "Categories", value: categories.length, icon: LayoutGrid },
    { label: "Your favorites", value: favorites.length, icon: Heart },
    { label: "Recently used", value: recentTools.length, icon: Clock },
  ];

  const recent = recentTools.flatMap((id) => getToolById(id) ?? []);

  return (
    <div className="min-h-[60vh] bg-gradient-to-b from-emerald-50/30 to-white dark:from-emerald-950/10 dark:to-slate-950">
      {/* Header */}
      <div className="border-b border-slate-200 bg-white/80 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/80">
        <div className="mx-auto w-full max-w-[1720px] px-4 py-6 sm:px-6 lg:px-8 xl:px-12">
          <button
            onClick={goHome}
            className="mb-3 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-emerald-600 dark:text-slate-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </button>
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-lg">
                <BarChart3 className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                  Statistics
                </h1>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  What is in the catalogue and how you use it
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1720px] px-4 py-8 sm:px-6 lg:px-8 xl:px-12">
        <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-card dark:border-slate-800 dark:bg-slate-900"
            >
              <stat.icon className="mb-3 h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              <p className="text-2xl font-bold tabular-nums text-slate-900 dark:text-white">{stat.value}</p>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900 lg:col-span-2">
            <h2 className="mb-4 flex items-center gap-2 font-bold text-slate-900 dark:text-white">
              <BarChart3 className="h-5 w-5 text-emerald-500" />
              Tools per category
            </h2>
            <ResponsiveContainer width="100%" height={420}>
              <BarChart data={categoryData} layout="vertical" margin={{ left: 10, right: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.2} horizontal={false} />
                <XAxis type="number" allowDecimals={false} tick={{ fontSize: 11, fill: "#94a3b8" }} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: "#94a3b8" }} width={120} interval={0} />
                <Tooltip
                  cursor={{ fill: "rgba(16,185,129,0.08)" }}
                  contentStyle={{ backgroundColor: "#fff", border: "1px solid #e2e8f0", borderRadius: "8px", fontSize: "12px", color: "#0f172a" }}
                />
                <Bar dataKey="tools" fill="#10b981" radius={[0, 4, 4, 0]} name="Tools" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900">
            <h2 className="mb-4 flex items-center gap-2 font-bold text-slate-900 dark:text-white">
              <Clock className="h-5 w-5 text-emerald-500" />
              Your recent tools
            </h2>
            {recent.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">Tools you open will show up here.</p>
            ) : (
              <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                {recent.map((tool) => (
                  <li key={tool.id}>
                    <button onClick={() => openTool(tool.id)} className="group flex w-full items-center gap-3 py-2.5 text-left">
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-slate-900 group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-400">
                          {tool.name}
                        </span>
                        <span className="block truncate text-xs text-slate-500 dark:text-slate-400">
                          {getCategoryById(tool.categoryId)?.name}
                        </span>
                      </span>
                      <ChevronRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-emerald-600 dark:text-slate-500 dark:group-hover:text-emerald-400" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
