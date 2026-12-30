"use client";

import { useMemo, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Calculator,
  Clock,
  Code2,
  DollarSign,
  FileText,
  Flame,
  Globe,
  GraduationCap,
  HeartPulse,
  Image as ImageIcon,
  Repeat,
  ShieldCheck,
  Sparkles,
  Type,
  Wrench,
  Zap,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { allTools, getCategoryById } from "@/lib/tools-data";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Calculator,
  FileText,
  Repeat,
  Type,
  Globe,
  Code2,
  DollarSign,
  HeartPulse,
  GraduationCap,
  Sparkles,
  Clock,
  Image: ImageIcon,
  ShieldCheck,
  BarChart3,
  Wrench,
  Flame,
};

// Deterministic selection based on day of year so it's stable per day
function getDayOfYear(): number {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - start.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

export function ToolOfTheDay() {
  const { openTool } = useStore();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const cardScale = useTransform(scrollYProgress, [0, 0.35, 1], [0.96, 1, 0.985]);
  const cardY = useTransform(scrollYProgress, [0, 0.4, 1], [28, 0, -14]);

  const tool = useMemo(() => {
    return allTools[getDayOfYear() % allTools.length];
  }, []);

  const cat = getCategoryById(tool.categoryId);
  const Icon = iconMap[tool.iconName] || (cat ? iconMap[cat.iconName] : Wrench) || Wrench;
  const isCalorie = tool.toolType === "calorie-calculator";

  return (
    <section ref={sectionRef} className="relative mx-auto w-full max-w-[1720px] px-4 py-10 sm:px-6 lg:px-8 xl:px-12">
      <motion.div
        style={{ scale: cardScale, y: cardY }}
        className="relative overflow-hidden rounded-3xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50 via-teal-50/70 to-emerald-100/70 shadow-[0_12px_40px_-16px_rgba(16,185,129,0.25)] dark:border-emerald-500/20 dark:from-[#07261f] dark:via-[#0a362c] dark:to-[#071f24] dark:shadow-[0_18px_48px_-16px_rgba(0,0,0,0.65)]"
      >
        {/* Ambient lighting */}
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-emerald-400/25 blur-3xl dark:bg-emerald-400/20"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-teal-300/20 blur-3xl dark:bg-teal-500/15"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-grid-pattern-sm opacity-35 dark:opacity-20"
        />

        <div className="relative grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-12 lg:py-10">
          {/* Left: Badge + title + description + CTA */}
          <div className="lg:col-span-7">
            <div className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-500/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:border-amber-400/25 dark:bg-amber-400/10 dark:text-amber-300">
              <Zap className="h-3.5 w-3.5 fill-amber-500 text-amber-500 dark:fill-amber-300 dark:text-amber-300" />
              Featured Tool
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              {tool.name}
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-emerald-50/80 sm:text-base">
              {isCalorie
                ? "Calculate daily calorie needs based on age, gender, weight, height, and activity level — instant local results."
                : `${tool.description}. Fast, private, browser-based processing with zero sign-up required.`}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openTool(tool.id)}
                className="group inline-flex h-11 items-center gap-2 rounded-xl bg-emerald-600 px-6 text-sm font-semibold text-white shadow-[0_6px_20px_-6px_rgba(5,150,105,0.55)] transition-all hover:bg-emerald-500 hover:shadow-[0_10px_24px_-6px_rgba(5,150,105,0.65)] active:scale-95 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
              >
                Launch Tool
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              {cat && (
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200/80 bg-white/70 px-3 py-2 text-xs font-semibold text-emerald-800 backdrop-blur-sm dark:border-white/[0.1] dark:bg-white/[0.06] dark:text-emerald-100">
                  {cat.name}
                </span>
              )}
            </div>
          </div>

          {/* Right: Sleek glass preview card */}
          <div className="lg:col-span-5">
            <motion.button
              type="button"
              onClick={() => openTool(tool.id)}
              initial={{ opacity: 0, x: 20, scale: 0.98 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.12 }}
              whileHover={{ y: -4 }}
              className="group/card relative block w-full rounded-2xl border border-white/80 bg-white/85 p-5 text-left shadow-[0_14px_38px_-14px_rgba(15,23,42,0.18)] backdrop-blur-md transition-all hover:border-emerald-300 dark:border-white/[0.1] dark:bg-[#0d1d24]/85 dark:shadow-[0_18px_40px_-14px_rgba(0,0,0,0.55)] dark:hover:border-emerald-500/40 sm:p-6"
            >
              <div className="flex items-center justify-between gap-3">
                <div
                  className={cn(
                    "flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-md transition-transform duration-300 group-hover/card:scale-105",
                    cat?.color || "from-emerald-500 to-teal-500"
                  )}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:border-emerald-500/25 dark:bg-emerald-500/15 dark:text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Client-Side
                </span>
              </div>

              {isCalorie ? (
                <>
                  <p className="mt-4 text-xs font-medium text-slate-500 dark:text-slate-400">
                    Age 25 · Weight 70 kg · Moderate Activity
                  </p>
                  <div className="mt-3 rounded-xl border border-emerald-200/70 bg-emerald-50/70 px-4 py-3.5 dark:border-emerald-500/20 dark:bg-[#112a30]">
                    <p className="text-xl font-extrabold tracking-tight tabular-nums text-slate-900 dark:text-white sm:text-2xl">
                      2,150 kcal / day
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      Sample maintenance estimate
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <p className="mt-4 text-sm font-bold text-slate-900 dark:text-white">
                    {tool.name}
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-2.5">
                    <div className="rounded-xl border border-emerald-200/70 bg-emerald-50/70 px-3 py-2.5 dark:border-emerald-500/20 dark:bg-[#112a30]">
                      <p className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                        Instant Result
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                        Runs locally
                      </p>
                    </div>
                    <div className="rounded-xl border border-emerald-200/70 bg-emerald-50/70 px-3 py-2.5 dark:border-emerald-500/20 dark:bg-[#112a30]">
                      <p className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                        Free Forever
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                        No sign-up
                      </p>
                    </div>
                  </div>
                </>
              )}
            </motion.button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
