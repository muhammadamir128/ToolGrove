"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Calculator,
  Code2,
  DollarSign,
  FileText,
  Globe,
  Repeat,
  Search,
  ShieldCheck,
  Sparkles,
  Type,
  Wrench,
  Zap,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { categories, totalToolCount } from "@/lib/tools-data";
import { AnimatedCounter } from "@/components/common/AnimatedCounter";
import { HeroBackground } from "@/components/home/HeroBackground";

const ROTATING_PHRASES = [
  "everyday tasks.",
  "PDF workflows.",
  "quick calculations.",
  "developer chores.",
  "text & SEO work.",
];

const QUICK_LINKS = [
  { id: "pdf-tools", label: "PDF Tools", icon: FileText },
  { id: "calculators", label: "Calculators", icon: Calculator },
  { id: "converters", label: "Converters", icon: Repeat },
  { id: "text-tools", label: "Text Tools", icon: Type },
  { id: "developer-tools", label: "Developer Tools", icon: Code2 },
  { id: "web-seo-tools", label: "Web & SEO", icon: Globe },
  { id: "finance-tools", label: "Finance", icon: DollarSign },
];

const STATS = [
  { icon: Wrench, value: totalToolCount, suffix: "+", label: "Tools available" },
  { icon: Sparkles, value: categories.length, label: "Categories" },
  { icon: ShieldCheck, value: 100, suffix: "%", label: "Secure & private" },
  { icon: Zap, text: "Instant", label: "Access, no sign-up" },
];

export function Hero() {
  const [query, setQuery] = useState("");
  const [phraseIdx, setPhraseIdx] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const { openSearch, openCategory } = useStore();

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

            {/* Clean vertical masked slot with razor-thin glowing underline draw */}
            <span className="relative inline-flex h-[1.24em] items-center justify-center overflow-hidden px-1 align-bottom">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={ROTATING_PHRASES[phraseIdx]}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
                  className="relative inline-block pb-1.5"
                >
                  <span className="inline-block bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-600 bg-clip-text text-transparent animate-gradient-text dark:from-emerald-300 dark:via-teal-300 dark:to-emerald-400">
                    {ROTATING_PHRASES[phraseIdx]}
                  </span>

                  {/* Sleek single-stroke underline reveal */}
                  <svg
                    aria-hidden
                    viewBox="0 0 360 12"
                    fill="none"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-2.5 w-full overflow-visible"
                  >
                    <defs>
                      <linearGradient id="hero-underline-clean" x1="0" y1="0" x2="360" y2="0" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#10b981" stopOpacity="0.15" />
                        <stop offset="50%" stopColor="#34d399" stopOpacity="0.95" />
                        <stop offset="100%" stopColor="#2dd4bf" stopOpacity="0.25" />
                      </linearGradient>
                    </defs>
                    <motion.path
                      d="M2 8 Q180 1 358 8"
                      stroke="url(#hero-underline-clean)"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.95, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </svg>
                </motion.span>
              </AnimatePresence>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300/85 sm:text-lg"
          >
            PDF conversion, calculators, finance, text processing, SEO, developer utilities and more.
            No signup required, instant access to everything.
          </motion.p>

          <motion.form
            role="search"
            onSubmit={handleSearch}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.24 }}
            className="mx-auto mt-8 flex max-w-2xl items-center gap-2 rounded-full border border-slate-200 bg-white p-2 shadow-float transition-colors focus-within:border-emerald-500 focus-within:ring-4 focus-within:ring-emerald-500/15 dark:border-emerald-800 dark:bg-emerald-950 dark:focus-within:border-emerald-500"
          >
            <Search aria-hidden className="ml-3 h-5 w-5 shrink-0 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search tools"
              placeholder="Search tools"
              className="h-11 min-w-0 flex-1 bg-transparent px-1 text-base text-slate-900 outline-none placeholder:text-slate-500 focus-visible:outline-none dark:text-white dark:placeholder:text-slate-400"
            />
            <button
              type="submit"
              aria-label="Search tools"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-700 text-white transition-transform hover:scale-105 hover:bg-emerald-800 active:scale-95"
            >
              <ArrowRight aria-hidden className="h-4 w-4" />
            </button>
          </motion.form>

          <motion.ul
            aria-label="Popular categories"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.32 }}
            className="mx-auto mt-6 flex max-w-2xl flex-wrap items-center justify-center gap-2 xl:max-w-none"
          >
            {QUICK_LINKS.map(({ id, label, icon: Icon }) => (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => openCategory(id)}
                  className="flex h-9 items-center gap-2 rounded-full border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition-all hover:-translate-y-0.5 hover:border-emerald-500 hover:text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950 dark:text-slate-200 dark:hover:border-emerald-500 dark:hover:text-emerald-300"
                >
                  <Icon aria-hidden className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  {label}
                </button>
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.dl
          style={{ y: statsY }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mx-auto mt-8 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 dark:border-emerald-900 dark:bg-emerald-900 md:grid-cols-4"
        >
          {STATS.map(({ icon: Icon, value, suffix, text, label }) => (
            <div key={label} className="flex items-center justify-center gap-3 bg-white px-3 py-4 dark:bg-emerald-950">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300">
                <Icon aria-hidden className="h-5 w-5" />
              </span>
              {/* Reversed so the number reads first while the term stays first in the markup. */}
              <div className="flex min-w-0 flex-col-reverse">
                <dt className="text-xs text-slate-500 dark:text-slate-400">{label}</dt>
                <dd className="text-lg font-bold tabular-nums text-slate-900 dark:text-white">
                  {value === undefined ? text : <AnimatedCounter value={value} suffix={suffix} duration={1200} />}
                </dd>
              </div>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
