"use client";

import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Clock, Layers, Sparkles, Wrench } from "lucide-react";
import { useStore } from "@/lib/store";
import { allTools, categories, getCategoryById, getToolById } from "@/lib/tools-data";
import { cn } from "@/lib/utils";

type StatsTab = "all" | "popular" | "active";

const SHORT_CATEGORY_LABELS: Record<string, string> = {
  calculators: "Calc",
  "pdf-tools": "PDF",
  converters: "Conv",
  "text-tools": "Text",
  "web-seo-tools": "Web",
  "developer-tools": "Dev",
  "finance-tools": "Finance",
  "health-tools": "Health",
  "education-tools": "Edu",
  generators: "Gen",
  "date-time-tools": "Date",
  "image-tools": "Image",
  "security-tools": "Security",
  "data-tools": "Data",
  "misc-tools": "Misc",
};

interface CategoryStat {
  id: string;
  name: string;
  shortLabel: string;
  count: number;
}

function RadialRadarChart({
  data,
  reducedMotion,
  onSelectCategory,
}: {
  data: CategoryStat[];
  reducedMotion: boolean;
  onSelectCategory: (categoryId: string) => void;
}) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const cx = 200;
  const cy = 195;
  const maxR = 126;
  const maxVal = Math.max(1, ...data.map((d) => d.count));
  const rings = [0.25, 0.5, 0.75, 1];

  const getPoint = (idx: number, ratio: number) => {
    const angle = (idx / data.length) * Math.PI * 2 - Math.PI / 2;
    return {
      x: cx + Math.cos(angle) * maxR * ratio,
      y: cy + Math.sin(angle) * maxR * ratio,
      lx: cx + Math.cos(angle) * (maxR + 30),
      ly: cy + Math.sin(angle) * (maxR + 28),
    };
  };

  const dataPoints = data.map((d, i) => ({
    ...d,
    ...getPoint(i, d.count / maxVal),
  }));

  const polygonStr = dataPoints.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const hovered = hoveredIdx !== null ? dataPoints[hoveredIdx] : null;

  return (
    <div
      className="relative mx-auto flex w-full items-center justify-center"
      style={{ maxWidth: 420 }}
    >
      <svg
        viewBox="0 0 400 390"
        className="block h-auto w-full overflow-visible select-none"
        style={{ width: "100%", height: "auto" }}
      >
        <defs>
          <radialGradient id="st-rad-fill" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#6ee7b7" stopOpacity="0.44" />
            <stop offset="58%" stopColor="#10b981" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#059669" stopOpacity="0.08" />
          </radialGradient>
          <filter id="st-rad-glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="4.5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Concentric spider rings */}
        {rings.map((r) => {
          const pts = data
            .map((_, i) => {
              const p = getPoint(i, r);
              return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
            })
            .join(" ");
          return (
            <polygon
              key={r}
              points={pts}
              fill="none"
              stroke="#34d399"
              strokeOpacity={r === 1 ? "0.32" : "0.16"}
              strokeWidth="1"
            />
          );
        })}

        {/* 15 spoke axes */}
        {data.map((d, i) => {
          const p = getPoint(i, 1);
          const isHov = hoveredIdx === i;
          return (
            <line
              key={d.id}
              x1={cx}
              y1={cy}
              x2={p.x}
              y2={p.y}
              stroke={isHov ? "#6ee7b7" : "#34d399"}
              strokeOpacity={isHov ? "0.8" : "0.18"}
              strokeWidth={isHov ? "1.6" : "1"}
            />
          );
        })}

        {/* Animated emerald radar polygon */}
        <motion.polygon
          points={polygonStr}
          fill="url(#st-rad-fill)"
          stroke="#34d399"
          strokeWidth="2.4"
          strokeLinejoin="round"
          filter="url(#st-rad-glow)"
          initial={reducedMotion ? false : { opacity: 0, scale: 0.45 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: `${cx}px ${cy}px` }}
        />

        {/* Interactive glowing vertices + axis labels */}
        {dataPoints.map((p, i) => {
          const isHov = hoveredIdx === i;
          return (
            <g
              key={p.id}
              className="cursor-pointer"
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
              onClick={() => onSelectCategory(p.id)}
            >
              <circle cx={p.x} cy={p.y} r="11" fill="transparent" />
              <circle
                cx={p.x}
                cy={p.y}
                r={isHov ? "6.2" : "4.2"}
                fill={isHov ? "#ecfdf5" : "#6ee7b7"}
                stroke="#064e3b"
                strokeWidth="1.5"
                filter={isHov ? "url(#st-rad-glow)" : undefined}
              />
              <text
                x={p.lx}
                y={p.ly}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="11"
                fontWeight={isHov ? "700" : "500"}
                className={isHov ? "tg-radar-label-active" : "tg-radar-label"}
              >
                {p.shortLabel}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Crisp floating hover tooltip */}
      {hovered && (
        <div className="tg-stats-tooltip pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-xl px-3.5 py-2 text-center">
          <p className="whitespace-nowrap text-xs font-bold text-slate-900 dark:text-white">
            {hovered.name}
          </p>
          <p className="font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
            {hovered.count} tools
          </p>
        </div>
      )}
    </div>
  );
}

export function StatsView() {
  const { goHome, favorites, recentTools, openTool, openCategory, ratings } = useStore();
  const prefersReducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<StatsTab>("all");

  const categoryData = useMemo<CategoryStat[]>(() => {
    return categories.map((cat) => ({
      id: cat.id,
      name: cat.name,
      shortLabel: SHORT_CATEGORY_LABELS[cat.id] ?? cat.name.slice(0, 5),
      count: allTools.filter((t) => t.categoryId === cat.id).length,
    }));
  }, []);

  const maxCategoryCount = Math.max(1, ...categoryData.map((c) => c.count));
  const sortedCategories = useMemo(
    () => [...categoryData].sort((a, b) => b.count - a.count),
    [categoryData]
  );

  const recent = useMemo(
    () => recentTools.flatMap((id) => getToolById(id) ?? []).slice(0, 5),
    [recentTools]
  );

  const topRanked = useMemo(() => {
    return [...allTools]
      .sort((a, b) => {
        const ra = ratings[a.id]?.rating ?? 0;
        const rb = ratings[b.id]?.rating ?? 0;
        if (rb !== ra) return rb - ra;
        return Number(Boolean(b.popular)) - Number(Boolean(a.popular));
      })
      .slice(0, 5);
  }, [ratings]);

  const heroStats = [
    { label: "Tools", value: allTools.length },
    { label: "Categories", value: categories.length },
    { label: "Favorites", value: favorites.length },
    { label: "Recent", value: recentTools.length },
  ];

  const tabs: Array<{ id: StatsTab; label: string }> = [
    { id: "all", label: "All Categories" },
    { id: "popular", label: "Top Ranked" },
    { id: "active", label: "Most Active" },
  ];

  const activeTools = activeTab === "all" && recent.length > 0 ? recent : topRanked;

  return (
    <div className="tg-stats-page relative isolate -mt-[84px] min-h-[76vh] w-full overflow-x-clip pb-16 pt-[84px]">
      <style>{`
        .tg-stats-page {
          width: 100%;
          background:
            radial-gradient(ellipse 72% 45% at 22% 20%, rgba(16,185,129,0.1) 0%, transparent 70%),
            #f5fbf8;
        }
        .dark .tg-stats-page {
          background:
            radial-gradient(ellipse 72% 45% at 24% 22%, rgba(16,185,129,0.16) 0%, rgba(6,78,59,0.08) 42%, transparent 72%),
            #040d0f;
        }
        .tg-stats-wrap {
          width: 100%;
          max-width: 1260px;
          margin: 0 auto;
          padding: 28px 16px 0;
        }
        @media (min-width: 640px) {
          .tg-stats-wrap {
            padding: 28px 24px 0;
          }
        }
        @media (min-width: 1024px) {
          .tg-stats-wrap {
            padding: 32px 32px 0;
          }
        }
        .tg-stats-split {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 32px;
          align-items: start;
          width: 100%;
        }
        @media (min-width: 1024px) {
          .tg-stats-split {
            grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
            gap: 44px;
          }
        }
        .tg-stats-metrics {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 20px 0;
          width: 100%;
        }
        @media (min-width: 640px) {
          .tg-stats-metrics {
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 0;
          }
          .tg-stats-metric-cell + .tg-stats-metric-cell {
            border-left: 1px solid rgba(15,23,42,0.12);
          }
          .dark .tg-stats-metric-cell + .tg-stats-metric-cell {
            border-left: 1px solid rgba(255,255,255,0.1);
          }
        }
        .tg-stats-num {
          font-size: 38px;
          line-height: 1.05;
        }
        @media (min-width: 640px) {
          .tg-stats-num {
            font-size: 42px;
          }
        }
        .dark .tg-stats-num {
          text-shadow: 0 0 24px rgba(52,211,153,0.42);
        }
        .tg-stats-radar-card {
          width: 100%;
          margin-top: 24px;
          padding: 20px;
          border-radius: 18px;
          background: rgba(255,255,255,0.88);
          border: 1px solid rgba(16,185,129,0.2);
          box-shadow: 0 16px 38px -22px rgba(6,95,70,0.18);
        }
        .dark .tg-stats-radar-card {
          background: linear-gradient(180deg, rgba(11,24,22,0.88) 0%, rgba(7,15,17,0.95) 100%);
          border: 1px solid rgba(110,231,183,0.14);
          box-shadow: 0 22px 50px -24px rgba(0,0,0,0.86), inset 0 1px 0 rgba(236,253,245,0.06);
        }
        .tg-radar-label {
          fill: #64748b;
        }
        .dark .tg-radar-label {
          fill: #94a3b8;
        }
        .tg-radar-label-active {
          fill: #047857;
        }
        .dark .tg-radar-label-active {
          fill: #a7f3d0;
        }
        .tg-stats-tooltip {
          background: rgba(255,255,255,0.96);
          border: 1px solid rgba(16,185,129,0.45);
          box-shadow: 0 14px 28px -12px rgba(6,95,70,0.28);
        }
        .dark .tg-stats-tooltip {
          background: rgba(7,17,19,0.95);
          border: 1px solid rgba(110,231,183,0.45);
          box-shadow: 0 16px 34px -12px rgba(0,0,0,0.82);
        }
        .tg-stats-row {
          width: 100%;
          background: rgba(255,255,255,0.92);
          border: 1px solid rgba(203,213,225,0.85);
        }
        .tg-stats-row:hover {
          border-color: rgba(16,185,129,0.52);
        }
        .dark .tg-stats-row {
          background: linear-gradient(180deg, rgba(12,25,24,0.88) 0%, rgba(7,15,17,0.96) 100%);
          border: 1px solid rgba(110,231,183,0.12);
        }
        .dark .tg-stats-row:hover {
          border-color: rgba(52,211,153,0.44);
          box-shadow: 0 12px 28px -16px rgba(16,185,129,0.42);
        }
        .tg-stats-bar-row {
          display: grid;
          grid-template-columns: 128px minmax(0, 1fr) 30px;
          align-items: center;
          gap: 12px;
          width: 100%;
        }
        @media (min-width: 640px) {
          .tg-stats-bar-row {
            grid-template-columns: 140px minmax(0, 1fr) 32px;
          }
        }
      `}</style>

      <div className="tg-stats-wrap relative z-10">
        <button
          type="button"
          onClick={goHome}
          className="mb-5 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-emerald-700 sm:text-sm dark:text-slate-400 dark:hover:text-emerald-300"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </button>

        {/* STYLE 04 · Split Hero Metrics & 15-Axis Radial Radar Chart */}
        <div className="tg-stats-split">
          {/* LEFT: 4 Oversized Split Metrics + 15-Axis Radial Radar Chart */}
          <div className="min-w-0 w-full">
            <div className="tg-stats-metrics">
              {heroStats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className="tg-stats-metric-cell flex flex-col items-center px-3 text-center"
                >
                  <p className="tg-stats-num font-mono font-extrabold tracking-tight tabular-nums text-emerald-700 dark:text-emerald-300">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="tg-stats-radar-card">
              <div className="mb-2 flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-slate-700 dark:text-slate-200">
                  15-Axis Category Distribution
                </span>
                <span className="font-mono text-[10.5px] text-slate-400">Hover or click</span>
              </div>
              <RadialRadarChart
                data={categoryData}
                reducedMotion={Boolean(prefersReducedMotion)}
                onSelectCategory={openCategory}
              />
            </div>
          </div>

          {/* RIGHT: Filter Tabs + Recent/Ranked Tool Rows + Gradient Category Bars */}
          <div className="min-w-0 w-full space-y-6">
            {/* Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {tabs.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "relative whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                      active
                        ? "border-transparent text-white dark:text-[#04211a]"
                        : "border-slate-200 bg-white text-slate-600 hover:border-emerald-400/50 hover:text-emerald-700 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-slate-300 dark:hover:text-white"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="tg-stats-tab"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 380, damping: 32 }
                        }
                        className="pointer-events-none absolute inset-0 rounded-full bg-emerald-600 shadow-[0_0_18px_-4px_rgba(16,185,129,0.65)] dark:bg-emerald-400"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Dynamic Tool / Activity Panel */}
            <div className="w-full">
              <h2 className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                {activeTab === "all" && (
                  <>
                    <Clock className="h-4 w-4 text-emerald-500" />
                    Your recent tools
                  </>
                )}
                {activeTab === "popular" && (
                  <>
                    <Sparkles className="h-4 w-4 text-emerald-500" />
                    Top ranked tools
                  </>
                )}
                {activeTab === "active" && (
                  <>
                    <Layers className="h-4 w-4 text-emerald-500" />
                    Largest categories
                  </>
                )}
              </h2>

              <div className="space-y-2.5">
                {activeTab === "active" ? (
                  sortedCategories.slice(0, 5).map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => openCategory(cat.id)}
                      className="tg-stats-row group flex items-center gap-3 rounded-xl px-3.5 py-3 text-left transition-all"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-200/80 bg-emerald-50 text-emerald-700 dark:border-emerald-500/25 dark:bg-emerald-950/60 dark:text-emerald-300">
                        <Layers className="h-4 w-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-bold text-slate-900 dark:text-white">
                          {cat.name}
                        </span>
                        <span className="block font-mono text-[11px] text-slate-500 dark:text-slate-400">
                          {cat.count} tools available
                        </span>
                      </span>
                      <span className="inline-flex h-8 shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs font-semibold text-slate-700 transition-colors group-hover:border-emerald-400 group-hover:text-emerald-700 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-slate-200 dark:group-hover:border-emerald-400/50 dark:group-hover:text-emerald-200">
                        Browse
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </button>
                  ))
                ) : activeTools.length === 0 ? (
                  <div className="tg-stats-row rounded-xl px-4 py-6 text-center text-sm text-slate-500 dark:text-slate-400">
                    Tools you open will show up here.
                  </div>
                ) : (
                  activeTools.map((tool) => {
                    const cat = getCategoryById(tool.categoryId);
                    return (
                      <button
                        key={tool.id}
                        type="button"
                        onClick={() => openTool(tool.id)}
                        className="tg-stats-row group flex items-center gap-3 rounded-xl px-3.5 py-3 text-left transition-all"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-200/80 bg-emerald-50 text-emerald-700 dark:border-emerald-500/25 dark:bg-emerald-950/60 dark:text-emerald-300">
                          <Wrench className="h-4 w-4" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-bold text-slate-900 dark:text-white">
                            {tool.name}
                          </span>
                          <span className="block truncate text-[11px] text-slate-500 dark:text-slate-400">
                            {cat?.name}
                          </span>
                        </span>
                        <span className="inline-flex h-8 shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs font-semibold text-slate-700 transition-colors group-hover:border-emerald-400 group-hover:text-emerald-700 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-slate-200 dark:group-hover:border-emerald-400/50 dark:group-hover:text-emerald-200">
                          Launch
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            {/* Tools per category sleek gradient progress bars */}
            <div className="w-full">
              <h2 className="mb-3 text-sm font-bold text-slate-900 dark:text-white">
                Tools per category
              </h2>
              <div className="space-y-2.5">
                {sortedCategories.map((cat, idx) => {
                  const pct = Math.max(8, (cat.count / maxCategoryCount) * 100);
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => openCategory(cat.id)}
                      className="tg-stats-bar-row group text-left"
                    >
                      <span className="truncate text-xs font-medium text-slate-600 transition-colors group-hover:text-emerald-700 dark:text-slate-300 dark:group-hover:text-emerald-300">
                        {cat.name}
                      </span>
                      <span className="block h-2 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-white/[0.06]">
                        <motion.span
                          initial={prefersReducedMotion ? false : { width: 0 }}
                          whileInView={{ width: `${pct}%` }}
                          viewport={{ once: true, amount: 0.1 }}
                          transition={{ duration: 0.55, delay: Math.min(idx * 0.03, 0.3) }}
                          className="block h-full rounded-full bg-gradient-to-r from-emerald-600 via-emerald-400 to-teal-300"
                        />
                      </span>
                      <span className="text-right font-mono text-xs font-bold tabular-nums text-slate-800 dark:text-emerald-200">
                        {cat.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
