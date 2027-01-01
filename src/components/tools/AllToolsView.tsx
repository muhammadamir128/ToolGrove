"use client";

import { useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Calculator,
  Check,
  ChevronDown,
  ChevronLeft,
  Clock,
  Code2,
  DollarSign,
  FileText,
  Globe,
  GraduationCap,
  HeartPulse,
  Image as ImageIcon,
  LayoutGrid,
  List,
  Repeat,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Type,
  Wrench,
  X,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ToolCard } from "@/components/tools/ToolCard";
import { allTools, categories, totalToolCount } from "@/lib/tools-data";
import { cn } from "@/lib/utils";

type SortType = "popular" | "az" | "za";

const PAGE_SIZE = 20;

function getPageItems(current: number, total: number): Array<number | "ellipsis"> {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const items: Array<number | "ellipsis"> = [1];
  if (current <= 4) {
    items.push(2, 3, 4, 5, "ellipsis", total);
  } else if (current >= total - 3) {
    items.push("ellipsis", total - 4, total - 3, total - 2, total - 1, total);
  } else {
    items.push("ellipsis", current - 1, current, current + 1, "ellipsis", total);
  }
  return items;
}

const sortLabels: Record<SortType, string> = {
  popular: "Popular",
  az: "Name (A–Z)",
  za: "Name (Z–A)",
};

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

