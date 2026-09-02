"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft, X, GitCompare, Star, Eye, Clock, Heart, Calendar,
  CheckCircle2, XCircle, Search, Plus, Trophy, Download, FileJson,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { getToolById, getCategoryById, allTools, type Tool } from "@/lib/tools-data";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { useState } from "react";

export function CompareView() {
  const { goHome, compareList, toggleCompare, clearCompare, openTool } = useStore();
  const [showPicker, setShowPicker] = useState(false);

  const tools = compareList.map(getToolById).filter(Boolean) as Tool[];

  // Export functions
  function downloadFile(content: string, filename: string, mimeType: string) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(`Exported ${filename}`);
  }

  function exportCompareJSON() {
    const data = {
      exportedAt: new Date().toISOString(),
      tools: tools.map((t) => {
        const cat = getCategoryById(t.categoryId);
        return {
          name: t.name,
          category: cat?.name,
          status: t.implemented ? "Live" : "Coming Soon",
          rating: t.rating,
          views: t.views,
          usage: t.usage,
          likes: t.likes,
          lastUpdated: t.lastUpdated,
        };
      }),
    };
    downloadFile(
      JSON.stringify(data, null, 2),
      `toolsgrove-compare-${new Date().toISOString().split("T")[0]}.json`,
      "application/json"
    );
  }

  function exportCompareCSV() {
    const rows = [
      ["Tool Name", "Category", "Status", "Rating", "Views", "Usage", "Likes", "Last Updated"],
      ...tools.map((t) => {
        const cat = getCategoryById(t.categoryId);
        return [
          t.name,
          cat?.name || "",
          t.implemented ? "Live" : "Coming Soon",
          t.rating.toString(),
          t.views.toString(),
          t.usage.toString(),
          t.likes.toString(),
          t.lastUpdated,
        ];
      }),
    ];
    const csv = rows.map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(",")).join("\n");
    downloadFile(csv, `toolsgrove-compare-${new Date().toISOString().split("T")[0]}.csv`, "text/csv");
  }

  // Find the "best" tool for each metric
  const maxViews = Math.max(...tools.map((t) => t.views), 0);
  const maxUsage = Math.max(...tools.map((t) => t.usage), 0);
  const maxLikes = Math.max(...tools.map((t) => t.likes), 0);
  const maxRating = Math.max(...tools.map((t) => t.rating), 0);

  const metrics: { label: string; key: keyof Tool; format: (t: Tool) => string; getValue: (t: Tool) => number; icon: React.ComponentType<{ className?: string }> }[] = [
    { label: "Rating", key: "rating", format: (t) => t.rating.toFixed(1), getValue: (t) => t.rating, icon: Star },
    { label: "Views", key: "views", format: (t) => formatNum(t.views), getValue: (t) => t.views, icon: Eye },
    { label: "Usage", key: "usage", format: (t) => formatNum(t.usage), getValue: (t) => t.usage, icon: Clock },
    { label: "Likes", key: "likes", format: (t) => formatNum(t.likes), getValue: (t) => t.likes, icon: Heart },
  ];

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
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-purple-500 text-white shadow-lg">
                <GitCompare className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                  Compare Tools
                </h1>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Side-by-side comparison ({tools.length}/4 tools)
                </p>
              </div>
            </div>
            {tools.length > 0 && (
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={exportCompareJSON} className="gap-1.5">
                  <FileJson className="h-4 w-4" />
                  <span className="hidden sm:inline">Export</span> JSON
                </Button>
                <Button variant="outline" size="sm" onClick={exportCompareCSV} className="gap-1.5">
                  <Download className="h-4 w-4" />
                  <span className="hidden sm:inline">Export</span> CSV
                </Button>
                <Button variant="outline" size="sm" onClick={clearCompare} className="gap-1.5">
                  <X className="h-4 w-4" />
                  <span className="hidden sm:inline">Clear</span>
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1720px] px-4 py-8 sm:px-6 lg:px-8 xl:px-12">
        {tools.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-violet-100 dark:bg-violet-950/30">
              <GitCompare className="h-10 w-10 text-violet-400" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
              No tools to compare yet
            </h3>
            <p className="mt-1 max-w-md text-sm text-slate-500 dark:text-slate-400">
              Add tools to compare by clicking the compare button on tool cards. You can compare up to 4 tools at once.
            </p>
            <Button
              onClick={() => setShowPicker(true)}
              className="mt-4 bg-violet-600 hover:bg-violet-700 gap-1.5"
            >
              <Plus className="h-4 w-4" />
              Add Tools to Compare
            </Button>
          </div>
        ) : (
          <>
            {/* Comparison table */}
            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-card dark:border-slate-800 dark:bg-slate-900">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800">
                    <th className="p-4 text-left text-xs font-bold uppercase tracking-wider text-slate-400">
                      Metric
                    </th>
                    {tools.map((tool) => {
                      const cat = getCategoryById(tool.categoryId);
                      return (
                        <th key={tool.id} className="p-4 text-left min-w-[200px]">
                          <div className="flex items-start justify-between gap-2">
                            <button onClick={() => openTool(tool.id)} className="flex items-center gap-2 text-left group">
                              <div className={cn("flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br text-white shadow-md transition-transform group-hover:scale-110", cat?.color || "from-emerald-500 to-teal-500")}>
                                <span className="text-xs font-bold">{tool.name.slice(0, 2).toUpperCase()}</span>
                              </div>
                              <div>
                                <p className="text-sm font-bold text-slate-900 group-hover:text-emerald-600 dark:text-white dark:group-hover:text-emerald-400">{tool.name}</p>
                                <p className="text-[10px] text-slate-400">{cat?.name}</p>
                              </div>
                            </button>
                            <button
                              onClick={() => toggleCompare(tool.id)}
                              className="rounded-lg p-1 text-slate-300 transition-colors hover:bg-rose-50 hover:text-rose-500 dark:hover:bg-rose-950/30"
                              aria-label="Remove from compare"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                        </th>
                      );
                    })}
                    {tools.length < 4 && (
                      <th className="p-4 min-w-[160px]">
                        <button
                          onClick={() => setShowPicker(true)}
                          className="flex h-full min-h-[60px] w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-200 text-sm font-medium text-slate-400 transition-colors hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-600 dark:border-slate-700 dark:hover:border-emerald-700 dark:hover:bg-emerald-950/30"
                        >
                          <Plus className="h-4 w-4" />
                          Add Tool
                        </button>
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {/* Status row */}
                  <tr className="border-b border-slate-100 dark:border-slate-800/50">
                    <td className="p-4 text-sm font-medium text-slate-500 dark:text-slate-400">Status</td>
                    {tools.map((tool) => (
                      <td key={tool.id} className="p-4">
                        {tool.implemented ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Live
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-950/50 dark:text-amber-400">
                            <Clock className="h-3.5 w-3.5" />
                            Coming Soon
                          </span>
                        )}
                      </td>
                    ))}
                    {tools.length < 4 && <td />}
                  </tr>

                  {/* Category row */}
                  <tr className="border-b border-slate-100 dark:border-slate-800/50">
                    <td className="p-4 text-sm font-medium text-slate-500 dark:text-slate-400">Category</td>
                    {tools.map((tool) => {
                      const cat = getCategoryById(tool.categoryId);
                      return (
                        <td key={tool.id} className="p-4">
                          <span className={cn("inline-block rounded-md bg-gradient-to-r px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white", cat?.color)}>
                            {cat?.name}
                          </span>
                        </td>
                      );
                    })}
                    {tools.length < 4 && <td />}
                  </tr>

                  {/* Metric rows */}
                  {metrics.map((metric) => (
                    <tr key={metric.label} className="border-b border-slate-100 dark:border-slate-800/50">
                      <td className="p-4">
                        <span className="flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400">
                          <metric.icon className="h-4 w-4" />
                          {metric.label}
                        </span>
                      </td>
                      {tools.map((tool) => {
                        const value = metric.getValue(tool);
                        const maxVal = metric.label === "Rating" ? maxRating : metric.label === "Views" ? maxViews : metric.label === "Usage" ? maxUsage : maxLikes;
                        const isBest = value === maxVal && tools.length > 1;
                        return (
                          <td key={tool.id} className="p-4">
                            <div className="flex items-center gap-2">
                              <span className={cn("text-lg font-bold", isBest ? "text-emerald-600 dark:text-emerald-400" : "text-slate-900 dark:text-white")}>
                                {metric.format(tool)}
                              </span>
                              {isBest && (
                                <Trophy className="h-4 w-4 text-amber-500" />
                              )}
                            </div>
                            {/* Bar visualization */}
                            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${maxVal > 0 ? (value / maxVal) * 100 : 0}%` }}
                                transition={{ duration: 0.5 }}
                                className={cn("h-full rounded-full", isBest ? "bg-gradient-to-r from-emerald-500 to-teal-500" : "bg-slate-300 dark:bg-slate-600")}
                              />
                            </div>
                          </td>
                        );
                      })}
                      {tools.length < 4 && <td />}
                    </tr>
                  ))}

                  {/* Rating stars row */}
                  <tr className="border-b border-slate-100 dark:border-slate-800/50">
                    <td className="p-4 text-sm font-medium text-slate-500 dark:text-slate-400">Rating Stars</td>
                    {tools.map((tool) => (
                      <td key={tool.id} className="p-4">
                        <div className="flex items-center gap-0.5">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star
                              key={s}
                              className={cn(
                                "h-4 w-4",
                                s <= Math.round(tool.rating)
                                  ? "fill-amber-400 text-amber-400"
                                  : "fill-slate-200 text-slate-200 dark:fill-slate-700 dark:text-slate-700"
                              )}
                            />
                          ))}
                        </div>
                      </td>
                    ))}
                    {tools.length < 4 && <td />}
                  </tr>

                  {/* Last updated row */}
                  <tr>
                    <td className="p-4 text-sm font-medium text-slate-500 dark:text-slate-400">Last Updated</td>
                    {tools.map((tool) => (
                      <td key={tool.id} className="p-4">
                        <span className="flex items-center gap-1 text-xs text-slate-600 dark:text-slate-400">
                          <Calendar className="h-3.5 w-3.5" />
                          {tool.lastUpdated}
                        </span>
                      </td>
                    ))}
                    {tools.length < 4 && <td />}
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Winner summary */}
            {tools.length > 1 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50 p-6 dark:border-amber-900 dark:from-amber-950/30 dark:to-orange-950/30"
              >
                <h3 className="mb-3 flex items-center gap-2 font-bold text-slate-900 dark:text-white">
                  <Trophy className="h-5 w-5 text-amber-500" />
                  Comparison Summary
                </h3>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {metrics.map((metric) => {
                    const best = tools.reduce((a, b) => (metric.getValue(a) >= metric.getValue(b) ? a : b));
                    return (
                      <div key={metric.label} className="rounded-xl bg-white/60 p-3 dark:bg-slate-900/40">
                        <p className="text-xs text-slate-500 dark:text-slate-400">Best {metric.label}</p>
                        <p className="mt-0.5 truncate text-sm font-bold text-slate-900 dark:text-white">{best.name}</p>
                        <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">{metric.format(best)}</p>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </>
        )}
      </div>

      {/* Tool picker modal */}
      <AnimatePresence>
        {showPicker && (
          <ToolPicker
            onClose={() => setShowPicker(false)}
            excludeIds={compareList}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function ToolPicker({ onClose, excludeIds }: { onClose: () => void; excludeIds: string[] }) {
  const { toggleCompare } = useStore();
  const [search, setSearch] = useState("");

  const available = allTools.filter(
    (t) => !excludeIds.includes(t.id) && (
      !search.trim() ||
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.description.toLowerCase().includes(search.toLowerCase())
    )
  ).slice(0, 50);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" />
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex items-center gap-3 border-b border-slate-100 p-4 dark:border-slate-800">
          <Search className="h-5 w-5 text-slate-400" />
          <input
            autoFocus
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tools to compare..."
            className="flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
          />
          <button onClick={onClose} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800">
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="max-h-[400px] overflow-y-auto scrollbar-thin p-2">
          {available.length === 0 ? (
            <div className="py-12 text-center text-sm text-slate-400">No tools found</div>
          ) : (
            available.map((tool) => {
              const cat = getCategoryById(tool.categoryId);
              return (
                <button
                  key={tool.id}
                  onClick={() => {
                    toggleCompare(tool.id);
                    onClose();
                  }}
                  className="flex w-full items-center gap-3 rounded-lg p-2.5 text-left transition-colors hover:bg-emerald-50 dark:hover:bg-emerald-950/40"
                >
                  <div className={cn("flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br text-white", cat?.color || "from-emerald-500 to-teal-500")}>
                    <span className="text-[10px] font-bold">{tool.name.slice(0, 2).toUpperCase()}</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-slate-900 dark:text-white">{tool.name}</p>
                    <p className="truncate text-xs text-slate-500 dark:text-slate-400">{cat?.name}</p>
                  </div>
                  <Plus className="h-4 w-4 text-slate-400" />
                </button>
              );
            })
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

function formatNum(n: number): string {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
  if (n >= 1000) return (n / 1000).toFixed(1) + "K";
  return n.toString();
}
