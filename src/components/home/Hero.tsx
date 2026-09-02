"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  CheckCircle2,
  Zap,
  ShieldCheck,
  TreePine,
  FileText,
  Calculator,
  Code2,
  Globe,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { totalToolCount } from "@/lib/tools-data";
import { cn } from "@/lib/utils";
import { AnimatedCounter } from "@/components/common/AnimatedCounter";

const heroTags = [
  "Calculators",
  "Convert from PDF",
  "Convert to PDF",
  "PDF Editing",
  "Finance",
  "Web & SEO",
  "Developer Tools",
  "Text Tools",
];

const floatingCards = [
  {
    title: "PDF Tools",
    subtitle: "Convert, edit & manage",
    icon: FileText,
    color: "from-rose-500 to-pink-500",
    position: "top-8 -left-4 sm:left-4",
    delay: 0,
    animation: "animate-float-slow",
  },
  {
    title: "Calculators",
    subtitle: "Math & everyday calc",
    icon: Calculator,
    color: "from-emerald-500 to-teal-500",
    position: "top-20 -right-2 sm:right-8",
    delay: 0.2,
    animation: "animate-float-medium",
  },
  {
    title: "Developer Tools",
    subtitle: "Code & utility tools",
    icon: Code2,
    color: "from-indigo-500 to-blue-600",
    position: "bottom-24 -left-2 sm:left-12",
    delay: 0.4,
    animation: "animate-float-fast",
  },
  {
    title: "Web & SEO",
    subtitle: "Website utilities",
    icon: Globe,
    color: "from-amber-500 to-orange-500",
    position: "bottom-12 -right-2 sm:right-4",
    delay: 0.6,
    animation: "animate-float-slow",
  },
];

export function Hero() {
  const [query, setQuery] = useState("");
  const { setView, setSearchQuery, openCategory } = useStore();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setSearchQuery(query);
      setView("search");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50/50 via-white to-white dark:from-emerald-950/20 dark:via-slate-950 dark:to-slate-950">
      {/* Grid background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60" />
      {/* Decorative blobs */}
      <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-emerald-300/20 blur-3xl animate-blob" />
      <div className="absolute top-40 -right-24 h-96 w-96 rounded-full bg-teal-300/20 blur-3xl animate-blob animation-delay-2000" />
      <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-emerald-200/20 blur-3xl animate-blob animation-delay-4000" />

      <div className="relative mx-auto w-full max-w-[1720px] px-4 py-16 sm:px-6 sm:py-20 lg:py-28 xl:px-12">
        <div className="relative mx-auto max-w-5xl text-center">
          {/* Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 flex flex-wrap items-center justify-center gap-2"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-4 py-1.5 text-sm font-medium text-emerald-700 shadow-sm backdrop-blur dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <CheckCircle2 className="h-4 w-4" />
              {totalToolCount}+ Online Tools in One Place
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50/80 px-4 py-1.5 text-sm font-semibold text-teal-700 shadow-sm backdrop-blur dark:border-teal-800 dark:bg-teal-950/50 dark:text-teal-300">
              <Zap className="h-4 w-4 text-teal-600 dark:text-teal-400" />
              100% Free Forever • Instant Access ⚡
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl"
          >
            Simplifying online
            <br />
            <span className="text-gradient-green">everyday tasks.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-base text-slate-600 dark:text-slate-400 sm:text-lg"
          >
            Access {totalToolCount}+ free online tools for PDF conversion, calculators,
            finance, text processing, SEO, developer utilities and more. No signup
            required, instant access to everything.
          </motion.p>

          {/* Search bar */}
          <motion.form
            onSubmit={handleSearch}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mx-auto mt-8 flex max-w-2xl items-center gap-2 rounded-full border border-slate-200 bg-white p-2 shadow-float dark:border-slate-700 dark:bg-slate-900"
          >
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 1000+ online tools..."
                className="w-full bg-transparent py-2.5 pl-12 pr-4 text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
              />
            </div>
            <button
              type="submit"
              className="flex items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/30 transition-all hover:shadow-xl hover:shadow-emerald-500/40 active:scale-95"
            >
              Search
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.form>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-600 dark:text-slate-400"
          >
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              Free online tools
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              No signup required
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              Instant access
            </span>
          </motion.div>

          {/* Tags */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-2"
          >
            {heroTags.map((tag) => (
              <button
                key={tag}
                onClick={() => {
                  const map: Record<string, string> = {
                    "Calculators": "calculators",
                    "Convert from PDF": "pdf-tools",
                    "Convert to PDF": "pdf-tools",
                    "PDF Editing": "pdf-tools",
                    "Finance": "finance-tools",
                    "Web & SEO": "web-seo-tools",
                    "Developer Tools": "developer-tools",
                    "Text Tools": "text-tools",
                  };
                  openCategory(map[tag] || "calculators");
                }}
                className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-medium text-slate-700 shadow-sm transition-all hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-emerald-700 dark:hover:bg-emerald-950/50"
              >
                {tag}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-6 sm:gap-12"
        >
          <StatItem icon={TreePine} numericValue={totalToolCount} suffix="+" label="Tools Available" />
          <div className="h-10 w-px bg-slate-200 dark:bg-slate-700" />
          <StatItem icon={Zap} value="Instant" label="Access" />
          <div className="h-10 w-px bg-slate-200 dark:bg-slate-700" />
          <StatItem icon={ShieldCheck} numericValue={100} suffix="%" label="Secure & Private" />
          <div className="h-10 w-px bg-slate-200 dark:bg-slate-700" />
          <StatItem icon={Sparkles} numericValue={15} label="Categories" />
        </motion.div>
      </div>
    </section>
  );
}

function StatItem({
  icon: Icon,
  value,
  numericValue,
  suffix,
  label,
}: {
  icon: React.ComponentType<{ className?: string }>;
  value?: string;
  numericValue?: number;
  suffix?: string;
  label: string;
}) {
  return (
    <div className="flex flex-col items-center gap-1 text-center">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400">
        <Icon className="h-5 w-5" />
      </div>
      <div className="text-lg font-bold text-slate-900 dark:text-white">
        {numericValue !== undefined ? (
          <AnimatedCounter value={numericValue} suffix={suffix} duration={1800} />
        ) : (
          value
        )}
      </div>
      <div className="text-xs text-slate-500 dark:text-slate-400">{label}</div>
    </div>
  );
}
