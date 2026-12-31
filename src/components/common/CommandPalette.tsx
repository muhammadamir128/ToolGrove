"use client";

import { useState, useEffect, useMemo, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, CornerDownLeft, Clock, Heart, Home,
  X, FileText, Calculator, Repeat, Type, Globe, Code2,
  DollarSign, HeartPulse, GraduationCap, Sparkles, Clock as ClockIcon,
  Image as ImageIcon, ShieldCheck, BarChart3, Wrench, Grid3x3,
  History, TrendingUp, BookOpen, GitCompare, Mail, Database,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { allTools, categories, getToolById, getCategoryById } from "@/lib/tools-data";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Calculator, FileText, Repeat, Type, Globe, Code2, DollarSign,
  HeartPulse, GraduationCap, Sparkles, Clock: ClockIcon, Image: ImageIcon,
  ShieldCheck, BarChart3, Wrench, Grid3x3, Database,
};

interface CommandItem {
  id: string;
  label: string;
  description: string;
  type: "tool" | "category" | "action" | "favorite" | "recent";
  icon: React.ComponentType<{ className?: string }>;
  color?: string;
  action: () => void;
  keywords?: string;
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const {
    openTool, openCategory, goHome, openFavorites, openRecent, openStats, openBlog, openCompare, openContact, openAdmin, favorites, recentTools, user,
  } = useStore();

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
    setActiveCategory(null);
  }, []);

  // Toggle with Cmd/Ctrl+K
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => {
          if (!o) {
            setQuery("");
            setActiveIndex(0);
            setActiveCategory(null);
          }
          return !o;
        });
      }
      if (e.key === "Escape" && open) {
        close();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, close]);

  const runItem = useCallback(
    (item: CommandItem) => {
      item.action();
      close();
    },
    [close]
  );

  // Build all command items
  const allItems = useMemo<CommandItem[]>(() => {
    const items: CommandItem[] = [];

    // Actions
    items.push({
      id: "action-home",
      label: "Go to Home",
      description: "Navigate to the homepage",
      type: "action",
      icon: Home,
      action: goHome,
      keywords: "home main landing page",
    });
    items.push({
      id: "action-favorites",
      label: "View Favorites",
      description: `${favorites.length} saved tools`,
      type: "action",
      icon: Heart,
      action: openFavorites,
      keywords: "favorites saved bookmarked heart",
    });
    items.push({
      id: "action-recent",
      label: "View Recently Used",
      description: `${recentTools.length} recent tools`,
      type: "action",
      icon: History,
      action: openRecent,
      keywords: "recent history used latest",
    });
    items.push({
      id: "action-stats",
      label: "View Platform Statistics",
      description: "Analytics dashboard with charts",
      type: "action",
      icon: TrendingUp,
      action: openStats,
      keywords: "stats analytics dashboard charts insights metrics",
    });
    items.push({
      id: "action-blog",
      label: "Read the Blog",
      description: "Guides, tutorials, and tips",
      type: "action",
      icon: BookOpen,
      action: openBlog,
      keywords: "blog articles guides tutorials tips news",
    });
    items.push({
      id: "action-compare",
      label: "Compare Tools",
      description: "Side-by-side tool comparison",
      type: "action",
      icon: GitCompare,
      action: openCompare,
      keywords: "compare comparison tools side by side vs",
    });
    items.push({
      id: "action-contact",
      label: "Contact Support",
      description: "Get help or send feedback",
      type: "action",
      icon: Mail,
      action: openContact,
      keywords: "contact support help feedback message form email",
    });
    if (user?.role === "ADMIN") {
      items.push({
        id: "action-admin",
        label: "Admin Control Panel",
        description: "Manage tools, users, messages, reviews and analytics",
        type: "action",
        icon: Database,
        action: openAdmin,
        keywords: "admin dashboard control panel manage tools users reviews messages",
      });
    }

    // Categories
    categories.forEach((cat) => {
      const Icon = iconMap[cat.iconName] || Grid3x3;
      items.push({
        id: `cat-${cat.id}`,
        label: cat.name,
        description: cat.description,
        type: "category",
        icon: Icon,
        color: cat.color,
        action: () => openCategory(cat.id),
        keywords: `category ${cat.name} ${cat.description}`,
      });
    });

    // Recent tools (priority)
    recentTools.slice(0, 6).forEach((tid) => {
      const tool = getToolById(tid);
      if (!tool) return;
      const cat = getCategoryById(tool.categoryId);
      const Icon = iconMap[tool.iconName] || (cat ? iconMap[cat.iconName] : Wrench) || Wrench;
      items.push({
        id: `recent-${tool.id}`,
        label: tool.name,
        description: `${cat?.name || ""} · Recently used`,
        type: "recent",
        icon: Icon,
        color: cat?.color,
        action: () => openTool(tool.id),
        keywords: `${tool.name} ${tool.description} ${cat?.name}`,
      });
    });

    // Favorite tools
    favorites.slice(0, 6).forEach((tid) => {
      const tool = getToolById(tid);
      if (!tool) return;
      const cat = getCategoryById(tool.categoryId);
      const Icon = iconMap[tool.iconName] || (cat ? iconMap[cat.iconName] : Wrench) || Wrench;
      items.push({
        id: `fav-${tool.id}`,
        label: tool.name,
        description: `${cat?.name || ""} · Favorite`,
        type: "favorite",
        icon: Icon,
        color: cat?.color,
        action: () => openTool(tool.id),
        keywords: `${tool.name} ${tool.description} ${cat?.name}`,
      });
    });

    // Every tool, so search is comprehensive
    allTools
      .forEach((tool) => {
        const cat = getCategoryById(tool.categoryId);
        const Icon = iconMap[tool.iconName] || (cat ? iconMap[cat.iconName] : Wrench) || Wrench;
        items.push({
          id: `tool-${tool.id}`,
          label: tool.name,
          description: cat?.name || "",
          type: "tool",
          icon: Icon,
          color: cat?.color,
          action: () => openTool(tool.id),
          keywords: `${tool.name} ${tool.description} ${cat?.name}`,
        });
      });

    return items;
  }, [goHome, openFavorites, openRecent, openStats, openBlog, openCompare, openContact, openAdmin, openCategory, openTool, favorites, recentTools, user?.role]);

  // Filter items by query (simple fuzzy match)
  const filtered = useMemo(() => {
    // Apply category filter first
    let items = allItems;
    if (activeCategory) {
      items = items.filter((item) => {
        if (item.type === "tool" || item.type === "recent" || item.type === "favorite") {
          const toolId = item.id.replace(/^(tool|recent|fav)-/, "");
          return getToolById(toolId)?.categoryId === activeCategory;
        }
        if (item.type === "category") {
          const cat = categories.find((c) => c.id === activeCategory);
          return item.label === cat?.name;
        }
        return item.type === "action"; // Keep actions visible
      });
    }

    if (!query.trim()) return items.slice(0, 30);
    const q = query.toLowerCase().trim();
    const words = q.split(/\s+/);
    return items
      .map((item) => {
        const haystack = `${item.label} ${item.description} ${item.keywords || ""}`.toLowerCase();
        let score = 0;
        let allMatch = true;
        for (const w of words) {
          const idx = haystack.indexOf(w);
          if (idx === -1) {
            allMatch = false;
            break;
          }
          // Closer to start = higher score
          score += Math.max(1, 100 - idx);
          // Exact label match bonus
          if (item.label.toLowerCase().includes(w)) score += 50;
        }
        return { item, score: allMatch ? score : 0 };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 30)
      .map((r) => r.item);
  }, [query, allItems, activeCategory]);

  // Keyboard navigation
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, Math.max(filtered.length - 1, 0)));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filtered[activeIndex]) runItem(filtered[activeIndex]);
    }
  };

  // Auto-scroll highlighted item into view on arrow-key navigation
  useEffect(() => {
    if (!open) return;
    const el = itemRefs.current[activeIndex];
    if (el) {
      el.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }, [activeIndex, open]);

  // Prevent background page scrolling while command palette is open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // Group items by type for display
  const grouped = useMemo(() => {
    const groups: { label: string; items: CommandItem[] }[] = [];
    const order: CommandItem["type"][] = ["action", "recent", "favorite", "category", "tool"];
    const labels: Record<CommandItem["type"], string> = {
      action: "Actions",
      recent: "Recently Used",
      favorite: "Favorites",
      category: "Categories",
      tool: "Tools",
    };
    for (const type of order) {
      const items = filtered.filter((i) => i.type === type);
      if (items.length) groups.push({ label: labels[type], items });
    }
    return groups;
  }, [filtered]);

  // Flatten for indexing
  const flatWithGroupFlags = useMemo(() => {
    const result: { item: CommandItem; isFirstInGroup: boolean; groupLabel?: string }[] = [];
    for (const group of grouped) {
      group.items.forEach((item, i) => {
        result.push({
          item,
          isFirstInGroup: i === 0,
          groupLabel: i === 0 ? group.label : undefined,
        });
      });
    }
    return result;
  }, [grouped]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Quick command palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-[100] flex items-start justify-center p-4 pt-[8vh] sm:pt-[12vh]"
          onClick={close}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-md dark:bg-black/70" />

          {/* Studio Dark-Emerald Glass Command Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ type: "spring", stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: 460 }}
            className="relative w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-emerald-500/30 dark:bg-[#071113] dark:shadow-[0_0_52px_-16px_rgba(16,185,129,0.4),0_28px_72px_-16px_rgba(0,0,0,0.88)]"
          >
            {/* Top specular emerald rim glow */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-emerald-300/70 to-transparent"
            />

            {/* Search input */}
            <div className="relative flex items-center gap-3 border-b border-slate-200/80 bg-slate-50 px-4 py-3.5 dark:border-white/[0.08] dark:bg-[#0a1616]">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-50 text-emerald-600 dark:border-emerald-500/30 dark:bg-emerald-950/60 dark:text-emerald-300">
                <Search className="h-4 w-4" />
              </span>
              <input
                id="command-palette-search"
                name="q"
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={onKeyDown}
                placeholder="Search 176 tools, categories, or actions..."
                className="min-w-0 flex-1 bg-transparent text-sm font-medium text-slate-900 outline-none placeholder:font-normal placeholder:text-slate-400 dark:text-white dark:placeholder:text-slate-400"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setActiveIndex(0);
                  }}
                  aria-label="Clear search"
                  className="rounded-md p-1 text-slate-400 transition-colors hover:bg-slate-200 hover:text-slate-600 dark:hover:bg-white/[0.08] dark:hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
              <kbd className="hidden items-center rounded-md border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-500 dark:border-white/[0.1] dark:bg-white/[0.06] dark:text-slate-300 sm:flex">
                ESC
              </kbd>
              <button
                type="button"
                onClick={close}
                className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-200/80 hover:text-slate-700 dark:hover:bg-white/[0.08] dark:hover:text-white"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Category filter pills with smooth edge fade */}
            <div className="relative border-b border-slate-200/80 bg-white dark:border-white/[0.07] dark:bg-[#061316]">
              <div
                onWheel={(e) => {
                  if (e.deltaY !== 0) {
                    e.currentTarget.scrollLeft += e.deltaY;
                  }
                }}
                style={{
                  maskImage: "linear-gradient(to right, black 0%, black 90%, transparent 100%)",
                  WebkitMaskImage: "linear-gradient(to right, black 0%, black 90%, transparent 100%)",
                }}
                className="no-scrollbar flex items-center gap-1.5 overflow-x-auto scroll-smooth px-4 py-2.5 pr-10"
              >
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory(null);
                    setActiveIndex(0);
                  }}
                  className={cn(
                    "shrink-0 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-all",
                    !activeCategory
                      ? "border-emerald-500 bg-emerald-600 text-white shadow-xs dark:border-emerald-400 dark:bg-emerald-950/60 dark:text-emerald-300"
                      : "border-slate-200 bg-slate-100 text-slate-600 hover:border-emerald-400 hover:text-emerald-700 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-white/[0.16] dark:hover:text-white"
                  )}
                >
                  All
                </button>
                {categories.map((cat) => (
                  <button
                    type="button"
                    key={cat.id}
                    onClick={() => {
                      setActiveCategory(activeCategory === cat.id ? null : cat.id);
                      setActiveIndex(0);
                    }}
                    className={cn(
                      "shrink-0 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-all",
                      activeCategory === cat.id
                        ? "border-emerald-500 bg-emerald-600 text-white shadow-xs dark:border-emerald-400 dark:bg-emerald-950/60 dark:text-emerald-300"
                        : "border-slate-200 bg-slate-100 text-slate-600 hover:border-emerald-400 hover:text-emerald-700 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-white/[0.16] dark:hover:text-white"
                    )}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Scrollable Results with Sleek Arrowless Emerald Scrollbar & Soft Edge Fades */}
            <style>{`
              .tg-cmd-scroll::-webkit-scrollbar { width: 6px; height: 6px; }
              .tg-cmd-scroll::-webkit-scrollbar-button { display: none; width: 0; height: 0; }
              .tg-cmd-scroll::-webkit-scrollbar-track { background: rgba(16, 185, 129, 0.06); border-radius: 9999px; margin: 8px 0; }
              .tg-cmd-scroll::-webkit-scrollbar-thumb {
                background: linear-gradient(180deg, rgba(52, 211, 153, 0.55), rgba(20, 184, 166, 0.65));
                border-radius: 9999px;
                border: 1px solid transparent;
                background-clip: padding-box;
              }
              .tg-cmd-scroll::-webkit-scrollbar-thumb:hover {
                background: linear-gradient(180deg, rgba(110, 231, 183, 0.9), rgba(45, 212, 191, 0.95));
              }
              @supports not selector(::-webkit-scrollbar) {
                .tg-cmd-scroll { scrollbar-width: thin; scrollbar-color: rgba(52, 211, 153, 0.55) rgba(16, 185, 129, 0.06); }
              }
            `}</style>
            <div className="relative bg-white dark:bg-[#071113]">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 z-10 h-3 bg-gradient-to-b from-white to-transparent dark:from-[#071113]"
              />
              <div
                style={{ maxHeight: "min(380px, 48vh)" }}
                className="tg-cmd-scroll overflow-y-auto overscroll-contain p-2.5 pr-2"
              >
                {flatWithGroupFlags.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 dark:border-white/[0.08] dark:bg-white/[0.04]">
                      <Search className="h-5 w-5 text-slate-400" />
                    </div>
                    <p className="mt-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
                      No results found
                    </p>
                    <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
                      Try a different keyword or select another category pill.
                    </p>
                  </div>
                ) : (
                  flatWithGroupFlags.map(({ item, isFirstInGroup, groupLabel }, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <div key={item.id}>
                        {isFirstInGroup && groupLabel && (
                          <div className="flex items-center gap-2 px-2.5 pb-1.5 pt-3 first:pt-1">
                            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.09em] text-emerald-700 dark:text-emerald-400">
                              {groupLabel}
                            </span>
                            <span className="h-px flex-1 bg-slate-100 dark:bg-white/[0.06]" />
                          </div>
                        )}
                        <button
                          ref={(el) => {
                            itemRefs.current[idx] = el;
                          }}
                          type="button"
                          onClick={() => runItem(item)}
                          onMouseEnter={() => setActiveIndex(idx)}
                          className={cn(
                            "group relative flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left transition-all duration-150",
                            isActive
                              ? "bg-emerald-50 ring-1 ring-inset ring-emerald-500/25 dark:bg-emerald-950/50 dark:ring-emerald-500/30"
                              : "hover:bg-slate-50 dark:hover:bg-white/[0.04]"
                          )}
                        >
                          {/* Active glowing left indicator bar */}
                          {isActive && (
                            <span
                              aria-hidden
                              className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)] dark:bg-emerald-400"
                            />
                          )}
                          <div
                            className={cn(
                              "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white shadow-xs transition-transform duration-150",
                              isActive && "scale-105",
                              item.color
                                ? `bg-gradient-to-br ${item.color}`
                                : "bg-gradient-to-br from-emerald-500 to-teal-600"
                            )}
                          >
                            <item.icon className="h-4 w-4" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5">
                              <span
                                className={cn(
                                  "truncate text-sm font-semibold",
                                  isActive
                                    ? "text-emerald-900 dark:text-white"
                                    : "text-slate-900 dark:text-slate-100"
                                )}
                              >
                                {item.label}
                              </span>
                              {item.type === "recent" && (
                                <Clock className="h-3 w-3 shrink-0 text-emerald-500" />
                              )}
                              {item.type === "favorite" && (
                                <Heart className="h-3 w-3 shrink-0 fill-rose-500 text-rose-500" />
                              )}
                            </div>
                            <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                              {item.description}
                            </p>
                          </div>
                          {isActive && (
                            <span className="flex shrink-0 items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-950/60 dark:text-emerald-300">
                              <CornerDownLeft className="h-3 w-3" />
                            </span>
                          )}
                        </button>
                      </div>
                    );
                  })
                )}
              </div>
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-4 bg-gradient-to-t from-white to-transparent dark:from-[#071113]"
              />
            </div>

            {/* Footer */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 bg-slate-50 px-4 py-2.5 dark:border-white/[0.08] dark:bg-[#061316]">
              <div className="flex items-center gap-3 font-mono text-[10.5px] text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1">
                  <kbd className="rounded border border-slate-200 bg-white px-1 py-0.5 text-[9.5px] font-semibold dark:border-white/[0.1] dark:bg-white/[0.06] dark:text-slate-300">↑</kbd>
                  <kbd className="rounded border border-slate-200 bg-white px-1 py-0.5 text-[9.5px] font-semibold dark:border-white/[0.1] dark:bg-white/[0.06] dark:text-slate-300">↓</kbd>
                  <span>navigate</span>
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="rounded border border-slate-200 bg-white px-1 py-0.5 text-[9.5px] font-semibold dark:border-white/[0.1] dark:bg-white/[0.06] dark:text-slate-300">↵</kbd>
                  <span>open</span>
                </span>
                <span className="hidden items-center gap-1 sm:flex">
                  <kbd className="rounded border border-slate-200 bg-white px-1 py-0.5 text-[9.5px] font-semibold dark:border-white/[0.1] dark:bg-white/[0.06] dark:text-slate-300">esc</kbd>
                  <span>close</span>
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-50 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-950/60 dark:text-emerald-300">
                <TrendingUp className="h-3 w-3" />
                {filtered.length} results
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
