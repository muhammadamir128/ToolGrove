"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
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
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-[100] flex items-start justify-center p-4 pt-[10vh] sm:pt-[15vh]"
          onClick={close}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" />

          {/* Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 shadow-[0_24px_64px_-16px_rgba(15,23,42,0.28)] backdrop-blur-xl dark:border-white/[0.1] dark:bg-[#0c1620]/95 dark:shadow-[0_28px_72px_-16px_rgba(0,0,0,0.75)]"
          >
            {/* Search input */}
            <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3.5 dark:border-white/[0.08]">
              <Search className="h-5 w-5 flex-shrink-0 text-slate-400" />
              <input
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={onKeyDown}
                placeholder="Search tools, categories, or actions..."
                className="flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
              />
              <kbd className="hidden items-center gap-0.5 rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-medium text-slate-500 dark:border-slate-700 dark:bg-slate-800 sm:flex">
                ESC
              </kbd>
              <button
                onClick={close}
                className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Category filter pills */}
            <div className="relative border-b border-slate-100 dark:border-white/[0.08]">
              <div
                onWheel={(e) => {
                  if (e.deltaY !== 0) {
                    e.currentTarget.scrollLeft += e.deltaY;
                  }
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
                    "shrink-0 rounded-full border px-3 py-1 text-[11px] font-semibold transition-all",
                    !activeCategory
                      ? "border-emerald-500 bg-emerald-600 text-white shadow-xs dark:bg-emerald-500 dark:text-slate-950"
                      : "border-slate-200/80 bg-slate-100/80 text-slate-600 hover:border-slate-300 hover:bg-slate-200/80 dark:border-white/[0.08] dark:bg-white/[0.05] dark:text-slate-300 dark:hover:bg-white/[0.1]"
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
                      "shrink-0 rounded-full border px-3 py-1 text-[11px] font-semibold transition-all",
                      activeCategory === cat.id
                        ? "border-transparent bg-gradient-to-r text-white shadow-xs " + cat.color
                        : "border-slate-200/80 bg-slate-100/80 text-slate-600 hover:border-slate-300 hover:bg-slate-200/80 dark:border-white/[0.08] dark:bg-white/[0.05] dark:text-slate-300 dark:hover:bg-white/[0.1]"
                    )}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
              <div
                aria-hidden
                className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white to-transparent dark:from-[#0c1620]"
              />
            </div>

            {/* Results */}
            <div className="max-h-[58vh] overflow-y-auto scrollbar-thin p-2 pr-1.5">
              {flatWithGroupFlags.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800">
                    <Search className="h-6 w-6 text-slate-400" />
                  </div>
                  <p className="mt-3 text-sm font-medium text-slate-700 dark:text-slate-300">
                    No results found
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Try a different search term
                  </p>
                </div>
              ) : (
                flatWithGroupFlags.map(({ item, isFirstInGroup, groupLabel }, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <div key={item.id}>
                      {isFirstInGroup && groupLabel && (
                        <div className="px-2 pb-1 pt-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                          {groupLabel}
                        </div>
                      )}
                      <button
                        onClick={() => runItem(item)}
                        onMouseEnter={() => setActiveIndex(idx)}
                        className={cn(
                          "flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left transition-colors",
                          isActive
                            ? "bg-emerald-50 dark:bg-emerald-950/40"
                            : "hover:bg-slate-50 dark:hover:bg-slate-800/50"
                        )}
                      >
                        <div
                          className={cn(
                            "flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg text-white",
                            item.color
                              ? `bg-gradient-to-br ${item.color}`
                              : "bg-gradient-to-br from-slate-400 to-slate-500"
                          )}
                        >
                          <item.icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <span className="truncate text-sm font-medium text-slate-900 dark:text-white">
                              {item.label}
                            </span>
                            {item.type === "recent" && (
                              <Clock className="h-3 w-3 flex-shrink-0 text-emerald-500" />
                            )}
                            {item.type === "favorite" && (
                              <Heart className="h-3 w-3 flex-shrink-0 fill-rose-500 text-rose-500" />
                            )}
                          </div>
                          <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                            {item.description}
                          </p>
                        </div>
                        {isActive && (
                          <CornerDownLeft className="h-3.5 w-3.5 flex-shrink-0 text-emerald-500" />
                        )}
                      </button>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-slate-100 px-4 py-2.5 dark:border-white/[0.08]">
              <div className="flex items-center gap-3 text-[11px] text-slate-400">
                <span className="flex items-center gap-1">
                  <kbd className="rounded border border-slate-200 bg-slate-50 px-1 py-0.5 font-medium dark:border-slate-700 dark:bg-slate-800">↑</kbd>
                  <kbd className="rounded border border-slate-200 bg-slate-50 px-1 py-0.5 font-medium dark:border-slate-700 dark:bg-slate-800">↓</kbd>
                  navigate
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="rounded border border-slate-200 bg-slate-50 px-1 py-0.5 font-medium dark:border-slate-700 dark:bg-slate-800">↵</kbd>
                  select
                </span>
              </div>
              <span className="flex items-center gap-1 text-[11px] text-slate-400">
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
