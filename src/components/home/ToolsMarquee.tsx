"use client";

import { useMemo } from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { useStore } from "@/lib/store";
import { getCategoryById, getPopularTools } from "@/lib/tools-data";
import { cn } from "@/lib/utils";

const DOT_COLORS: Record<string, string> = {
  emerald: "bg-emerald-500",
  rose: "bg-rose-500",
  violet: "bg-violet-500",
  sky: "bg-sky-500",
  amber: "bg-amber-500",
  indigo: "bg-indigo-500",
  teal: "bg-teal-500",
  pink: "bg-pink-500",
  blue: "bg-blue-500",
  purple: "bg-purple-500",
  orange: "bg-orange-500",
  cyan: "bg-cyan-500",
  red: "bg-red-500",
  green: "bg-green-500",
  fuchsia: "bg-fuchsia-500",
  slate: "bg-slate-400",
};

export function ToolsMarquee() {
  const { openTool } = useStore();
  const tools = useMemo(() => getPopularTools().slice(0, 14), []);

  if (!tools.length) return null;

  return (
    <section
      aria-label="Popular tools ticker"
      className="marquee-group relative overflow-hidden border-b border-slate-200/70 bg-white/70 py-3.5 dark:border-white/[0.06] dark:bg-[#071319]/80"
    >
      {/* Edge fades */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent sm:w-28"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent sm:w-28"
      />

      <div className="flex w-max animate-marquee-slow items-center">
        {[0, 1].map((dup) => (
          <div key={dup} aria-hidden={dup === 1} className="flex shrink-0 items-center gap-3 pr-3">
            {tools.map((tool) => {
              const cat = getCategoryById(tool.categoryId);
              const dotCls = DOT_COLORS[cat?.accent ?? "emerald"] ?? "bg-emerald-500";
              return (
                <button
                  key={`${dup}-${tool.id}`}
                  type="button"
                  tabIndex={dup === 1 ? -1 : undefined}
                  onClick={() => openTool(tool.id)}
                  className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-200/90 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-xs transition-all hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-700 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-200 dark:hover:border-emerald-500/45 dark:hover:bg-emerald-500/10 dark:hover:text-emerald-300"
                >
                  <span className={cn("h-1.5 w-1.5 rounded-full", dotCls)} aria-hidden />
                  <span className="whitespace-nowrap">{tool.name}</span>
                  <ArrowUpRight className="h-3 w-3 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-500" />
                </button>
              );
            })}
            <span className="inline-flex shrink-0 items-center gap-1.5 px-2 text-[11px] font-semibold uppercase tracking-wider text-emerald-600/80 dark:text-emerald-400/70">
              <Sparkles className="h-3 w-3" />
              Hover to pause
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
