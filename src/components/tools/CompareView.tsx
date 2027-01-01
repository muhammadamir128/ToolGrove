"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  Braces,
  Calculator,
  Check,
  CheckCircle2,
  Download,
  FileJson,
  FileText,
  GitCompare,
  Plus,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";
import { allTools, getCategoryById, getToolById, type Tool } from "@/lib/tools-data";
import { cn } from "@/lib/utils";

const QUICK_PICK_TYPES = [
  { toolType: "basic-calculator", categoryId: "calculators", icon: Calculator },
  { toolType: "scientific-calculator", categoryId: "calculators", icon: Calculator },
  { toolType: "json-formatter", categoryId: "developer-tools", icon: Braces },
  { toolType: "pdf-merger", categoryId: "pdf-tools", icon: FileText },
];

function CompareHeroIllustration({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <svg
      viewBox="0 0 320 180"
      className="h-full w-full max-w-[300px] overflow-visible select-none"
      aria-hidden
    >
      <defs>
        <filter id="cmp-glow-v" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="7" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id="cmp-card-e" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#34d399" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#064e3b" stopOpacity="0.48" />
        </linearGradient>
        <linearGradient id="cmp-card-v" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#3b0764" stopOpacity="0.45" />
        </linearGradient>
        <linearGradient id="cmp-arrow-1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#34d399" />
          <stop offset="100%" stopColor="#a78bfa" />
        </linearGradient>
      </defs>

      {/* Rear translucent ghost cards */}
      <g transform="rotate(-14 70 92)">
        <rect
          x="22"
          y="42"
          width="84"
          height="104"
          rx="14"
          className="tg-cmp-ghost"
          stroke="#6ee7b7"
          strokeOpacity="0.32"
          strokeWidth="1.2"
        />
      </g>
      <g transform="rotate(14 252 92)">
        <rect
          x="212"
          y="42"
          width="84"
          height="104"
          rx="14"
          className="tg-cmp-ghost"
          stroke="#c4b5fd"
          strokeOpacity="0.35"
          strokeWidth="1.2"
        />
      </g>

      {/* Left emerald frosted glass comparison card */}
      <motion.g
        animate={reducedMotion ? undefined : { y: [0, -5, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <g transform="rotate(-9 112 96)">
          <rect
            x="64"
            y="40"
            width="92"
            height="112"
            rx="16"
            fill="url(#cmp-card-e)"
            stroke="#6ee7b7"
            strokeOpacity="0.72"
            strokeWidth="1.6"
            filter="url(#cmp-glow-v)"
          />
          <rect x="78" y="56" width="28" height="22" rx="6" fill="#6ee7b7" fillOpacity="0.45" />
          <rect x="78" y="92" width="60" height="7" rx="3.5" fill="#ecfdf5" fillOpacity="0.65" />
          <rect x="78" y="106" width="46" height="6" rx="3" fill="#a7f3d0" fillOpacity="0.42" />
          <rect x="78" y="120" width="52" height="6" rx="3" fill="#6ee7b7" fillOpacity="0.35" />
        </g>
      </motion.g>

      {/* Right violet frosted glass comparison card */}
      <motion.g
        animate={reducedMotion ? undefined : { y: [0, 5, 0] }}
        transition={{ duration: 4.6, delay: 0.4, repeat: Infinity, ease: "easeInOut" }}
      >
        <g transform="rotate(8 206 90)">
          <rect
            x="160"
            y="34"
            width="92"
            height="112"
            rx="16"
            fill="url(#cmp-card-v)"
            stroke="#c4b5fd"
            strokeOpacity="0.82"
            strokeWidth="1.8"
            filter="url(#cmp-glow-v)"
          />
          <rect x="174" y="50" width="28" height="22" rx="6" fill="#c4b5fd" fillOpacity="0.48" />
          <rect x="174" y="86" width="60" height="7" rx="3.5" fill="#f5f3ff" fillOpacity="0.68" />
          <rect x="174" y="100" width="48" height="6" rx="3" fill="#ddd6fe" fillOpacity="0.45" />
          <rect x="174" y="114" width="54" height="6" rx="3" fill="#a78bfa" fillOpacity="0.4" />
        </g>
      </motion.g>

      {/* Center glowing swap arrows */}
      <motion.g
        animate={reducedMotion ? undefined : { x: [-2, 2, -2] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        filter="url(#cmp-glow-v)"
      >
        <path
          d="M126 76 H188 M176 66 L190 76 L176 86"
          fill="none"
          stroke="url(#cmp-arrow-1)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M192 104 H130 M142 94 L128 104 L142 114"
          fill="none"
          stroke="#c4b5fd"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.g>
    </svg>
  );
}

export function CompareView() {
  const { goHome, compareList, toggleCompare, clearCompare, openTool, ratings } = useStore();
  const prefersReducedMotion = useReducedMotion();
  const [showPicker, setShowPicker] = useState(false);

  const tools = compareList.map(getToolById).filter(Boolean) as Tool[];

  const quickPicks = useMemo(() => {
    return QUICK_PICK_TYPES.flatMap((spec) => {
      const found =
        allTools.find((t) => t.toolType === spec.toolType && t.categoryId === spec.categoryId) ??
        allTools.find((t) => t.toolType === spec.toolType);
      return found ? [{ tool: found, Icon: spec.icon }] : [];
    });
  }, []);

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
          description: t.description,
          popular: Boolean(t.popular),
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
      ["Tool Name", "Category", "Description", "Popular"],
      ...tools.map((t) => {
        const cat = getCategoryById(t.categoryId);
        return [t.name, cat?.name || "", t.description, t.popular ? "Yes" : "No"];
      }),
    ];
    const csv = rows.map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(",")).join("\n");
    downloadFile(csv, `toolsgrove-compare-${new Date().toISOString().split("T")[0]}.csv`, "text/csv");
  }

  return (
    <div className="tg-cmp-page relative isolate -mt-[84px] min-h-[75vh] overflow-x-clip pb-16 pt-[84px]">
      <style>{`
        .tg-cmp-ghost {
          fill: #b8cbc1;
          fill-opacity: 0.42;
        }
        .dark .tg-cmp-ghost {
          fill: #0f172a;
          fill-opacity: 0.55;
        }
        .tg-cmp-page {
          background:
            radial-gradient(ellipse 68% 40% at 80% 6%, rgba(124, 58, 237, 0.1) 0%, transparent 70%),
            radial-gradient(ellipse 60% 36% at 15% 18%, rgba(14, 107, 80, 0.08) 0%, transparent 70%),
            #e4ece8;
        }
        .dark .tg-cmp-page {
          background:
            radial-gradient(ellipse 68% 42% at 78% 8%, rgba(124,58,237,0.18) 0%, transparent 70%),
            radial-gradient(ellipse 58% 38% at 14% 24%, rgba(16,185,129,0.14) 0%, transparent 70%),
            #050a11;
        }
        .tg-cmp-slot-empty {
          background: #edf2ef;
          border: 1.5px dashed rgba(109, 40, 217, 0.36);
        }
        .tg-cmp-slot-empty:hover {
          border-color: rgba(109, 40, 217, 0.65);
          background: #e9e4f5;
        }
        .dark .tg-cmp-slot-empty {
          background: rgba(15,23,42,0.52);
          border: 1.5px dashed rgba(148,163,184,0.28);
        }
        .dark .tg-cmp-slot-empty:hover {
          border-color: rgba(167,139,250,0.68);
          background: rgba(76,29,149,0.2);
          box-shadow: 0 0 24px -10px rgba(139,92,246,0.55);
        }
        .tg-cmp-glass {
          background: #eef3f0;
          border: 1px solid #b8c8c0;
          box-shadow: 0 16px 36px -22px rgba(17, 33, 28, 0.16);
        }
        .dark .tg-cmp-glass {
          background: linear-gradient(125deg, rgba(16,24,39,0.88) 0%, rgba(17,18,36,0.9) 55%, rgba(10,20,28,0.92) 100%);
          border: 1px solid rgba(167,139,250,0.16);
          box-shadow: 0 22px 54px -22px rgba(0,0,0,0.86), inset 0 1px 0 rgba(245,243,255,0.06);
        }
        .tg-cmp-quick {
          background: #eef3f0;
          border: 1px solid #b8c8c0;
        }
        .dark .tg-cmp-quick {
          background: linear-gradient(180deg, rgba(17,24,39,0.85) 0%, rgba(10,16,26,0.94) 100%);
          border: 1px solid rgba(255,255,255,0.08);
        }
        .dark .tg-cmp-quick:hover {
          border-color: rgba(167,139,250,0.45);
          box-shadow: 0 16px 34px -16px rgba(124,58,237,0.45);
        }
      `}</style>

      <div className="relative z-10 mx-auto w-full max-w-[1260px] px-4 pt-7 sm:px-6 lg:px-8">
        {/* Top Back Link */}
        <button
          type="button"
          onClick={goHome}
          className="mb-4 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-violet-700 sm:text-sm dark:text-slate-400 dark:hover:text-violet-300"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </button>

        {/* STYLE 04 Header Row */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 text-white shadow-[0_0_24px_-4px_rgba(139,92,246,0.65)]">
              <GitCompare className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-[28px] dark:text-white">
                Compare Tools
              </h1>
              <p className="text-xs text-slate-500 sm:text-sm dark:text-slate-400">
                Evaluate features, categories, and community ratings side by side
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-300/70 bg-violet-50 px-3 py-1 font-mono text-xs font-bold text-violet-700 dark:border-violet-400/30 dark:bg-violet-500/15 dark:text-violet-200">
              {tools.length} / 4 Selected
            </span>
            {tools.length > 0 && (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={exportCompareJSON}
                  className="h-8 gap-1.5 rounded-xl text-xs"
                >
                  <FileJson className="h-3.5 w-3.5" />
                  JSON
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={exportCompareCSV}
                  className="h-8 gap-1.5 rounded-xl text-xs"
                >
                  <Download className="h-3.5 w-3.5" />
                  CSV
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={clearCompare}
                  className="h-8 gap-1.5 rounded-xl text-xs"
                >
                  <X className="h-3.5 w-3.5" />
                  Clear
                </Button>
              </>
            )}
          </div>
        </div>

        {/* 4 Dashed Glass Slot Tiles */}
        <section
          aria-label="Comparison slots"
          className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {[0, 1, 2, 3].map((slotIdx) => {
            const tool = tools[slotIdx];
            if (!tool) {
              return (
                <button
                  key={slotIdx}
                  type="button"
                  onClick={() => setShowPicker(true)}
                  className="tg-cmp-slot-empty flex h-[74px] items-center justify-center gap-2 rounded-2xl text-sm font-semibold text-slate-600 transition-all active:scale-[0.985] dark:text-slate-300"
                >
                  <span>Add Tool {slotIdx + 1}</span>
                  <Plus className="h-4 w-4 text-violet-500 dark:text-violet-300" />
                </button>
              );
            }
            const cat = getCategoryById(tool.categoryId);
            return (
              <motion.div
                key={tool.id}
                layout
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                className="tg-cmp-glass flex h-[74px] items-center gap-3 rounded-2xl px-3.5"
              >
                <button
                  type="button"
                  onClick={() => openTool(tool.id)}
                  className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
                >
                  <span
                    className={cn(
                      "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-xs font-bold text-white shadow-sm",
                      cat?.color || "from-violet-500 to-purple-500"
                    )}
                  >
                    {tool.name.slice(0, 2).toUpperCase()}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-bold text-slate-900 dark:text-white">
                      {tool.name}
                    </span>
                    <span className="block truncate text-[10.5px] text-slate-500 dark:text-slate-400">
                      {cat?.name}
                    </span>
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => toggleCompare(tool.id)}
                  aria-label={`Remove ${tool.name}`}
                  className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-500 dark:hover:bg-rose-500/15 dark:hover:text-rose-300"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            );
          })}
        </section>

        {/* Main Showcase Banner (empty) OR Real Comparison Table (1-4 tools) */}
        {tools.length === 0 ? (
          <motion.section
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="tg-cmp-glass relative mt-6 grid grid-cols-1 items-center gap-6 overflow-hidden rounded-2xl px-6 py-8 md:grid-cols-[1fr_1.15fr] md:px-10 md:py-9"
          >
            <div className="flex justify-center">
              <CompareHeroIllustration reducedMotion={Boolean(prefersReducedMotion)} />
            </div>

            <div className="text-center md:text-left">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-300/60 bg-violet-50 px-3 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.06em] text-violet-700 dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-200">
                <Sparkles className="h-3 w-3" />
                Side-by-Side Matrix
              </span>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-[28px] dark:text-white">
                Compare up to 4 tools side-by-side
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600 md:mx-0 dark:text-slate-300/80">
                Add tools to compare by clicking the compare button on tool cards, choosing any slot
                above, or picking a popular utility below.
              </p>
            </div>
          </motion.section>
        ) : (
          <motion.section
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="tg-cmp-glass mt-6 overflow-x-auto rounded-2xl"
          >
            <table className="w-full min-w-[680px]">
              <thead>
                <tr className="border-b border-slate-200/80 dark:border-white/[0.08]">
                  <th className="w-40 p-4 text-left font-mono text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Metric
                  </th>
                  {tools.map((tool) => {
                    const cat = getCategoryById(tool.categoryId);
                    return (
                      <th key={tool.id} className="min-w-[180px] p-4 text-left">
                        <button
                          type="button"
                          onClick={() => openTool(tool.id)}
                          className="group flex items-center gap-2.5 text-left"
                        >
                          <span
                            className={cn(
                              "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-xs font-bold text-white shadow-md transition-transform group-hover:scale-105",
                              cat?.color || "from-violet-500 to-purple-500"
                            )}
                          >
                            {tool.name.slice(0, 2).toUpperCase()}
                          </span>
                          <span className="min-w-0">
                            <span className="block truncate text-sm font-bold text-slate-900 group-hover:text-emerald-600 dark:text-white dark:group-hover:text-emerald-300">
                              {tool.name}
                            </span>
                            <span className="block truncate text-[11px] font-normal text-slate-500 dark:text-slate-400">
                              {cat?.name}
                            </span>
                          </span>
                        </button>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-white/[0.06]">
                <tr>
                  <td className="p-4 text-xs font-semibold text-slate-500 dark:text-slate-400">
                    What it does
                  </td>
                  {tools.map((tool) => (
                    <td key={tool.id} className="p-4 text-sm text-slate-700 dark:text-slate-200">
                      {tool.description}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Category
                  </td>
                  {tools.map((tool) => {
                    const cat = getCategoryById(tool.categoryId);
                    return (
                      <td key={tool.id} className="p-4">
                        <span
                          className={cn(
                            "inline-block rounded-full bg-gradient-to-r px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider text-white",
                            cat?.color || "from-emerald-500 to-teal-500"
                          )}
                        >
                          {cat?.name}
                        </span>
                      </td>
                    );
                  })}
                </tr>
                <tr>
                  <td className="p-4 text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Popular pick
                  </td>
                  {tools.map((tool) => (
                    <td key={tool.id} className="p-4">
                      {tool.popular ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                          <CheckCircle2 className="h-4 w-4" />
                          Yes
                        </span>
                      ) : (
                        <span className="text-xs text-slate-400">No</span>
                      )}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 text-xs font-semibold text-slate-500 dark:text-slate-400">
                    User rating
                  </td>
                  {tools.map((tool) => {
                    const info = ratings[tool.id];
                    return (
                      <td key={tool.id} className="p-4 text-sm">
                        {info && info.count > 0 ? (
                          <span className="font-semibold tabular-nums text-amber-600 dark:text-amber-300">
                            ★ {info.rating.toFixed(1)}{" "}
                            <span className="text-xs font-normal text-slate-500">
                              ({info.count})
                            </span>
                          </span>
                        ) : (
                          <span className="text-xs text-slate-400">No ratings yet</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              </tbody>
            </table>
          </motion.section>
        )}

        {/* Quick-pick to instantly compare */}
        <section className="mt-7">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Quick-pick to instantly compare
            </h3>
            <button
              type="button"
              onClick={() => setShowPicker(true)}
              className="text-xs font-semibold text-violet-700 hover:underline dark:text-violet-300"
            >
              Browse all {allTools.length} tools →
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {quickPicks.map(({ tool, Icon }) => {
              const added = compareList.includes(tool.id);
              const full = !added && compareList.length >= 4;
              return (
                <motion.div
                  key={tool.id}
                  whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                  className="tg-cmp-quick flex items-center gap-3.5 rounded-2xl p-4 transition-all"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-slate-700 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-slate-200">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-bold text-slate-900 dark:text-white">
                      {tool.name}
                    </p>
                    <button
                      type="button"
                      disabled={full}
                      onClick={() => toggleCompare(tool.id)}
                      className={cn(
                        "mt-2 inline-flex h-7 items-center gap-1 rounded-lg px-2.5 text-[11px] font-bold transition-all active:scale-95 disabled:opacity-45",
                        added
                          ? "bg-emerald-600 text-white dark:bg-emerald-400 dark:text-[#04211a]"
                          : "bg-violet-600 text-white shadow-[0_0_16px_-4px_rgba(139,92,246,0.75)] hover:bg-violet-500 dark:bg-violet-500 dark:hover:bg-violet-400"
                      )}
                    >
                      {added ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                      <span>{added ? "Added" : "Compare"}</span>
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Tool picker modal */}
      <AnimatePresence>
        {showPicker && (
          <ToolPicker onClose={() => setShowPicker(false)} excludeIds={compareList} />
        )}
      </AnimatePresence>
    </div>
  );
}

function ToolPicker({ onClose, excludeIds }: { onClose: () => void; excludeIds: string[] }) {
  const { toggleCompare } = useStore();
  const [search, setSearch] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const available = allTools
    .filter(
      (t) =>
        !excludeIds.includes(t.id) &&
        (!search.trim() ||
          t.name.toLowerCase().includes(search.toLowerCase()) ||
          t.description.toLowerCase().includes(search.toLowerCase()))
    )
    .slice(0, 50);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-slate-950/65 backdrop-blur-sm" />
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-violet-400/25 dark:bg-[#0b1220]"
      >
        <div className="flex items-center gap-3 border-b border-slate-100 p-4 dark:border-white/[0.08]">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            id="compare-picker-search"
            name="q"
            autoFocus
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tools to compare..."
            className="flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close picker"
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-white/[0.08]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="max-h-[380px] overflow-y-auto p-2">
          {available.length === 0 ? (
            <div className="py-12 text-center text-sm text-slate-400">No tools found</div>
          ) : (
            available.map((tool) => {
              const cat = getCategoryById(tool.categoryId);
              return (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => {
                    toggleCompare(tool.id);
                    onClose();
                  }}
                  className="flex w-full items-center gap-3 rounded-xl p-2.5 text-left transition-colors hover:bg-violet-50 dark:hover:bg-violet-500/15"
                >
                  <div
                    className={cn(
                      "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br text-white",
                      cat?.color || "from-violet-500 to-purple-500"
                    )}
                  >
                    <span className="text-[10px] font-bold">
                      {tool.name.slice(0, 2).toUpperCase()}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-slate-900 dark:text-white">
                      {tool.name}
                    </p>
                    <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                      {cat?.name}
                    </p>
                  </div>
                  <Plus className="h-4 w-4 text-violet-400" />
                </button>
              );
            })
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
