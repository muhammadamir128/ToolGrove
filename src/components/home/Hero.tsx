"use client";

import { useState, type FormEvent } from "react";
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
  const { openSearch, openCategory } = useStore();

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      openSearch(query.trim());
    }
  };

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate -mt-[84px] border-b border-emerald-100 bg-emerald-50/60 pt-[84px] dark:border-emerald-950 dark:bg-emerald-950/30"
    >
      <HeroBackground />
      <div className="mx-auto w-full max-w-[1720px] px-4 py-10 sm:px-6 xl:px-12">
        <div className="mx-auto max-w-5xl animate-in text-center duration-500 fade-in-0 slide-in-from-bottom-2">
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-1.5 text-sm font-medium text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300">
            <span aria-hidden className="h-2 w-2 rounded-full bg-emerald-500" />
            {totalToolCount} free online tools in one place
          </p>

          <h1
            id="hero-title"
            className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[4rem]"
          >
            Simplifying online
            <br />
            <span className="text-gradient-green">everyday tasks.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
            PDF conversion, calculators, finance, text processing, SEO, developer utilities and more.
            No signup required, instant access to everything.
          </p>

          <form
            role="search"
            onSubmit={handleSearch}
            className="mx-auto mt-8 flex max-w-2xl items-center gap-2 rounded-full border border-slate-200 bg-white p-2 shadow-float transition-colors focus-within:border-emerald-500 focus-within:ring-4 focus-within:ring-emerald-500/15 dark:border-emerald-800 dark:bg-emerald-950 dark:focus-within:border-emerald-500"
          >
            <Search aria-hidden className="ml-3 h-5 w-5 shrink-0 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search tools"
              placeholder={`Search ${totalToolCount} online tools...`}
              className="h-11 min-w-0 flex-1 bg-transparent px-1 text-base text-slate-900 outline-none placeholder:text-slate-500 focus-visible:outline-none dark:text-white dark:placeholder:text-slate-400"
            />
            <button
              type="submit"
              className="flex h-11 shrink-0 items-center gap-2 rounded-full bg-emerald-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 sm:px-7"
            >
              Search
              <ArrowRight aria-hidden className="hidden h-4 w-4 sm:block" />
            </button>
          </form>

          <ul aria-label="Popular categories" className="mx-auto mt-6 flex max-w-2xl flex-wrap items-center justify-center gap-2 xl:max-w-none">
            {QUICK_LINKS.map(({ id, label, icon: Icon }) => (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => openCategory(id)}
                  className="flex h-9 items-center gap-2 rounded-full border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:border-emerald-500 hover:text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950 dark:text-slate-200 dark:hover:border-emerald-500 dark:hover:text-emerald-300"
                >
                  <Icon aria-hidden className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <dl className="mx-auto mt-8 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 dark:border-emerald-900 dark:bg-emerald-900 md:grid-cols-4">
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
        </dl>
      </div>
    </section>
  );
}
