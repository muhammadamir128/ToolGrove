"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Search,
  ShieldCheck,
  Wrench,
  Zap,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { categories, totalToolCount } from "@/lib/tools-data";
import { AnimatedCounter } from "@/components/common/AnimatedCounter";
import { HeroBackground } from "@/components/home/HeroBackground";
import { HeroWorkflowGraph } from "@/components/home/HeroWorkflowGraph";

const ROTATING_PHRASES = [
  "everyday tasks.",
  "PDF workflows.",
  "quick calculations.",
  "developer chores.",
  "text & SEO work.",
];

const POPULAR_CHIPS = [
  { label: "Merge PDF", toolId: "pdf-tools-pdf-merger" },
  { label: "JSON Validator", toolId: "developer-tools-json-validator" },
  { label: "Base64 Decode", toolId: "security-tools-base64-decode" },
  { label: "Compound Interest", toolId: "calculators-compound-interest-calculator" },
  { label: "Word Counter", toolId: "text-tools-word-counter" },
];

const STATS = [
  {
    icon: Wrench,
    value: totalToolCount,
    titleSuffix: "+ Tools",
    label: `Across ${categories.length} categories`,
  },
  {
    icon: Zap,
    title: "< 10ms Latency",
    label: "Instant, zero-wait execution",
  },
  {
    icon: ShieldCheck,
    title: "100% Client-Side",
    label: "Data never leaves your browser",
  },
  {
    icon: BadgeCheck,
    title: "Always Free",
    label: "No signup, no limits, no fees",
  },
];

