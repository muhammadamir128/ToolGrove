"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Calculator,
  ChevronRight,
  Clock,
  Code2,
  DollarSign,
  FileText,
  Globe,
  GraduationCap,
  HeartPulse,
  Image as ImageIcon,
  Repeat,
  ShieldCheck,
  Sparkles,
  Type,
  Wrench,
} from "lucide-react";
import { categories, getToolsByCategory, type Category } from "@/lib/tools-data";
import { useStore } from "@/lib/store";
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
};

interface FeaturedConfig {
  spanClass: string;
  description: string;
  tags: string[];
  surfaceClass: string;
  borderHoverClass: string;
  tagClass: string;
  ctaClass: string;
  glowClass: string;
  artwork: React.ReactNode;
}

const FEATURED_CONFIG: Record<string, FeaturedConfig> = {
  calculators: {
    spanClass: "sm:col-span-2 lg:col-span-5",
    description: "Everyday arithmetic & advanced calculation tools",
    tags: ["Basic Calc", "Scientific", "Percentage", "Compound Interest", "EMI Calc"],
    surfaceClass:
      "bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/80 dark:from-emerald-950/45 dark:via-slate-900 dark:to-teal-950/35",
    borderHoverClass: "hover:border-emerald-400/90 dark:hover:border-emerald-500/60",
    tagClass:
      "border-emerald-200/80 bg-white/85 text-slate-700 group-hover:border-emerald-300/90 dark:border-emerald-800/60 dark:bg-slate-900/75 dark:text-slate-200",
    ctaClass: "text-emerald-900 group-hover:text-emerald-700 dark:text-emerald-300 dark:group-hover:text-emerald-200",
    glowClass: "bg-emerald-300/30 dark:bg-emerald-500/20",
    artwork: (
      <svg
        aria-hidden
        viewBox="0 0 220 140"
        fill="none"
        className="pointer-events-none absolute -right-2 -top-2 h-full w-48 opacity-85 transition-transform duration-500 group-hover:scale-105 sm:w-56"
      >
        <defs>
          <linearGradient id="calc-curve-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgb(16 185 129)" stopOpacity="0.22" />
            <stop offset="100%" stopColor="rgb(16 185 129)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M12 126 C55 124, 68 78, 112 72 C152 66, 178 44, 218 8 L218 140 L12 140 Z"
          fill="url(#calc-curve-fill)"
        />
        <path
          d="M12 126 C55 124, 68 78, 112 72 C152 66, 178 44, 218 8"
          stroke="rgb(16 185 129)"
          strokeOpacity="0.55"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  "pdf-tools": {
    spanClass: "sm:col-span-2 lg:col-span-5",
    description: "Convert, edit, merge & manage PDFs",
    tags: ["Image to PDF", "PDF Merger", "PDF Splitter", "PDF Watermark"],
    surfaceClass:
      "bg-gradient-to-br from-rose-50/85 via-white to-pink-50/80 dark:from-rose-950/40 dark:via-slate-900 dark:to-pink-950/30",
    borderHoverClass: "hover:border-rose-400/90 dark:hover:border-rose-500/60",
    tagClass:
      "border-rose-200/80 bg-white/85 text-slate-700 group-hover:border-rose-300/90 dark:border-rose-800/60 dark:bg-slate-900/75 dark:text-slate-200",
    ctaClass: "text-rose-950 group-hover:text-rose-700 dark:text-rose-300 dark:group-hover:text-rose-200",
    glowClass: "bg-rose-300/30 dark:bg-rose-500/20",
    artwork: (
      <svg
        aria-hidden
        viewBox="0 0 180 150"
        fill="none"
        className="pointer-events-none absolute -bottom-3 right-0 h-full w-40 opacity-90 transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-2 sm:w-44"
      >
        <rect
          x="48"
          y="10"
          width="88"
          height="112"
          rx="12"
          transform="rotate(-8 48 10)"
          fill="rgb(244 63 94)"
          fillOpacity="0.10"
          stroke="rgb(244 63 94)"
          strokeOpacity="0.22"
          strokeWidth="2.5"
        />
        <rect
          x="74"
          y="22"
          width="90"
          height="114"
          rx="12"
          transform="rotate(4 74 22)"
          fill="rgb(244 63 94)"
          fillOpacity="0.14"
          stroke="rgb(244 63 94)"
          strokeOpacity="0.30"
          strokeWidth="2.5"
        />
        <path
          d="M95 56 H142 M95 72 H136 M95 88 H128"
          stroke="rgb(244 63 94)"
          strokeOpacity="0.32"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  converters: {
    spanClass: "sm:col-span-2 lg:col-span-4",
    description: "File, image & unit conversion utilities",
    tags: ["PNG to JPG", "JSON to CSV", "Base64", "Color Code"],
    surfaceClass:
      "bg-gradient-to-br from-violet-50/85 via-white to-emerald-50/60 dark:from-violet-950/40 dark:via-slate-900 dark:to-emerald-950/30",
    borderHoverClass: "hover:border-violet-400/90 dark:hover:border-violet-500/60",
    tagClass:
      "border-violet-200/80 bg-white/85 text-slate-700 group-hover:border-violet-300/90 dark:border-violet-800/60 dark:bg-slate-900/75 dark:text-slate-200",
    ctaClass: "text-violet-950 group-hover:text-violet-700 dark:text-violet-300 dark:group-hover:text-violet-200",
    glowClass: "bg-violet-300/30 dark:bg-violet-500/20",
    artwork: (
      <svg
        aria-hidden
        viewBox="0 0 180 140"
        fill="none"
        className="pointer-events-none absolute -top-2 right-1 h-full w-40 opacity-85 transition-transform duration-500 group-hover:scale-105"
      >
        <path
          d="M36 46 H134 M110 22 L134 46 L110 70"
          stroke="rgb(139 92 246)"
          strokeOpacity="0.36"
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M144 96 H46 M70 72 L46 96 L70 120"
          stroke="rgb(139 92 246)"
          strokeOpacity="0.28"
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  "developer-tools": {
    spanClass: "sm:col-span-2 lg:col-span-4",
    description: "Code utilities, formatting & dev helpers",
    tags: ["JSON Formatter", "Regex Tester", "JWT Decoder", "MD5 Hash"],
    surfaceClass:
      "bg-gradient-to-br from-indigo-50/85 via-white to-sky-50/75 dark:from-indigo-950/45 dark:via-slate-900 dark:to-sky-950/35",
    borderHoverClass: "hover:border-indigo-400/90 dark:hover:border-indigo-500/60",
    tagClass:
      "border-indigo-200/80 bg-white/85 text-slate-700 group-hover:border-indigo-300/90 dark:border-indigo-800/60 dark:bg-slate-900/75 dark:text-slate-200",
    ctaClass: "text-indigo-950 group-hover:text-indigo-700 dark:text-indigo-300 dark:group-hover:text-indigo-200",
    glowClass: "bg-indigo-300/30 dark:bg-indigo-500/20",
    artwork: (
      <svg
        aria-hidden
        viewBox="0 0 180 130"
        fill="none"
        className="pointer-events-none absolute right-2 top-1 h-full w-40 opacity-85 transition-transform duration-500 group-hover:scale-105"
      >
        <path
          d="M58 34 L22 65 L58 96"
          stroke="rgb(79 70 229)"
          strokeOpacity="0.30"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M122 34 L158 65 L122 96"
          stroke="rgb(79 70 229)"
          strokeOpacity="0.30"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M100 24 L80 106"
          stroke="rgb(59 130 246)"
          strokeOpacity="0.34"
          strokeWidth="9"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
};

// Balanced 10-column bento order: Row 1 (5+5), Row 2 (5×2), Row 3 (4+4+2), Row 4 (5×2).
const BENTO_ORDER = [
  "calculators",
  "pdf-tools",
  "text-tools",
  "web-seo-tools",
  "finance-tools",
  "health-tools",
  "education-tools",
  "converters",
  "developer-tools",
  "date-time-tools",
  "generators",
  "image-tools",
  "security-tools",
  "data-tools",
  "misc-tools",
];

function orderedCategories(): Category[] {
  const byId = new Map(categories.map((cat) => [cat.id, cat]));
  const ordered = BENTO_ORDER.flatMap((id) => byId.get(id) ?? []);
  const seen = new Set(ordered.map((c) => c.id));
  const extras = categories.filter((c) => !seen.has(c.id));
  return [...ordered, ...extras];
}

export function CategoriesGrid() {
  const { openCategory } = useStore();
  const items = orderedCategories();

  return (
    <section
      id="categories-section"
      className="relative mx-auto w-full max-w-[1720px] px-4 py-14 sm:px-6 sm:py-18 lg:px-8 xl:px-12"
    >
      {/* Section header */}
      <div className="mb-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-400"
        >
          <Wrench className="h-3.5 w-3.5" />
          EXPLORE
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl"
        >
          Explore Tool Categories
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.14 }}
          className="mx-auto mt-3 max-w-2xl text-slate-600 dark:text-slate-400"
        >
          Browse our comprehensive collection of tools organized into {categories.length} categories
        </motion.p>
      </div>

      {/* Bento Categories Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-10">
        {items.map((cat, idx) => {
          const Icon = iconMap[cat.iconName] || Wrench;
          const toolCount = getToolsByCategory(cat.id).length;
          const featured = FEATURED_CONFIG[cat.id];

          if (featured) {
            return (
              <motion.button
                key={cat.id}
                type="button"
                initial={{ opacity: 0, y: 20, scale: 0.985 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.35, delay: Math.min((idx % 5) * 0.04, 0.16) }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => openCategory(cat.id)}
                className={cn(
                  "group relative flex min-h-[168px] flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/85 p-5 text-left shadow-[0_2px_12px_-4px_rgba(15,23,42,0.06)] transition-all duration-300 hover:shadow-[0_14px_34px_-12px_rgba(15,23,42,0.14)] sm:p-6 dark:border-slate-800 dark:shadow-[0_4px_20px_-8px_rgba(0,0,0,0.45)]",
                  featured.spanClass,
                  featured.surfaceClass,
                  featured.borderHoverClass
                )}
              >
                {/* Ambient glow blob */}
                <div
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full blur-3xl transition-opacity duration-300 group-hover:opacity-100",
                    featured.glowClass
                  )}
                />

                {/* Decorative vector artwork */}
                {featured.artwork}

                {/* Top content: icon + title + subtitle */}
                <div className="relative flex items-start gap-4 pr-12 sm:pr-20">
                  <div
                    className={cn(
                      "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-md transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3 sm:h-13 sm:w-13",
                      cat.color
                    )}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white sm:text-xl">
                      {cat.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300 sm:text-sm">
                      {featured.description}{" "}
                      <span className="text-slate-400 dark:text-slate-500">•</span>{" "}
                      <span className="whitespace-nowrap font-medium tabular-nums text-slate-700 dark:text-slate-200">
                        {toolCount} tools
                      </span>
                    </p>
                  </div>
                </div>

                {/* Bottom bar: tool preview pills + Explore link */}
                <div className="relative mt-5 flex flex-wrap items-center justify-between gap-x-3 gap-y-2.5">
                  <div className="flex min-w-0 flex-wrap items-center gap-1.5">
                    {featured.tags.map((tag) => (
                      <span
                        key={tag}
                        className={cn(
                          "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium backdrop-blur-sm transition-colors",
                          featured.tagClass
                        )}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span
                    className={cn(
                      "inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-bold transition-colors sm:text-[13px]",
                      featured.ctaClass
                    )}
                  >
                    <span>Explore {toolCount} Tools</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </div>
              </motion.button>
            );
          }

          return (
            <motion.button
              key={cat.id}
              type="button"
              initial={{ opacity: 0, y: 20, scale: 0.985 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.35, delay: Math.min((idx % 5) * 0.04, 0.16) }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => openCategory(cat.id)}
              className="group relative flex h-full min-h-[136px] flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-4 text-left shadow-[0_1px_4px_rgba(15,23,42,0.04)] transition-all duration-300 hover:border-emerald-400/80 hover:shadow-[0_12px_28px_-12px_rgba(16,185,129,0.2)] sm:col-span-1 lg:col-span-2 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-500/50 dark:hover:shadow-[0_12px_28px_-12px_rgba(0,0,0,0.6)]"
            >
              {/* Soft hover tint */}
              <div
                aria-hidden
                className={cn(
                  "pointer-events-none absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-300 group-hover:opacity-[0.06]",
                  cat.color
                )}
              />

              <div className="relative flex items-start gap-2.5 xl:gap-3">
                <div
                  className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3 xl:h-11 xl:w-11",
                    cat.color
                  )}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-1">
                    <h3 className="text-[13px] font-bold leading-snug text-slate-900 transition-colors group-hover:text-emerald-700 xl:text-[14px] dark:text-white dark:group-hover:text-emerald-400">
                      {cat.name}
                    </h3>
                    <ChevronRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-emerald-600 dark:text-slate-500 dark:group-hover:text-emerald-400" />
                  </div>
                  <p className="mt-0.5 line-clamp-2 text-[11px] leading-relaxed text-slate-500 xl:text-xs dark:text-slate-400">
                    {cat.description}
                  </p>
                </div>
              </div>

              <div className="relative mt-3 flex items-center justify-between pt-1">
                <span className="inline-flex items-center rounded-md border border-slate-200/80 bg-slate-50 px-2 py-0.5 text-[11px] font-medium tabular-nums text-slate-600 transition-colors group-hover:border-emerald-200 group-hover:bg-emerald-50 group-hover:text-emerald-700 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-300 dark:group-hover:border-emerald-800 dark:group-hover:bg-emerald-950/60 dark:group-hover:text-emerald-300">
                  {toolCount} tools
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
