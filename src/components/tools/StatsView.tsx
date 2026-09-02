"use client";

import { motion } from "framer-motion";
import {
  ArrowLeft, BarChart3, TrendingUp, Heart, Eye, Clock,
  TreePine, Sparkles, Award, Zap, Users, Activity, Download, FileJson,
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from "recharts";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { categories, fullToolList, allTools, getToolById } from "@/lib/tools-data";

const PIE_COLORS = [
  "#10b981", "#f43f5e", "#8b5cf6", "#0ea5e9", "#f59e0b",
  "#6366f1", "#22c55e", "#ef4444", "#06b6d4", "#a855f7",
  "#ec4899", "#14b8a6", "#84cc16", "#f97316", "#64748b",
];

export function StatsView() {
  const { goHome, favorites, recentTools, openTool } = useStore();

  // Compute stats
  const totalTools = fullToolList.length;
  const implementedTools = allTools.filter((t) => t.implemented).length;
  const totalViews = fullToolList.reduce((s, t) => s + t.views, 0);
  const totalUsage = fullToolList.reduce((s, t) => s + t.usage, 0);
  const totalLikes = fullToolList.reduce((s, t) => s + t.likes, 0);
  const avgRating = (
    fullToolList.reduce((s, t) => s + t.rating, 0) / fullToolList.length
  ).toFixed(2);

  // Category distribution data
  const categoryData = categories.map((cat) => ({
    name: cat.name,
    tools: fullToolList.filter((t) => t.categoryId === cat.id).length,
    implemented: allTools.filter((t) => t.categoryId === cat.id && t.implemented).length,
  }));

  // Top tools by views
  const topTools = [...allTools]
    .sort((a, b) => b.views - a.views)
    .slice(0, 10);

  // Rating distribution
  const ratingBuckets = [
    { name: "4.5-5.0", count: allTools.filter((t) => t.rating >= 4.5).length },
    { name: "4.0-4.5", count: allTools.filter((t) => t.rating >= 4.0 && t.rating < 4.5).length },
    { name: "3.5-4.0", count: allTools.filter((t) => t.rating >= 3.5 && t.rating < 4.0).length },
    { name: "3.0-3.5", count: allTools.filter((t) => t.rating < 3.5).length },
  ];

  const stats = [
    { label: "Total Tools", value: totalTools.toLocaleString(), icon: TreePine, color: "from-emerald-500 to-teal-500", change: "+24 this month" },
    { label: "Live Tools", value: implementedTools.toString(), icon: Zap, color: "from-amber-500 to-orange-500", change: "Ready to use" },
    { label: "Total Views", value: formatBigNum(totalViews), icon: Eye, color: "from-sky-500 to-blue-500", change: "+12% vs last month" },
    { label: "Total Usage", value: formatBigNum(totalUsage), icon: Activity, color: "from-violet-500 to-purple-500", change: "+8% vs last month" },
    { label: "Total Likes", value: formatBigNum(totalLikes), icon: Heart, color: "from-rose-500 to-pink-500", change: "+15% vs last month" },
    { label: "Avg Rating", value: avgRating, icon: Award, color: "from-yellow-500 to-amber-500", change: "out of 5.0" },
  ];

  const exportData = {
    exportedAt: new Date().toISOString(),
    summary: {
      totalTools,
      implementedTools,
      totalViews,
      totalUsage,
      totalLikes,
      averageRating: parseFloat(avgRating),
      favoritesCount: favorites.length,
      recentCount: recentTools.length,
    },
    categories: categoryData,
    ratingDistribution: ratingBuckets,
    topTools: topTools.map((t) => ({
      name: t.name,
      category: categories.find((c) => c.id === t.categoryId)?.name,
      rating: t.rating,
      views: t.views,
      usage: t.usage,
      likes: t.likes,
      implemented: t.implemented,
    })),
  };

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

  function exportJSON() {
    downloadFile(
      JSON.stringify(exportData, null, 2),
      `toolsgrove-stats-${new Date().toISOString().split("T")[0]}.json`,
      "application/json"
    );
  }

  function exportCSV() {
    const rows = [
      ["Tool Name", "Category", "Rating", "Views", "Usage", "Likes", "Implemented"],
      ...topTools.map((t) => [
        t.name,
        categories.find((c) => c.id === t.categoryId)?.name || "",
        t.rating.toString(),
        t.views.toString(),
        t.usage.toString(),
        t.likes.toString(),
        t.implemented ? "Yes" : "No",
      ]),
    ];
    const csv = rows.map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(",")).join("\n");
    downloadFile(csv, `toolsgrove-stats-${new Date().toISOString().split("T")[0]}.csv`, "text/csv");
  }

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
                  Platform Statistics
                </h1>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Insights and analytics across all {totalTools} tools
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={exportJSON} className="gap-1.5">
                <FileJson className="h-4 w-4" />
                <span className="hidden sm:inline">Export</span> JSON
              </Button>
              <Button variant="outline" size="sm" onClick={exportCSV} className="gap-1.5">
                <Download className="h-4 w-4" />
                <span className="hidden sm:inline">Export</span> CSV
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1720px] px-4 py-8 sm:px-6 lg:px-8 xl:px-12">
        {/* Stats grid */}
        <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-card dark:border-slate-800 dark:bg-slate-900"
            >
              <div className={`mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br ${stat.color} text-white shadow-md`}>
                <stat.icon className="h-4.5 w-4.5" />
              </div>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{stat.value}</p>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{stat.label}</p>
              <p className="mt-1 text-[10px] text-emerald-600 dark:text-emerald-400">{stat.change}</p>
            </motion.div>
          ))}
        </div>

        {/* Your activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          <div className="rounded-2xl border border-rose-200 bg-gradient-to-br from-rose-50 to-pink-50 p-5 dark:border-rose-900 dark:from-rose-950/30 dark:to-pink-950/30">
            <div className="flex items-center gap-2">
              <Heart className="h-5 w-5 text-rose-500" />
              <h3 className="font-bold text-slate-900 dark:text-white">Your Favorites</h3>
            </div>
            <p className="mt-1 text-3xl font-bold text-rose-600 dark:text-rose-400">{favorites.length}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">tools saved</p>
          </div>
          <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50 p-5 dark:border-emerald-900 dark:from-emerald-950/30 dark:to-teal-950/30">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-emerald-500" />
              <h3 className="font-bold text-slate-900 dark:text-white">Recently Used</h3>
            </div>
            <p className="mt-1 text-3xl font-bold text-emerald-600 dark:text-emerald-400">{recentTools.length}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">tools in history</p>
          </div>
        </motion.div>

        {/* Charts */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Category distribution bar chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900"
          >
            <h3 className="mb-4 flex items-center gap-2 font-bold text-slate-900 dark:text-white">
              <BarChart3 className="h-5 w-5 text-emerald-500" />
              Tools per Category
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={categoryData} layout="vertical" margin={{ left: 10, right: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11, fill: "#94a3b8" }} />
                <YAxis
                  type="category"
                  dataKey="name"
                  tick={{ fontSize: 10, fill: "#64748b" }}
                  width={90}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #e2e8f0",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="tools" fill="#10b981" radius={[0, 4, 4, 0]} name="Total Tools" />
                <Bar dataKey="implemented" fill="#f59e0b" radius={[0, 4, 4, 0]} name="Implemented" />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Rating distribution pie chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900"
          >
            <h3 className="mb-4 flex items-center gap-2 font-bold text-slate-900 dark:text-white">
              <Award className="h-5 w-5 text-amber-500" />
              Rating Distribution
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={ratingBuckets}
                  dataKey="count"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  innerRadius={50}
                  paddingAngle={3}
                  label={(entry) => `${entry.name}: ${entry.count}`}
                  labelLine={false}
                  style={{ fontSize: 11 }}
                >
                  {ratingBuckets.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #e2e8f0",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Top tools table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900"
        >
          <h3 className="mb-4 flex items-center gap-2 font-bold text-slate-900 dark:text-white">
            <TrendingUp className="h-5 w-5 text-emerald-500" />
            Top 10 Most Viewed Tools
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-left text-xs uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <th className="pb-2 pr-4 font-semibold">#</th>
                  <th className="pb-2 pr-4 font-semibold">Tool</th>
                  <th className="pb-2 pr-4 font-semibold">Category</th>
                  <th className="pb-2 pr-4 text-right font-semibold">Views</th>
                  <th className="pb-2 pr-4 text-right font-semibold">Usage</th>
                  <th className="pb-2 text-right font-semibold">Rating</th>
                </tr>
              </thead>
              <tbody>
                {topTools.map((tool, idx) => {
                  const cat = categories.find((c) => c.id === tool.categoryId);
                  return (
                    <tr
                      key={tool.id}
                      onClick={() => openTool(tool.id)}
                      className="cursor-pointer border-b border-slate-100 transition-colors hover:bg-emerald-50 dark:border-slate-800/50 dark:hover:bg-emerald-950/30"
                    >
                      <td className="py-2.5 pr-4">
                        <span className={`flex h-6 w-6 items-center justify-center rounded-md text-xs font-bold text-white ${
                          idx === 0 ? "bg-amber-400" : idx === 1 ? "bg-slate-400" : idx === 2 ? "bg-orange-400" : "bg-slate-300 dark:bg-slate-700"
                        }`}>
                          {idx + 1}
                        </span>
                      </td>
                      <td className="py-2.5 pr-4 font-medium text-slate-900 dark:text-white">{tool.name}</td>
                      <td className="py-2.5 pr-4 text-slate-500 dark:text-slate-400">{cat?.name}</td>
                      <td className="py-2.5 pr-4 text-right text-slate-600 dark:text-slate-300">{formatBigNum(tool.views)}</td>
                      <td className="py-2.5 pr-4 text-right text-slate-600 dark:text-slate-300">{formatBigNum(tool.usage)}</td>
                      <td className="py-2.5 text-right">
                        <span className="inline-flex items-center gap-1 font-semibold text-amber-600 dark:text-amber-400">
                          <Award className="h-3.5 w-3.5" />
                          {tool.rating.toFixed(1)}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function formatBigNum(n: number): string {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
  if (n >= 1000) return (n / 1000).toFixed(1) + "K";
  return n.toString();
}