export function Hero() {
  const [query, setQuery] = useState("");
  const [phraseIdx, setPhraseIdx] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const { openSearch, openTool } = useStore();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Subtle GPU-accelerated scroll parallax on the hero block.
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.45]);
  const statsY = useTransform(scrollYProgress, [0, 1], [0, 20]);

  useEffect(() => {
    const id = setInterval(() => {
      setPhraseIdx((idx) => (idx + 1) % ROTATING_PHRASES.length);
    }, 4600);
    return () => clearInterval(id);
  }, []);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      openSearch(query.trim());
    }
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative isolate -mt-[84px] overflow-hidden border-b border-emerald-100 bg-emerald-50/60 pt-[84px] dark:border-emerald-950 dark:bg-emerald-950/30"
    >
      <HeroBackground />
      <div className="mx-auto w-full max-w-[1720px] px-4 py-10 sm:px-6 xl:px-12">
        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="mx-auto max-w-5xl text-center"
        >
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-1.5 text-sm font-medium text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300"
          >
            <span aria-hidden className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {totalToolCount} free online tools in one place
          </motion.p>

          <h1
            id="hero-title"
            className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[4.15rem]"
          >
            {/* Calm, confident word-by-word masked entrance */}
            <span className="inline-flex flex-wrap items-center justify-center gap-x-[0.26em]">
              {["Simplifying", "online"].map((word, i) => (
                <span key={word} className="inline-block overflow-hidden pb-1">
                  <motion.span
                    initial={{ y: "105%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{
                      duration: 0.95,
                      delay: 0.12 + i * 0.18,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block bg-gradient-to-b from-slate-950 via-slate-900 to-slate-700 bg-clip-text text-transparent dark:from-white dark:via-white dark:to-emerald-100/80"
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </span>

            <br />

            {/* Clean right-to-left slow slide inside mask with matching underline draw */}
            <span className="relative inline-flex h-[1.26em] items-center justify-center overflow-hidden px-3 align-bottom">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={ROTATING_PHRASES[phraseIdx]}
                  initial={{ x: 64, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -64, opacity: 0 }}
                  transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                  className="relative inline-block pb-1.5"
                >
                  <span className="inline-block bg-gradient-to-r from-emerald-800 via-teal-700 to-emerald-700 bg-clip-text text-transparent animate-gradient-text dark:from-emerald-300 dark:via-teal-300 dark:to-emerald-400">
                    {ROTATING_PHRASES[phraseIdx]}
                  </span>

                  {/* Sleek single-stroke underline reveal (sweeps right -> left) */}
                  <svg
                    aria-hidden
                    viewBox="0 0 360 12"
                    fill="none"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-2.5 w-full overflow-visible"
                  >
                    <defs>
                      <linearGradient id="hero-underline-clean" x1="360" y1="0" x2="0" y2="0" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#10b981" stopOpacity="0.15" />
                        <stop offset="50%" stopColor="#34d399" stopOpacity="0.95" />
                        <stop offset="100%" stopColor="#2dd4bf" stopOpacity="0.25" />
                      </linearGradient>
                    </defs>
                    <motion.path
                      d="M358 8 Q180 1 2 8"
                      stroke="url(#hero-underline-clean)"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 1.05, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </svg>
                </motion.span>
              </AnimatePresence>
            </span>
          </h1>

          <HeroWorkflowGraph />

          <motion.form
            role="search"
            onSubmit={handleSearch}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.24 }}
            className="mx-auto mt-7 flex max-w-[880px] items-center gap-2 rounded-xl border border-slate-200/90 bg-white/95 p-1.5 shadow-[0_12px_34px_-14px_rgba(15,23,42,0.14)] backdrop-blur-md transition-all focus-within:border-emerald-500 focus-within:ring-4 focus-within:ring-emerald-500/15 dark:border-emerald-400/20 dark:bg-[#081d18]/90 dark:shadow-[0_16px_42px_-16px_rgba(0,0,0,0.68)] dark:focus-within:border-emerald-400/55"
          >
            <Search
              aria-hidden
              className="ml-2.5 h-4.5 w-4.5 shrink-0 text-slate-400 dark:text-emerald-200/55"
            />
            <input
              id="hero-search-input"
              name="q"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search tools"
              placeholder={`Search ${totalToolCount}+ free online tools... (e.g., PDF to Word, JSON Formatter, EMI Calculator)`}
              className="h-10 min-w-0 flex-1 bg-transparent px-1 text-[13px] text-slate-900 outline-none placeholder:text-slate-500 focus-visible:outline-none sm:text-[13.5px] dark:text-white dark:placeholder:text-emerald-100/45"
            />
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(
                  new KeyboardEvent("keydown", { key: "k", ctrlKey: true, bubbles: true })
                )
              }
              title="Open quick command palette (Ctrl+K)"
              className="hidden shrink-0 items-center rounded-md border border-slate-200/90 bg-slate-100/80 px-2 py-1 font-mono text-[11px] font-medium leading-none text-slate-500 transition-colors hover:border-emerald-400/50 hover:text-emerald-700 sm:inline-flex dark:border-white/[0.1] dark:bg-white/[0.06] dark:text-emerald-100/60 dark:hover:border-emerald-400/40 dark:hover:text-emerald-200"
            >
              ⌘ K
            </button>
            <button
              type="submit"
              aria-label="Search Tools"
              className="group inline-flex h-10 shrink-0 items-center gap-1.5 rounded-lg bg-gradient-to-r from-emerald-700 to-teal-700 px-4 text-xs font-semibold text-emerald-50 shadow-[0_6px_18px_-4px_rgba(14,107,80,0.45)] transition-all hover:from-emerald-600 hover:to-teal-600 active:scale-95 sm:px-5 sm:text-[13px] dark:from-emerald-400 dark:to-teal-400 dark:text-[#04211a] dark:hover:from-emerald-300 dark:hover:to-teal-300"
            >
              <span>Search Tools</span>
              <ArrowRight
                aria-hidden
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
              />
            </button>
          </motion.form>

          {/* Popular Quick-Launch Chips */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.32 }}
            className="mx-auto mt-3.5 flex max-w-[780px] flex-wrap items-center justify-center gap-2"
          >
            <span className="text-[11.5px] font-medium text-slate-500 dark:text-emerald-100/50">
              Popular:
            </span>
            {POPULAR_CHIPS.map((chip) => (
              <button
                key={chip.toolId}
                type="button"
                onClick={() => openTool(chip.toolId)}
                className="rounded-full border border-slate-200/90 bg-white/80 px-3 py-1 text-[11px] font-medium text-slate-600 transition-all hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-700 active:scale-95 dark:border-emerald-400/20 dark:bg-[#09201a]/78 dark:text-emerald-100/75 dark:hover:border-emerald-400/50 dark:hover:bg-emerald-500/15 dark:hover:text-emerald-200"
              >
                {chip.label}
              </button>
            ))}
          </motion.div>
        </motion.div>

        <motion.dl
          style={{ y: statsY }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mx-auto mt-7 grid max-w-[1080px] grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {STATS.map(({ icon: Icon, value, title, titleSuffix, label }) => (
            <div
              key={label}
              className="group flex items-center gap-3 rounded-xl border border-slate-200/90 bg-white/90 px-3.5 py-3.5 shadow-[0_6px_20px_-10px_rgba(15,23,42,0.08)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-400/55 dark:border-emerald-400/16 dark:bg-[#071c17]/82 dark:shadow-[0_10px_28px_-14px_rgba(0,0,0,0.65)] dark:hover:border-emerald-400/40 dark:hover:bg-[#0a261f]/90"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 transition-transform duration-300 group-hover:scale-105 dark:bg-emerald-500/12 dark:text-emerald-300 dark:ring-1 dark:ring-emerald-400/20">
                <Icon aria-hidden className="h-5 w-5" />
              </span>
              {/* Reversed so the bold heading reads first while the term stays first in markup. */}
              <div className="flex min-w-0 flex-col-reverse text-left">
                <dt className="text-[11px] leading-snug text-slate-500 dark:text-emerald-100/55">
                  {label}
                </dt>
                <dd className="text-[14.5px] font-bold leading-tight tracking-tight text-slate-900 dark:text-white">
                  {value === undefined ? (
                    title
                  ) : (
                    <AnimatedCounter value={value} suffix={titleSuffix} duration={1200} />
                  )}
                </dd>
              </div>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