export function AllToolsView() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [popularOnly, setPopularOnly] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sort, setSort] = useState<SortType>("popular");
  const [page, setPage] = useState(1);
  const resultsRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = allTools.filter((tool) => {
      if (selectedCategory !== "all" && tool.categoryId !== selectedCategory) return false;
      if (popularOnly && !tool.popular) return false;
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.categoryId.toLowerCase().includes(q)
      );
    });
    if (sort === "popular") {
      return [...list].sort((a, b) => Number(Boolean(b.popular)) - Number(Boolean(a.popular)));
    }
    if (sort === "az") return [...list].sort((a, b) => a.name.localeCompare(b.name));
    return [...list].sort((a, b) => b.name.localeCompare(a.name));
  }, [search, selectedCategory, popularOnly, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const endIndex = Math.min(startIndex + PAGE_SIZE, filtered.length);
  const paginated = useMemo(
    () => filtered.slice(startIndex, endIndex),
    [filtered, startIndex, endIndex]
  );
  const pageItems = useMemo(() => getPageItems(safePage, totalPages), [safePage, totalPages]);

  const hasFilter = search.trim().length > 0 || selectedCategory !== "all" || popularOnly;

  const goToPage = (next: number) => {
    const clamped = Math.max(1, Math.min(totalPages, next));
    setPage(clamped);
    resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="tg-aurora-page relative isolate -mt-[84px] min-h-[70vh] overflow-x-clip pb-16 pt-[84px]">
      <style>{`
        .tg-aurora-page {
          background: linear-gradient(180deg, #d7e5de 0%, #e1ebe6 34%, #e4ece7 100%);
        }
        .dark .tg-aurora-page {
          background:
            radial-gradient(ellipse 85% 48% at 50% 6%, rgba(16,185,129,0.18) 0%, rgba(6,78,59,0.12) 38%, rgba(4,13,15,0) 72%),
            #040d0f;
        }
        .tg-tools-hud {
          background: rgba(224, 234, 229, 0.88);
          border-bottom: 1px solid rgba(14, 107, 80, 0.22);
        }
        .dark .tg-tools-hud {
          background: rgba(4,13,15,0.48);
          border-bottom: 1px solid rgba(110,231,183,0.1);
        }
        .tg-aurora-svg-light {
          opacity: 0.42;
        }
        .dark .tg-aurora-svg-light {
          opacity: 0;
        }
        .tg-aurora-svg-dark {
          opacity: 0;
        }
        .dark .tg-aurora-svg-dark {
          opacity: 0.96;
        }
        @keyframes tgAuroraSwayA {
          0%, 100% { transform: translate3d(-2.5%, 0, 0) scaleY(1); }
          50% { transform: translate3d(2.5%, -16px, 0) scaleY(1.07); }
        }
        @keyframes tgAuroraSwayB {
          0%, 100% { transform: translate3d(3%, 10px, 0) scaleY(1.03); }
          50% { transform: translate3d(-3%, -12px, 0) scaleY(0.95); }
        }
        @keyframes tgAuroraOrbDrift1 {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); opacity: 0.72; }
          50% { transform: translate3d(42px, -24px, 0) scale(1.12); opacity: 0.95; }
        }
        @keyframes tgAuroraOrbDrift2 {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1.04); opacity: 0.65; }
          50% { transform: translate3d(-48px, 20px, 0) scale(0.92); opacity: 0.9; }
        }
        @keyframes tgBokehFloat {
          0%, 100% { transform: translate3d(0, 0, 0) scale(0.9); opacity: 0.38; }
          50% { transform: translate3d(8px, -18px, 0) scale(1.18); opacity: 0.92; }
        }
        .tg-aurora-wave-a {
          animation: tgAuroraSwayA 17s ease-in-out infinite;
          transform-origin: center;
          will-change: transform;
        }
        .tg-aurora-wave-b {
          animation: tgAuroraSwayB 23s ease-in-out infinite;
          transform-origin: center;
          will-change: transform;
        }
        .tg-aurora-orb-1 {
          animation: tgAuroraOrbDrift1 15s ease-in-out infinite;
          will-change: transform, opacity;
        }
        .tg-aurora-orb-2 {
          animation: tgAuroraOrbDrift2 19s ease-in-out infinite;
          will-change: transform, opacity;
        }
        .tg-aurora-bokeh-1 { animation: tgBokehFloat 10s ease-in-out infinite; }
        .tg-aurora-bokeh-2 { animation: tgBokehFloat 13s ease-in-out 1.8s infinite; }
        .tg-aurora-bokeh-3 { animation: tgBokehFloat 11.5s ease-in-out 0.9s infinite; }
        .tg-aurora-bokeh-4 { animation: tgBokehFloat 14.5s ease-in-out 2.6s infinite; }
        @media (prefers-reduced-motion: reduce) {
          .tg-aurora-wave-a,
          .tg-aurora-wave-b,
          .tg-aurora-orb-1,
          .tg-aurora-orb-2,
          .tg-aurora-bokeh-1,
          .tg-aurora-bokeh-2,
          .tg-aurora-bokeh-3,
          .tg-aurora-bokeh-4 {
            animation: none;
          }
        }
      `}</style>

      {/* STYLE 01 · Animated Emerald Aurora & Floating Mesh Wave Backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[920px] overflow-hidden"
      >
        {/* Drifting volumetric mesh aurora orbs */}
        <div
          className="tg-aurora-orb-1 absolute -left-24 top-16 h-[420px] w-[520px] rounded-full blur-[110px]"
          style={{
            background:
              "radial-gradient(circle, rgba(16,185,129,0.28) 0%, rgba(20,184,166,0.12) 45%, transparent 72%)",
          }}
        />
        <div
          className="tg-aurora-orb-2 absolute -right-28 top-10 h-[460px] w-[560px] rounded-full blur-[120px]"
          style={{
            background:
              "radial-gradient(circle, rgba(52,211,153,0.26) 0%, rgba(13,148,136,0.12) 46%, transparent 72%)",
          }}
        />
        <div
          className="absolute left-1/2 top-24 h-[300px] w-[760px] -translate-x-1/2 rounded-full blur-[100px]"
          style={{
            background:
              "radial-gradient(ellipse, rgba(52,211,153,0.16) 0%, rgba(16,185,129,0.06) 50%, transparent 76%)",
          }}
        />

        {/* Dark-mode volumetric silk aurora ribbon waves */}
        <svg
          viewBox="0 0 1440 760"
          preserveAspectRatio="none"
          className="tg-aurora-svg-dark absolute inset-0 h-full w-full transition-opacity duration-300"
        >
          <defs>
            <linearGradient id="tg-aur-fill-1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#059669" stopOpacity="0.06" />
              <stop offset="22%" stopColor="#10b981" stopOpacity="0.34" />
              <stop offset="50%" stopColor="#34d399" stopOpacity="0.22" />
              <stop offset="78%" stopColor="#14b8a6" stopOpacity="0.36" />
              <stop offset="100%" stopColor="#065f46" stopOpacity="0.08" />
            </linearGradient>
            <linearGradient id="tg-aur-fill-2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0d9488" stopOpacity="0.08" />
              <stop offset="30%" stopColor="#34d399" stopOpacity="0.28" />
              <stop offset="62%" stopColor="#059669" stopOpacity="0.18" />
              <stop offset="88%" stopColor="#2dd4bf" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#064e3b" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="tg-aur-crest-1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#34d399" stopOpacity="0" />
              <stop offset="25%" stopColor="#a7f3d0" stopOpacity="0.72" />
              <stop offset="55%" stopColor="#34d399" stopOpacity="0.48" />
              <stop offset="82%" stopColor="#5eead4" stopOpacity="0.78" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="tg-aur-fade-bottom" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="62%" stopColor="#ffffff" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
            <mask id="tg-aur-mask">
              <rect width="1440" height="760" fill="url(#tg-aur-fade-bottom)" />
            </mask>
            <filter id="tg-aur-blur" x="-10%" y="-20%" width="120%" height="140%">
              <feGaussianBlur stdDeviation="20" />
            </filter>
            <filter id="tg-aur-soft" x="-10%" y="-20%" width="120%" height="140%">
              <feGaussianBlur stdDeviation="7" />
            </filter>
          </defs>

          <g mask="url(#tg-aur-mask)">
            {/* Broad rear silk aurora curtain */}
            <g className="tg-aurora-wave-b">
              <path
                d="M -120 350 C 160 150, 420 430, 720 320 C 1020 210, 1220 90, 1560 260 L 1560 660 L -120 660 Z"
                fill="url(#tg-aur-fill-2)"
                filter="url(#tg-aur-blur)"
              />
              <path
                d="M -120 352 C 160 152, 420 432, 720 322 C 1020 212, 1220 92, 1560 262"
                fill="none"
                stroke="url(#tg-aur-crest-1)"
                strokeWidth="3.5"
                opacity="0.7"
                filter="url(#tg-aur-soft)"
              />
            </g>

            {/* Primary sweeping foreground emerald aurora wave */}
            <g className="tg-aurora-wave-a">
              <path
                d="M -120 430 C 180 260, 460 510, 780 390 C 1080 278, 1260 180, 1560 340 L 1560 690 L -120 690 Z"
                fill="url(#tg-aur-fill-1)"
                filter="url(#tg-aur-blur)"
              />
              <path
                d="M -120 426 C 180 256, 460 506, 780 386 C 1080 274, 1260 176, 1560 336"
                fill="none"
                stroke="url(#tg-aur-crest-1)"
                strokeWidth="2.4"
                opacity="0.88"
              />
              <path
                d="M -120 430 C 180 260, 460 510, 780 390 C 1080 278, 1260 180, 1560 340"
                fill="none"
                stroke="#6ee7b7"
                strokeWidth="12"
                opacity="0.16"
                filter="url(#tg-aur-soft)"
              />
            </g>

            {/* Lower delicate counter-wave framing the top tool cards */}
            <g className="tg-aurora-wave-b" opacity="0.65">
              <path
                d="M -120 550 C 220 440, 520 610, 860 500 C 1140 410, 1320 450, 1560 400"
                fill="none"
                stroke="url(#tg-aur-crest-1)"
                strokeWidth="1.8"
                filter="url(#tg-aur-soft)"
              />
            </g>
          </g>
        </svg>

        {/* Light-mode pastel silk aurora waves */}
        <svg
          viewBox="0 0 1440 760"
          preserveAspectRatio="none"
          className="tg-aurora-svg-light absolute inset-0 h-full w-full transition-opacity duration-300"
        >
          <defs>
            <linearGradient id="tg-aur-l1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#a7f3d0" stopOpacity="0.2" />
              <stop offset="45%" stopColor="#34d399" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#5eead4" stopOpacity="0.18" />
            </linearGradient>
          </defs>
          <path
            className="tg-aurora-wave-a"
            d="M -120 390 C 180 220, 480 480, 780 360 C 1060 250, 1260 150, 1560 320 L 1560 720 L -120 720 Z"
            fill="url(#tg-aur-l1)"
          />
          <path
            className="tg-aurora-wave-b"
            d="M -120 490 C 240 340, 560 560, 900 440 C 1160 350, 1340 280, 1560 410 L 1560 740 L -120 740 Z"
            fill="url(#tg-aur-l1)"
            opacity="0.65"
          />
        </svg>

        {/* Subtle luminous bokeh spheres drifting across the aurora */}
        <span
          className="tg-aurora-bokeh-1 absolute left-[12%] top-[270px] h-2.5 w-2.5 rounded-full bg-emerald-300/80 shadow-[0_0_16px_4px_rgba(110,231,183,0.6)] dark:bg-emerald-200"
        />
        <span
          className="tg-aurora-bokeh-2 absolute left-[24%] top-[195px] h-1.5 w-1.5 rounded-full bg-teal-300/75 shadow-[0_0_12px_3px_rgba(94,234,212,0.5)] dark:bg-teal-200"
        />
        <span
          className="tg-aurora-bokeh-3 absolute right-[13%] top-[340px] h-3 w-3 rounded-full bg-emerald-300/75 shadow-[0_0_18px_5px_rgba(52,211,153,0.55)] dark:bg-emerald-200"
        />
        <span
          className="tg-aurora-bokeh-4 absolute right-[25%] top-[220px] h-1.5 w-1.5 rounded-full bg-emerald-200/80 shadow-[0_0_12px_3px_rgba(167,243,208,0.55)]"
        />

        {/* Delicate subtle architectural grid behind aurora */}
        <div
          className="bg-grid-pattern-sm absolute inset-0 opacity-25 dark:opacity-[0.1]"
          style={{
            maskImage: "linear-gradient(to bottom, black 0%, black 42%, transparent 90%)",
            WebkitMaskImage: "linear-gradient(to bottom, black 0%, black 42%, transparent 90%)",
          }}
        />
      </div>

      {/* Subtle ambient aurora bottom glow behind pagination dock */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[420px] overflow-hidden"
      >
        <div
          className="tg-aurora-orb-2 absolute bottom-[-160px] left-1/2 h-[340px] w-[860px] -translate-x-1/2 rounded-full blur-[120px]"
          style={{
            background:
              "radial-gradient(ellipse, rgba(16,185,129,0.2) 0%, rgba(20,184,166,0.08) 45%, transparent 74%)",
          }}
        />
      </div>

      {/* STYLE 02 · Search-First Compact HUD Hero */}
      <section className="relative z-10 overflow-hidden">
        <div className="relative mx-auto w-full max-w-[1440px] px-4 pb-8 pt-9 text-center sm:px-6 sm:pt-11 lg:px-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px] dark:text-white">
            All Online{" "}
            <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-600 bg-clip-text text-transparent dark:from-emerald-300 dark:via-teal-300 dark:to-emerald-400">
              Tools
            </span>
          </h1>

          <p className="mx-auto mt-2.5 max-w-2xl text-sm text-slate-600 sm:text-[15px] dark:text-slate-300/75">
            Instant access to {totalToolCount} free browser-based tools across {categories.length}{" "}
            categories. No account required.
          </p>

          {/* Centered Glowing Command Search Bar */}
          <form
            role="search"
            onSubmit={handleSearchSubmit}
            className="mx-auto mt-6 flex max-w-[740px] items-center gap-2 rounded-xl border border-slate-200/90 bg-white/95 p-1.5 shadow-[0_12px_36px_-14px_rgba(15,23,42,0.12)] backdrop-blur-md transition-all focus-within:border-emerald-500 focus-within:ring-4 focus-within:ring-emerald-500/15 dark:border-emerald-400/25 dark:bg-[#0a1616]/95 dark:shadow-[0_0_40px_-16px_rgba(52,211,153,0.45),0_16px_42px_-16px_rgba(0,0,0,0.72)] dark:focus-within:border-emerald-400/55"
          >
            <Search
              aria-hidden
              className="ml-2.5 h-4 w-4 shrink-0 text-slate-400 dark:text-emerald-200/55"
            />
            <input
              id="all-tools-search"
              name="q"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              aria-label="Search all tools"
              placeholder="What tool do you need today? (e.g. PDF to Word, Base64)..."
              className="h-9.5 min-w-0 flex-1 bg-transparent px-1 text-[13.5px] text-slate-900 outline-none placeholder:text-slate-400 focus-visible:outline-none dark:text-white dark:placeholder:text-slate-400"
            />
            {search && (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setPage(1);
                }}
                aria-label="Clear search"
                className="rounded-md p-1 text-slate-400 transition-colors hover:bg-slate-200 hover:text-slate-600 dark:hover:bg-white/[0.1] dark:hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(
                  new KeyboardEvent("keydown", { key: "k", ctrlKey: true, bubbles: true })
                )
              }
              title="Open quick command palette (Ctrl+K)"
              className="hidden shrink-0 items-center rounded-md border border-slate-200/90 bg-slate-100/85 px-2 py-1 font-mono text-[10.5px] font-medium leading-none text-slate-500 transition-colors hover:border-emerald-400/50 hover:text-emerald-700 sm:inline-flex dark:border-white/[0.1] dark:bg-white/[0.06] dark:text-slate-300 dark:hover:border-emerald-400/45 dark:hover:text-emerald-200"
            >
              ⌘ K
            </button>
            <button
              type="submit"
              className="group inline-flex h-9.5 shrink-0 items-center gap-1.5 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 px-4 text-xs font-semibold text-white shadow-[0_6px_18px_-6px_rgba(16,185,129,0.55)] transition-all hover:from-emerald-500 hover:to-teal-500 active:scale-95 dark:from-emerald-400 dark:to-teal-500 dark:text-[#04211a] dark:hover:from-emerald-300 dark:hover:to-teal-400"
            >
              <span>Search Tools</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </form>
        </div>
      </section>

      {/* Single-Row Sleek Sticky Filter & Control HUD */}
      <div className="tg-tools-hud sticky top-[84px] z-30 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-2.5 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:px-8">
          {/* Category Pills with Icons (horizontal scroll on narrow viewports) */}
          <div
            onWheel={(e) => {
              if (e.deltaY !== 0) e.currentTarget.scrollLeft += e.deltaY;
            }}
            style={{
              maskImage: "linear-gradient(to right, black 0%, black 92%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to right, black 0%, black 92%, transparent 100%)",
            }}
            className="no-scrollbar flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto pb-0.5 pr-6 lg:pb-0"
          >
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("all");
                setPage(1);
              }}
              className={cn(
                "shrink-0 rounded-lg border px-3 py-1.5 text-[11.5px] font-semibold transition-all",
                selectedCategory === "all"
                  ? "border-emerald-500 bg-emerald-600 text-white shadow-[0_4px_14px_-4px_rgba(16,185,129,0.5)] dark:border-emerald-400/70 dark:bg-emerald-500/20 dark:text-emerald-200"
                  : "border-slate-200 bg-white text-slate-600 hover:border-emerald-300 hover:text-emerald-700 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-300 dark:hover:border-white/[0.16] dark:hover:text-white"
              )}
            >
              All ({totalToolCount})
            </button>

            {categories.map((cat) => {
              const Icon = iconMap[cat.iconName] || Wrench;
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    setPage(1);
                  }}
                  className={cn(
                    "inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11.5px] font-medium transition-all",
                    active
                      ? "border-emerald-500 bg-emerald-600 text-white shadow-[0_4px_14px_-4px_rgba(16,185,129,0.5)] dark:border-emerald-400/70 dark:bg-emerald-500/20 dark:text-emerald-200"
                      : "border-slate-200 bg-white text-slate-600 hover:border-emerald-300 hover:text-emerald-700 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-300 dark:hover:border-white/[0.16] dark:hover:text-white"
                  )}
                >
                  <Icon
                    className={cn(
                      "h-3 w-3 shrink-0",
                      active ? "text-white dark:text-emerald-300" : "text-emerald-600/80 dark:text-emerald-400/80"
                    )}
                  />
                  <span>{cat.name}</span>
                </button>
              );
            })}
          </div>

          {/* Right Controls: Popular Only | Sort Dropdown | View Dropdown */}
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setPopularOnly((v) => !v);
                setPage(1);
              }}
              aria-pressed={popularOnly}
              className={cn(
                "inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-[11.5px] font-semibold transition-all",
                popularOnly
                  ? "border-amber-400/70 bg-amber-500/15 text-amber-700 dark:border-amber-400/50 dark:bg-amber-400/15 dark:text-amber-300"
                  : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-white/[0.09] dark:bg-white/[0.03] dark:text-slate-300 dark:hover:border-white/[0.18] dark:hover:text-white"
              )}
            >
              <Star
                className={cn(
                  "h-3 w-3",
                  popularOnly
                    ? "fill-amber-500 text-amber-500 dark:fill-amber-300 dark:text-amber-300"
                    : "text-amber-500 dark:text-amber-300/80"
                )}
              />
              <span>Popular Only</span>
            </button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-[11.5px] font-medium text-slate-700 transition-colors hover:border-slate-300 dark:border-white/[0.09] dark:bg-white/[0.03] dark:text-slate-200 dark:hover:border-white/[0.18]"
                >
                  <span className="text-slate-400 dark:text-slate-400">Sort:</span>
                  <span className="font-semibold">{sortLabels[sort]}</span>
                  <ChevronDown className="h-3 w-3 opacity-60" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-40 rounded-xl border border-slate-200 bg-white p-1 shadow-xl dark:border-white/[0.1] dark:bg-[#071113]"
              >
                {(Object.keys(sortLabels) as SortType[]).map((key) => (
                  <DropdownMenuItem
                    key={key}
                    onClick={() => {
                      setSort(key);
                      setPage(1);
                    }}
                    className="flex cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-xs font-medium"
                  >
                    <span>{sortLabels[key]}</span>
                    {sort === key && <Check className="h-3.5 w-3.5 text-emerald-500" />}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-[11.5px] font-medium text-slate-700 transition-colors hover:border-slate-300 dark:border-white/[0.09] dark:bg-white/[0.03] dark:text-slate-200 dark:hover:border-white/[0.18]"
                >
                  <span className="text-slate-400 dark:text-slate-400">View:</span>
                  <span className="inline-flex items-center gap-1 font-semibold">
                    {viewMode === "grid" ? (
                      <>
                        <LayoutGrid className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                        Grid
                      </>
                    ) : (
                      <>
                        <List className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                        List
                      </>
                    )}
                  </span>
                  <ChevronDown className="h-3 w-3 opacity-60" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-32 rounded-xl border border-slate-200 bg-white p-1 shadow-xl dark:border-white/[0.1] dark:bg-[#071113]"
              >
                <DropdownMenuItem
                  onClick={() => setViewMode("grid")}
                  className="flex cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-xs font-medium"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <LayoutGrid className="h-3.5 w-3.5" /> Grid
                  </span>
                  {viewMode === "grid" && <Check className="h-3.5 w-3.5 text-emerald-500" />}
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => setViewMode("list")}
                  className="flex cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-xs font-medium"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <List className="h-3.5 w-3.5" /> List
                  </span>
                  {viewMode === "list" && <Check className="h-3.5 w-3.5 text-emerald-500" />}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* Results Area */}
      <div
        ref={resultsRef}
        className="relative z-10 mx-auto w-full max-w-[1440px] scroll-mt-[150px] px-4 pt-6 sm:px-6 lg:px-8"
      >
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 sm:text-sm dark:text-slate-400">
          <span>
            Showing{" "}
            <strong className="font-semibold text-slate-900 dark:text-white">
              {filtered.length === 0
                ? "0"
                : filtered.length > PAGE_SIZE
                  ? `${startIndex + 1}–${endIndex}`
                  : `${filtered.length}`}
            </strong>{" "}
            of{" "}
            <strong className="font-semibold text-slate-900 dark:text-white">
              {filtered.length}
            </strong>{" "}
            tools available
          </span>
          <div className="flex items-center gap-3">
            {totalPages > 1 && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50/80 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 dark:border-emerald-500/25 dark:bg-emerald-950/60 dark:text-emerald-300">
                Page {safePage} / {totalPages}
              </span>
            )}
            {hasFilter && (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setSelectedCategory("all");
                  setPopularOnly(false);
                  setPage(1);
                }}
                className="text-xs font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>

        {filtered.length > 0 ? (
          <>
            {viewMode === "grid" ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {paginated.map((tool, idx) => (
                  <ToolCard key={tool.id} tool={tool} index={idx} layout="grid" />
                ))}
              </div>
            ) : (
              <div className="flex flex-col gap-2.5">
                {paginated.map((tool, idx) => (
                  <ToolCard key={tool.id} tool={tool} index={idx} layout="list" />
                ))}
              </div>
            )}

            {/* STYLE 04 · Split Stats & Magnetic Pill Slider Pagination (shown when > 20 tools) */}
            {totalPages > 1 && (
              <div className="mt-10 flex justify-center">
                <style>{`
                  .tg-page-dock {
                    background: rgba(255,255,255,0.92);
                    border: 1px solid rgba(16,185,129,0.2);
                    box-shadow: 0 14px 36px -18px rgba(15,23,42,0.18), inset 0 1px 0 rgba(255,255,255,0.85);
                  }
                  .dark .tg-page-dock {
                    background: linear-gradient(180deg, rgba(12,26,24,0.92) 0%, rgba(7,17,19,0.96) 100%);
                    border: 1px solid rgba(110,231,183,0.16);
                    box-shadow: 0 22px 48px -20px rgba(0,0,0,0.88), inset 0 1px 0 rgba(236,253,245,0.08);
                  }
                  .tg-page-track {
                    background: rgba(241,245,249,0.9);
                    border: 1px solid rgba(16,185,129,0.18);
                  }
                  .dark .tg-page-track {
                    background: rgba(4,13,15,0.72);
                    border: 1px solid rgba(110,231,183,0.18);
                    box-shadow: inset 0 2px 6px rgba(0,0,0,0.45);
                  }
                  .tg-page-magnetic {
                    background: linear-gradient(135deg, #059669 0%, #10b981 100%);
                    border: 1px solid rgba(110,231,183,0.75);
                    box-shadow: 0 6px 18px -6px rgba(16,185,129,0.68), inset 0 1px 0 rgba(255,255,255,0.4);
                  }
                  .dark .tg-page-magnetic {
                    background: linear-gradient(135deg, rgba(16,185,129,0.95) 0%, rgba(20,184,166,0.9) 100%);
                    border: 1px solid rgba(167,243,208,0.85);
                    box-shadow: 0 0 22px -2px rgba(52,211,153,0.78), 0 0 8px rgba(16,185,129,0.45), inset 0 1px 0 rgba(236,253,245,0.55);
                  }
                  .tg-page-side-btn {
                    background: rgba(248,250,252,0.95);
                    border: 1px solid rgba(148,163,184,0.32);
                  }
                  .dark .tg-page-side-btn {
                    background: linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(10,22,22,0.88) 100%);
                    border: 1px solid rgba(255,255,255,0.11);
                    box-shadow: inset 0 1px 0 rgba(255,255,255,0.06);
                  }
                  .dark .tg-page-side-btn:not(:disabled):hover {
                    border-color: rgba(52,211,153,0.45);
                    background: linear-gradient(180deg, rgba(16,185,129,0.12) 0%, rgba(7,17,19,0.95) 100%);
                  }
                  .tg-page-seg-active {
                    background: linear-gradient(90deg, #059669 0%, #34d399 100%);
                    box-shadow: 0 0 10px -1px rgba(16,185,129,0.55);
                  }
                  .dark .tg-page-seg-active {
                    background: linear-gradient(90deg, #10b981 0%, #6ee7b7 100%);
                    box-shadow: 0 0 12px -1px rgba(52,211,153,0.75);
                  }
                `}</style>

                <nav
                  aria-label="Tool catalog pagination"
                  className="tg-page-dock inline-flex max-w-full flex-col items-center gap-4 rounded-2xl px-5 py-4 backdrop-blur-xl md:flex-row md:gap-6 md:px-6 md:py-4"
                >
                  {/* Left: Split Stats & Segmented Progress Bars */}
                  <div className="flex flex-col items-center gap-2 md:items-start">
                    <p className="whitespace-nowrap text-[13px] font-medium text-slate-600 dark:text-slate-300">
                      Showing{" "}
                      <strong className="font-bold text-slate-900 dark:text-white">
                        {startIndex + 1}–{endIndex}
                      </strong>{" "}
                      of{" "}
                      <strong className="font-bold text-slate-900 dark:text-white">
                        {filtered.length}
                      </strong>{" "}
                      Tools
                    </p>

                    <div
                      className="flex flex-wrap items-center justify-center gap-1 md:justify-start"
                      role="group"
                      aria-label="Page progress segments"
                    >
                      {Array.from({ length: totalPages }, (_, i) => {
                        const segPage = i + 1;
                        const isFilled = segPage <= safePage;
                        return (
                          <button
                            key={segPage}
                            type="button"
                            onClick={() => goToPage(segPage)}
                            aria-label={`Jump to page ${segPage}`}
                            title={`Page ${segPage} of ${totalPages}`}
                            className={cn(
                              "h-1.5 rounded-full transition-all duration-300 hover:scale-y-125",
                              totalPages <= 12 ? "w-5" : "w-3",
                              isFilled
                                ? "tg-page-seg-active"
                                : "bg-slate-200 hover:bg-emerald-300/70 dark:bg-emerald-950/80 dark:hover:bg-emerald-500/45"
                            )}
                          />
                        );
                      })}
                    </div>
                  </div>

                  {/* Subtle Vertical Hairline Divider */}
                  <span
                    aria-hidden
                    className="hidden h-9 w-px shrink-0 bg-slate-200 md:block dark:bg-white/[0.08]"
                  />

                  {/* Right: Compact < + Magnetic Pill Slider Track + Next → */}
                  <div className="flex max-w-full flex-wrap items-center justify-center gap-2 sm:flex-nowrap sm:gap-2.5">
                    <button
                      type="button"
                      onClick={() => goToPage(safePage - 1)}
                      disabled={safePage === 1}
                      aria-label="Previous page"
                      className="tg-page-side-btn inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-700 transition-all hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-35 dark:text-slate-200 dark:hover:text-emerald-200"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>

                    {/* Recessed Pill Track with Gliding Magnetic Active Pill */}
                    <div className="tg-page-track flex items-center gap-0.5 rounded-full p-1">
                      {pageItems.map((item, idx) =>
                        item === "ellipsis" ? (
                          <span
                            key={`ellipsis-${idx}`}
                            aria-hidden
                            className="inline-flex h-8 w-6 items-center justify-center font-mono text-xs text-slate-400 select-none dark:text-slate-500"
                          >
                            …
                          </span>
                        ) : (
                          <button
                            key={item}
                            type="button"
                            onClick={() => goToPage(item)}
                            aria-label={`Go to page ${item}`}
                            aria-current={item === safePage ? "page" : undefined}
                            className={cn(
                              "relative inline-flex h-8 min-w-8 items-center justify-center rounded-full px-2.5 font-mono text-xs font-bold transition-colors",
                              item === safePage
                                ? "text-white dark:text-[#04211a]"
                                : "text-slate-600 hover:text-emerald-700 dark:text-slate-300 dark:hover:text-emerald-200"
                            )}
                          >
                            {item === safePage && (
                              <motion.span
                                layoutId="tg-magnetic-page-pill"
                                transition={
                                  prefersReducedMotion
                                    ? { duration: 0 }
                                    : { type: "spring", stiffness: 380, damping: 32 }
                                }
                                className="tg-page-magnetic pointer-events-none absolute inset-0 rounded-full"
                              />
                            )}
                            <span className="relative z-10">{item}</span>
                          </button>
                        )
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => goToPage(safePage + 1)}
                      disabled={safePage === totalPages}
                      aria-label="Next page"
                      className="tg-page-side-btn group inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold text-slate-700 transition-all hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-35 dark:text-slate-100 dark:hover:text-emerald-200"
                    >
                      <span>Next</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </nav>
              </div>
            )}
          </>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white px-6 py-20 text-center dark:border-white/[0.1] dark:bg-[#0a1616]">
            <Search className="h-8 w-8 text-slate-400" />
            <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-white">
              No tools match your filters
            </h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Try a different keyword or clear the active category filter.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
