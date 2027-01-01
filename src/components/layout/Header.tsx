"use client";

import { useState, useEffect, useMemo, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import {
  Menu,
  Search,
  Zap,
  ChevronDown,
  Grid3x3,
  Home as HomeIcon,
  Calculator,
  FileText,
  Newspaper,
  Repeat,
  Type,
  Globe,
  Code2,
  DollarSign,
  HeartPulse,
  GraduationCap,
  Sparkles,
  Clock,
  Image as ImageIcon,
  ShieldCheck,
  BarChart3,
  Wrench,
  Heart,
  History,
  ArrowRight,
  User,
  LogIn,
  LogOut,
  UserPlus,
  Flame,
  Database,
  Lightbulb,
  Info,
  Mail,
  GitCompare,
  Cookie,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useRoute } from "@/hooks/use-route";
import { scrollToSection } from "@/lib/routes";
import { useStore } from "@/lib/store";
import {
  categories,
  getCategoryById,
  getPopularTools,
  getToolsByCategory,
  totalToolCount,
} from "@/lib/tools-data";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme-toggle";
import { LogoMark, Wordmark } from "@/components/common/Logo";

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
  Grid3x3,
  Database,
};

function ActiveDot() {
  return (
    <motion.span
      layoutId="header-active-indicator"
      transition={{ type: "spring", stiffness: 460, damping: 36 }}
      className="pointer-events-none absolute bottom-1.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.9)] dark:bg-emerald-400 dark:shadow-[0_0_10px_rgba(52,211,153,0.95)]"
    />
  );
}

const emptySubscribe = () => () => {};

export function Header() {
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const popularTools = useMemo(() => {
    const allPopular = getPopularTools();
    const seen = new Set<string>();
    const diverse: typeof allPopular = [];
    for (const tool of allPopular) {
      if (!seen.has(tool.categoryId)) {
        seen.add(tool.categoryId);
        diverse.push(tool);
        if (diverse.length === 8) break;
      }
    }
    return diverse.length === 8
      ? diverse
      : [...diverse, ...allPopular.filter((t) => !diverse.includes(t))].slice(0, 8);
  }, []);
  const categoryCounts = useMemo(
    () => Object.fromEntries(categories.map((cat) => [cat.id, getToolsByCategory(cat.id).length])),
    []
  );

  const {
    goHome,
    openTools,
    openCategory,
    openTool,
    openFavorites,
    openRecent,
    openBlog,
    openRequestTool,
    openAbout,
    openContact,
    openCompare,
    openStats,
    openPrivacy,
    openTerms,
    openCookies,
    openAdmin,
    favorites,
    recentTools,
    user,
    openAuth,
    openAccount,
    openSignOut,
  } = useStore();
  const { view, categoryId } = useRoute();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openCommandPalette = () => {
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "k", ctrlKey: true, bubbles: true }));
  };

  const isHomeActive = view === "home";
  const isToolsActive = view === "tools";
  const isCategoriesActive = view === "category" && categoryId !== "developer-tools";
  const isBlogActive = view === "blog";
  const isDevActive = view === "category" && categoryId === "developer-tools";
  const isAboutActive = view === "about";
  const isMoreActive = [
    "request-tool",
    "contact",
    "compare",
    "stats",
    "privacy",
    "terms",
    "cookies",
  ].includes(view);
  const isAdminActive = view === "admin";

  const navButtonClass = (active: boolean) =>
    cn(
      "inline-flex items-center gap-1 rounded-md px-1.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.07em] transition-colors xl:px-2",
      active
        ? "text-emerald-700 dark:text-white"
        : "text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
    );

  return (
    <>
      {/* Top Announcement Bar (smooth moving ticker, pauses on hover) */}
      <div
        role="region"
        aria-label="Announcement"
        className="marquee-group w-full overflow-hidden bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-800 text-emerald-50 dark:from-emerald-600 dark:via-emerald-500 dark:to-teal-600 dark:text-white"
      >
        <div className="flex w-max animate-marquee items-center py-1.5 text-xs font-medium tracking-[0.01em]">
          {[0, 1].map((dup) => (
            <div key={dup} aria-hidden={dup === 1} className="flex shrink-0 items-center gap-8 pr-8">
              <span className="inline-flex items-center gap-2 whitespace-nowrap">
                <Zap className="h-3.5 w-3.5 shrink-0 fill-amber-300 text-amber-300" aria-hidden />
                <strong className="font-semibold">{totalToolCount} Free Online Tools</strong>
              </span>
              <span className="opacity-50">•</span>
              <span className="whitespace-nowrap">PDF, Calculators, Finance, Text, SEO &amp; Developer Utilities</span>
              <span className="opacity-50">•</span>
              <span className="whitespace-nowrap">100% Free &amp; Client-Side</span>
              <span className="opacity-50">•</span>
              <span className="whitespace-nowrap">No Sign-Up Required</span>
              <span className="opacity-50">•</span>
              <span className="whitespace-nowrap">Instant Browser Processing</span>
              <span className="opacity-50">•</span>
            </div>
          ))}
        </div>
      </div>

      {/* Full-Width Minimalist Dock Header (Style 02 · Developer Studio) */}
      <header
        className={cn(
          "sticky top-0 z-50 w-full border-b backdrop-blur-xl transition-all duration-300",
          scrolled
            ? "border-[#b7c8bf] bg-[#e2ebe6]/95 shadow-[0_10px_30px_-14px_rgba(17,33,28,0.16)] dark:border-white/[0.1] dark:bg-[#071113]/95 dark:shadow-[0_12px_36px_-12px_rgba(0,0,0,0.75)]"
            : "border-[#c2d1c9] bg-[#e6eee9]/94 dark:border-white/[0.07] dark:bg-[#071113]/92"
        )}
      >
        <div className="mx-auto flex h-14 w-full max-w-[1640px] items-center justify-between gap-2 px-4 sm:px-6 lg:gap-4 lg:px-8">
          {/* Left: Brand + Dev Badge + Version */}
          <button
            type="button"
            onClick={goHome}
            className="flex shrink-0 items-center gap-2 rounded-lg py-1 pr-1 transition-transform hover:scale-[1.015] focus-visible:outline-emerald-500"
          >
            <LogoMark className="h-8 w-8 sm:h-9 sm:w-9" />
            <Wordmark className="text-[17px] sm:text-[18px]" />
            <span
              aria-hidden
              className="hidden items-center justify-center rounded border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold leading-none text-emerald-700 sm:inline-flex dark:border-emerald-400/25 dark:bg-emerald-500/12 dark:text-emerald-400"
            >
              &lt;/&gt;
            </span>
            <span className="hidden items-center rounded border border-slate-200/90 bg-slate-100/90 px-1.5 py-0.5 font-mono text-[10px] font-medium leading-none text-slate-600 sm:inline-flex dark:border-white/[0.1] dark:bg-white/[0.06] dark:text-slate-300">
              v0.2
            </span>
          </button>

          {/* Center: Minimalist Uppercase Navigation */}
          <nav aria-label="Main navigation" className="hidden h-full items-center gap-1 whitespace-nowrap lg:flex xl:gap-2">
            {/* Home */}
            <div className="relative flex h-full items-center">
              <button type="button" onClick={goHome} className={navButtonClass(isHomeActive)}>
                <span>Home</span>
              </button>
              {isHomeActive && <ActiveDot />}
            </div>

            {/* All Tools */}
            <div className="relative flex h-full items-center">
              <button type="button" onClick={openTools} className={navButtonClass(isToolsActive)}>
                <span>All Tools</span>
              </button>
              {isToolsActive && <ActiveDot />}
            </div>

            {/* Categories Mega Dropdown */}
            <div className="relative flex h-full items-center">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    className={cn(
                      navButtonClass(isCategoriesActive),
                      "data-[state=open]:text-slate-950 dark:data-[state=open]:text-white"
                    )}
                  >
                    <span>Categories</span>
                    <ChevronDown className="h-3 w-3 opacity-65 transition-transform duration-200 [[data-state=open]_&]:rotate-180" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  className="w-[94vw] max-w-[740px] rounded-2xl border border-slate-200/90 bg-white/95 p-3 shadow-2xl backdrop-blur-xl sm:w-[740px] dark:border-white/[0.1] dark:bg-[#071113]/95"
                  align="center"
                  sideOffset={8}
                >
                    <div className="mb-2 flex items-center justify-between border-b border-slate-100 px-2 pb-2.5 pt-1 dark:border-white/[0.08]">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                          Tool Categories
                        </span>
                        <span className="inline-flex items-center rounded-full border border-emerald-200/80 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:border-emerald-800/70 dark:bg-emerald-950/60 dark:text-emerald-300">
                          {categories.length} Categories
                        </span>
                      </div>
                      <DropdownMenuItem asChild>
                        <button
                          type="button"
                          onClick={openTools}
                          className="group/btn flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-emerald-600 transition-colors hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
                        >
                          All {totalToolCount} tools
                          <ArrowRight className="h-3 w-3 transition-transform group-hover/btn:translate-x-0.5" />
                        </button>
                      </DropdownMenuItem>
                    </div>

                    <div className="grid grid-cols-1 gap-1.5 p-0.5 sm:grid-cols-2 md:grid-cols-3">
                      {categories.map((cat, idx) => {
                        const Icon = iconMap[cat.iconName] || Grid3x3;
                        const active = view === "category" && categoryId === cat.id;
                        return (
                          <DropdownMenuItem
                            key={cat.id}
                            onClick={() => openCategory(cat.id)}
                            style={{ "--stagger": idx } as React.CSSProperties}
                            className={cn(
                              "tg-stagger-tile group flex cursor-pointer items-center gap-2.5 rounded-xl p-2 transition-all duration-150 active:scale-[0.98]",
                              active
                                ? "bg-emerald-50 dark:bg-emerald-950/50"
                                : "hover:bg-emerald-50/80 focus:bg-emerald-50/80 dark:hover:bg-white/[0.06] dark:focus:bg-white/[0.06]"
                            )}
                          >
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-xs transition-all duration-200 group-hover:scale-110 group-hover:rotate-3 group-hover:shadow-md">
                              <Icon className="h-4 w-4 text-white" />
                            </div>
                            <div className="flex min-w-0 flex-1 flex-col">
                              <div className="flex items-center justify-between gap-1.5">
                                <span className="truncate text-xs font-semibold text-slate-900 group-hover:text-emerald-700 dark:text-slate-100 dark:group-hover:text-emerald-400">
                                  {cat.name}
                                </span>
                                <span className="shrink-0 text-[10px] font-medium tabular-nums text-slate-400 dark:text-slate-500">
                                  {categoryCounts[cat.id]}
                                </span>
                              </div>
                              <span className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                                {cat.description}
                              </span>
                            </div>
                          </DropdownMenuItem>
                        );
                      })}
                    </div>

                    <div className="mt-2 flex items-center justify-between border-t border-slate-100 px-2 pt-2.5 text-[11px] text-slate-500 dark:border-white/[0.08] dark:text-slate-400">
                      <span className="flex items-center gap-1.5">
                        <Sparkles className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                        <span>{totalToolCount} Free Online Tools</span>
                      </span>
                      <span className="text-[10px] text-slate-400 dark:text-slate-500">
                        Instant access · No signup required
                      </span>
                    </div>
                  </DropdownMenuContent>
                </DropdownMenu>
              {isCategoriesActive && <ActiveDot />}
            </div>

              {/* Popular Dropdown */}
              <div className="relative flex h-full items-center">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button
                      type="button"
                      className={cn(
                        navButtonClass(false),
                        "data-[state=open]:text-slate-950 dark:data-[state=open]:text-white"
                      )}
                    >
                      <span>Popular</span>
                      <ChevronDown className="h-3 w-3 opacity-65 transition-transform duration-200 [[data-state=open]_&]:rotate-180" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    className="w-[92vw] max-w-[580px] rounded-2xl border border-slate-200/90 bg-white/95 p-3 shadow-2xl backdrop-blur-xl sm:w-[580px] dark:border-white/[0.1] dark:bg-[#071113]/95"
                    align="center"
                    sideOffset={8}
                  >
                    <div className="mb-2 flex items-center justify-between border-b border-slate-100 px-2 pb-2.5 pt-1 dark:border-white/[0.08]">
                      <div className="flex items-center gap-2">
                        <Flame className="h-3.5 w-3.5 text-orange-500" />
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                          Most Popular Tools
                        </span>
                      </div>
                      <DropdownMenuItem asChild>
                        <button
                          type="button"
                          onClick={() => {
                            goHome();
                            scrollToSection("popular-section");
                          }}
                          className="group/btn flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-emerald-600 transition-colors hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
                        >
                          View all
                          <ArrowRight className="h-3 w-3 transition-transform group-hover/btn:translate-x-0.5" />
                        </button>
                      </DropdownMenuItem>
                    </div>

                    <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                      {popularTools.map((tool, idx) => {
                        const cat = getCategoryById(tool.categoryId);
                        const Icon = (cat && iconMap[cat.iconName]) || Wrench;
                        return (
                          <DropdownMenuItem
                            key={tool.id}
                            onClick={() => openTool(tool.id)}
                            style={{ "--stagger": idx } as React.CSSProperties}
                            className="tg-stagger-tile group flex cursor-pointer items-center gap-2.5 rounded-xl p-2 transition-all duration-150 hover:bg-emerald-50/80 focus:bg-emerald-50/80 active:scale-[0.98] dark:hover:bg-white/[0.06] dark:focus:bg-white/[0.06]"
                          >
                            <div
                              className={cn(
                                "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br text-white shadow-xs transition-all duration-200 group-hover:scale-110 group-hover:rotate-3 group-hover:shadow-md",
                                cat?.color ?? "from-emerald-500 to-teal-600"
                              )}
                            >
                              <Icon className="h-4 w-4 text-white" />
                            </div>
                            <div className="flex min-w-0 flex-1 flex-col">
                              <span className="truncate text-xs font-semibold text-slate-900 group-hover:text-emerald-700 dark:text-slate-100 dark:group-hover:text-emerald-400">
                                {tool.name}
                              </span>
                              <span className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                                {tool.description}
                              </span>
                            </div>
                          </DropdownMenuItem>
                        );
                      })}
                    </div>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              {/* Developers */}
              <div className="relative hidden h-full items-center lg:flex">
                <button
                  type="button"
                  onClick={() => openCategory("developer-tools")}
                  className={navButtonClass(isDevActive)}
                >
                  <span>Developers</span>
                </button>
                {isDevActive && <ActiveDot />}
              </div>

              {/* Blog */}
              <div className="relative flex h-full items-center">
                <button
                  type="button"
                  onClick={() => openBlog()}
                  className={navButtonClass(isBlogActive)}
                >
                  <span>Blog</span>
                </button>
                {isBlogActive && <ActiveDot />}
              </div>

              {/* About (extra wide screens so laptop stays airy) */}
              <div className="relative hidden h-full items-center 2xl:flex">
                <button
                  type="button"
                  onClick={openAbout}
                  className={navButtonClass(isAboutActive)}
                >
                  <span>About</span>
                </button>
                {isAboutActive && <ActiveDot />}
              </div>

              {/* More Pages Dropdown */}
              <div className="relative flex h-full items-center">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button
                      type="button"
                      className={cn(
                        navButtonClass(isMoreActive),
                        "data-[state=open]:text-slate-950 dark:data-[state=open]:text-white"
                      )}
                    >
                      <span>More</span>
                      <ChevronDown className="h-3 w-3 opacity-65 transition-transform duration-200 [[data-state=open]_&]:rotate-180" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    className="w-72 rounded-2xl border border-slate-200/90 bg-white/95 p-2 shadow-2xl backdrop-blur-xl dark:border-white/[0.1] dark:bg-[#071113]/95"
                    align="center"
                    sideOffset={8}
                  >
                    <div className="px-2 pb-1.5 pt-1 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      Pages
                    </div>
                    {[
                      { label: "Request a Tool", desc: "Suggest a new utility", icon: Lightbulb, action: openRequestTool, active: view === "request-tool" },
                      { label: "Compare Tools", desc: "Side-by-side comparison", icon: GitCompare, action: openCompare, active: view === "compare" },
                      { label: "Statistics", desc: "Catalogue overview", icon: BarChart3, action: openStats, active: view === "stats" },
                      { label: "About Us", desc: "Our mission & privacy focus", icon: Info, action: openAbout, active: view === "about" },
                      { label: "Contact Us", desc: "Questions or bug reports", icon: Mail, action: openContact, active: view === "contact" },
                    ].map((item) => (
                      <DropdownMenuItem
                        key={item.label}
                        onClick={item.action}
                        className={cn(
                          "group flex cursor-pointer items-center gap-2.5 rounded-xl p-2 transition-colors",
                          item.active
                            ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
                            : "hover:bg-emerald-50/80 focus:bg-emerald-50/80 dark:hover:bg-white/[0.06] dark:focus:bg-white/[0.06]"
                        )}
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-500/12 dark:text-emerald-400">
                          <item.icon className="h-4 w-4" />
                        </span>
                        <span className="flex min-w-0 flex-col">
                          <span className="text-xs font-semibold text-slate-900 group-hover:text-emerald-700 dark:text-slate-100 dark:group-hover:text-emerald-400">
                            {item.label}
                          </span>
                          <span className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                            {item.desc}
                          </span>
                        </span>
                      </DropdownMenuItem>
                    ))}
                    <DropdownMenuSeparator className="my-1.5 dark:bg-white/[0.08]" />
                    <div className="px-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      Legal
                    </div>
                    <div className="grid grid-cols-1 gap-0.5">
                      {[
                        { label: "Privacy Policy", icon: ShieldCheck, action: openPrivacy, active: view === "privacy" },
                        { label: "Terms of Service", icon: FileText, action: openTerms, active: view === "terms" },
                        { label: "Cookie Policy", icon: Cookie, action: openCookies, active: view === "cookies" },
                      ].map((item) => (
                        <DropdownMenuItem
                          key={item.label}
                          onClick={item.action}
                          className={cn(
                            "flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium",
                            item.active
                              ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
                              : "text-slate-600 hover:bg-emerald-50/80 dark:text-slate-300 dark:hover:bg-white/[0.06]"
                          )}
                        >
                          <item.icon className="h-3.5 w-3.5 text-slate-400" />
                          <span>{item.label}</span>
                        </DropdownMenuItem>
                      ))}
                    </div>
                  </DropdownMenuContent>
                </DropdownMenu>
                {isMoreActive && <ActiveDot />}
              </div>

              {/* Admin Panel (ADMIN only) */}
              {mounted && user?.role === "ADMIN" && (
                <div className="relative flex h-full items-center pl-1">
                  <button
                    type="button"
                    onClick={openAdmin}
                    className={cn(
                      "flex items-center gap-1.5 rounded-md border px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.06em] transition-all",
                      isAdminActive
                        ? "border-amber-500 bg-amber-500 text-white shadow-sm"
                        : "border-amber-300/70 bg-amber-50/80 text-amber-800 hover:bg-amber-100 dark:border-amber-700/60 dark:bg-amber-950/50 dark:text-amber-300 dark:hover:bg-amber-900/50"
                    )}
                    aria-label="Admin Panel"
                  >
                    <ShieldCheck className="h-3 w-3" />
                    <span className="hidden xl:inline">Admin</span>
                  </button>
                </div>
              )}
            </nav>

          {/* Right: Search + Utility Icons + Auth */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {/* Search Box (md tablet & xl+ desktop) */}
            <button
              type="button"
              onClick={openCommandPalette}
              className="hidden h-8 w-44 items-center justify-between gap-2 rounded-md border border-slate-200/90 bg-slate-50/90 px-2.5 text-[11px] text-slate-500 transition-all hover:border-emerald-500/60 hover:bg-white md:flex lg:hidden xl:flex xl:w-44 2xl:w-56 dark:border-white/[0.1] dark:bg-white/[0.03] dark:text-slate-400 dark:hover:border-emerald-500/50 dark:hover:bg-white/[0.06]"
              aria-label="Search tools (Ctrl+K)"
              title="Search tools (Ctrl+K)"
            >
              <span className="flex min-w-0 items-center gap-1.5">
                <Search className="h-3.5 w-3.5 shrink-0 text-slate-400 dark:text-slate-500" />
                <span className="truncate font-normal">Search tools...</span>
              </span>
              <kbd className="shrink-0 rounded border border-slate-200/80 bg-white px-1 py-0.5 font-mono text-[9px] font-medium leading-none text-slate-500 dark:border-white/[0.1] dark:bg-white/[0.06] dark:text-slate-400">
                ⌘K
              </kbd>
            </button>

            {/* Compact Search Icon (mobile & lg breakpoint) */}
            <Button
              variant="ghost"
              size="icon"
              onClick={openCommandPalette}
              className="h-8 w-8 rounded-md text-slate-600 hover:bg-slate-100 hover:text-slate-900 md:hidden lg:inline-flex xl:hidden dark:text-slate-300 dark:hover:bg-white/[0.08] dark:hover:text-white"
              aria-label="Search tools"
              title="Search tools (Ctrl+K)"
            >
              <Search className="h-4 w-4" />
            </Button>

            {/* Favorites */}
            <Button
              variant="ghost"
              size="icon"
              onClick={openFavorites}
              className="relative hidden h-8 w-8 rounded-md text-slate-600 hover:bg-rose-50 hover:text-rose-500 sm:inline-flex dark:text-slate-300 dark:hover:bg-rose-950/40 dark:hover:text-rose-400"
              aria-label="View favorites"
              title="Favorites"
            >
              <Heart className="h-4 w-4" />
              {mounted && favorites.length > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-rose-500 px-1 text-[9px] font-bold leading-none text-white ring-2 ring-white dark:ring-[#071113]">
                  {favorites.length}
                </span>
              )}
            </Button>

            {/* Theme Toggle */}
            <ThemeToggle />

            {/* Auth Actions / User Profile */}
            {mounted && user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    className="hidden h-8 items-center gap-2 rounded-md border border-emerald-500/35 bg-emerald-50/70 pl-1 pr-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-emerald-100/80 sm:flex dark:border-emerald-500/30 dark:bg-emerald-950/45 dark:text-slate-100 dark:hover:bg-emerald-900/50"
                  >
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="h-6 w-6 rounded bg-white object-cover dark:bg-slate-900"
                    />
                    <span className="hidden max-w-[92px] truncate xl:inline">{user.name}</span>
                    <ChevronDown className="h-3 w-3 opacity-60" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  className="w-60 rounded-2xl border border-slate-200/90 bg-white/95 p-2 shadow-2xl backdrop-blur-xl dark:border-white/[0.1] dark:bg-[#071113]/95"
                  align="end"
                  sideOffset={8}
                >
                  <div className="flex items-center gap-3 p-2">
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="h-10 w-10 rounded-xl bg-slate-100 object-cover dark:bg-slate-800"
                    />
                    <div className="flex min-w-0 flex-col">
                      <span className="truncate text-sm font-bold text-slate-900 dark:text-white">
                        {user.name}
                      </span>
                      <span className="truncate text-xs text-slate-500 dark:text-slate-400">
                        {user.email}
                      </span>
                    </div>
                  </div>
                  <DropdownMenuSeparator className="dark:bg-white/[0.08]" />
                  {user.role === "ADMIN" && (
                    <DropdownMenuItem
                      onClick={openAdmin}
                      className="mb-1 flex cursor-pointer items-center gap-2.5 rounded-xl border border-amber-200 bg-amber-50/80 p-2 font-semibold text-amber-800 dark:border-amber-800/70 dark:bg-amber-950/40 dark:text-amber-300"
                    >
                      <ShieldCheck className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                      <span>Admin Dashboard</span>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem
                    onClick={openAccount}
                    className="flex cursor-pointer items-center gap-2.5 rounded-xl p-2"
                  >
                    <User className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    <span>My Profile</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={openFavorites}
                    className="flex cursor-pointer items-center gap-2.5 rounded-xl p-2"
                  >
                    <Heart className="h-4 w-4 text-rose-500" />
                    <span>Favorites ({favorites.length})</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={openRecent}
                    className="flex cursor-pointer items-center gap-2.5 rounded-xl p-2"
                  >
                    <History className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                    <span>Recent Activity ({recentTools.length})</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="dark:bg-white/[0.08]" />
                  <DropdownMenuItem
                    onClick={openSignOut}
                    className="flex cursor-pointer items-center gap-2.5 rounded-xl p-2 text-rose-600 focus:bg-rose-50 focus:text-rose-700 dark:text-rose-400 dark:focus:bg-rose-950/40 dark:focus:text-rose-300"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Sign Out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="hidden items-center gap-1.5 sm:flex">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => openAuth("login")}
                  className="h-8 rounded-md px-2.5 text-[12px] font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-200 dark:hover:bg-white/[0.07] dark:hover:text-white"
                >
                  Sign In
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => openAuth("register")}
                  className="h-8 rounded-md border-emerald-500/45 bg-emerald-500/12 px-3.5 text-[12px] font-semibold text-emerald-700 transition-all hover:border-emerald-500/75 hover:bg-emerald-500/20 hover:text-emerald-800 dark:border-emerald-400/45 dark:bg-emerald-500/12 dark:text-emerald-300 dark:hover:border-emerald-400/75 dark:hover:bg-emerald-500/22 dark:hover:text-emerald-200"
                >
                  Register
                </Button>
              </div>
            )}

            {/* Mobile Menu Trigger */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 rounded-md text-slate-700 hover:bg-slate-100 lg:hidden dark:text-slate-200 dark:hover:bg-white/[0.08]"
                  aria-label="Open menu"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-[320px] overflow-y-auto p-6 sm:w-[370px] dark:border-white/[0.08] dark:bg-[#0e191f]"
              >
                <SheetHeader>
                  <SheetTitle className="flex items-center gap-2.5 text-left">
                    <LogoMark className="h-10 w-10" />
                    <div>
                      <Wordmark className="block text-lg" />
                      <div className="text-xs font-normal text-slate-500 dark:text-slate-400">
                        {totalToolCount} Free Online Tools
                      </div>
                    </div>
                  </SheetTitle>
                </SheetHeader>

                {/* Mobile Auth Card */}
                <div className="mb-2 mt-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-white/[0.08] dark:bg-white/[0.03]">
                  {mounted && user ? (
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setMobileOpen(false);
                          openAccount();
                        }}
                        className="flex min-w-0 items-center gap-3 text-left"
                        title="My Profile"
                      >
                        <img
                          src={user.avatar}
                          alt={user.name}
                          className="h-9 w-9 rounded-xl bg-white object-cover dark:bg-slate-900"
                        />
                        <div className="flex min-w-0 flex-col">
                          <span className="truncate text-xs font-bold text-slate-900 dark:text-white">
                            {user.name}
                          </span>
                          <span className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                            {user.email}
                          </span>
                        </div>
                      </button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => {
                          setMobileOpen(false);
                          openSignOut();
                        }}
                        className="h-8 w-8 shrink-0 rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                        title="Sign Out"
                      >
                        <LogOut className="h-4 w-4" />
                      </Button>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-2">
                      <Button
                        size="sm"
                        onClick={() => {
                          openAuth("login");
                          setMobileOpen(false);
                        }}
                        variant="outline"
                        className="w-full justify-center rounded-xl text-xs"
                      >
                        <LogIn className="mr-1.5 h-3.5 w-3.5" />
                        Sign In
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => {
                          openAuth("register");
                          setMobileOpen(false);
                        }}
                        className="w-full justify-center rounded-xl bg-emerald-600 text-xs font-semibold text-white hover:bg-emerald-500 dark:bg-emerald-500 dark:hover:bg-emerald-400"
                      >
                        <UserPlus className="mr-1.5 h-3.5 w-3.5" />
                        Register Free Account
                      </Button>
                    </div>
                  )}
                </div>

                {/* Mobile Primary Links */}
                <div className="mt-4 flex flex-col gap-1">
                  {mounted && user?.role === "ADMIN" && (
                    <button
                      type="button"
                      onClick={() => {
                        openAdmin();
                        setMobileOpen(false);
                      }}
                      className="flex items-center gap-3 rounded-xl border border-amber-300/60 bg-amber-50 px-3.5 py-2.5 text-sm font-semibold text-amber-800 dark:border-amber-700/60 dark:bg-amber-950/40 dark:text-amber-300"
                    >
                      <ShieldCheck className="h-4 w-4" /> Admin Control Panel
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      goHome();
                      setMobileOpen(false);
                    }}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                      isHomeActive
                        ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400"
                        : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/[0.06]"
                    )}
                  >
                    <HomeIcon className="h-4 w-4" /> Home
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      openTools();
                      setMobileOpen(false);
                    }}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                      isToolsActive
                        ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400"
                        : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/[0.06]"
                    )}
                  >
                    <Wrench className="h-4 w-4 text-emerald-600 dark:text-emerald-400" /> All Tools ({totalToolCount})
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      goHome();
                      scrollToSection("popular-section");
                      setMobileOpen(false);
                    }}
                    className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/[0.06]"
                  >
                    <Flame className="h-4 w-4 text-orange-500" /> Popular Tools
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      openBlog();
                      setMobileOpen(false);
                    }}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                      isBlogActive
                        ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400"
                        : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/[0.06]"
                    )}
                  >
                    <Newspaper className="h-4 w-4" /> Blog
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      openCategory("developer-tools");
                      setMobileOpen(false);
                    }}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                      isDevActive
                        ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400"
                        : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/[0.06]"
                    )}
                  >
                    <Code2 className="h-4 w-4" /> API / Dev
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      openFavorites();
                      setMobileOpen(false);
                    }}
                    className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/[0.06]"
                  >
                    <span className="flex items-center gap-3">
                      <Heart className="h-4 w-4 text-rose-500" /> Favorites
                    </span>
                    {mounted && favorites.length > 0 && (
                      <span className="rounded-full bg-rose-500/15 px-2 py-0.5 text-xs font-semibold text-rose-600 dark:text-rose-400">
                        {favorites.length}
                      </span>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      openRecent();
                      setMobileOpen(false);
                    }}
                    className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/[0.06]"
                  >
                    <span className="flex items-center gap-3">
                      <History className="h-4 w-4 text-teal-600 dark:text-teal-400" /> Recently Used
                    </span>
                    {mounted && recentTools.length > 0 && (
                      <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                        {recentTools.length}
                      </span>
                    )}
                  </button>

                  <div className="mt-4 border-t border-slate-200/80 pt-4 dark:border-white/[0.08]">
                    <div className="px-3.5 pb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                      Pages &amp; Info
                    </div>
                    <div className="grid grid-cols-1 gap-1">
                      {[
                        { label: "Request a Tool", icon: Lightbulb, action: openRequestTool, active: view === "request-tool" },
                        { label: "Compare Tools", icon: GitCompare, action: openCompare, active: view === "compare" },
                        { label: "Statistics", icon: BarChart3, action: openStats, active: view === "stats" },
                        { label: "About Us", icon: Info, action: openAbout, active: view === "about" },
                        { label: "Contact Us", icon: Mail, action: openContact, active: view === "contact" },
                      ].map((item) => (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => {
                            item.action();
                            setMobileOpen(false);
                          }}
                          className={cn(
                            "flex items-center gap-3 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors",
                            item.active
                              ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400"
                              : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/[0.06]"
                          )}
                        >
                          <item.icon className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                          <span>{item.label}</span>
                        </button>
                      ))}
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5 px-3.5">
                      {[
                        { label: "Privacy", action: openPrivacy, active: view === "privacy" },
                        { label: "Terms", action: openTerms, active: view === "terms" },
                        { label: "Cookies", action: openCookies, active: view === "cookies" },
                      ].map((item) => (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => {
                            item.action();
                            setMobileOpen(false);
                          }}
                          className={cn(
                            "rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors",
                            item.active
                              ? "border-emerald-400 bg-emerald-50 text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-950/50 dark:text-emerald-300"
                              : "border-slate-200 text-slate-600 hover:border-emerald-300 hover:text-emerald-700 dark:border-white/[0.1] dark:text-slate-400"
                          )}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 border-t border-slate-200/80 pt-4 dark:border-white/[0.08]">
                    <div className="px-3.5 pb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                      All Tool Categories
                    </div>
                    <div className="grid grid-cols-1 gap-1">
                      {categories.map((cat) => {
                        const Icon = iconMap[cat.iconName] || Grid3x3;
                        return (
                          <button
                            type="button"
                            key={cat.id}
                            onClick={() => {
                              openCategory(cat.id);
                              setMobileOpen(false);
                            }}
                            className="flex items-center justify-between gap-2 rounded-xl px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-emerald-50 hover:text-emerald-700 dark:text-slate-300 dark:hover:bg-white/[0.06] dark:hover:text-emerald-400"
                          >
                            <span className="flex min-w-0 items-center gap-3">
                              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 text-white">
                                <Icon className="h-3.5 w-3.5 text-white" />
                              </span>
                              <span className="truncate">{cat.name}</span>
                            </span>
                            <span className="shrink-0 text-xs tabular-nums text-slate-400 dark:text-slate-500">
                              {categoryCounts[cat.id]}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Thin Developer Studio Status Sub-Bar */}
        <div className="border-t border-slate-100/90 bg-slate-50/70 dark:border-white/[0.06] dark:bg-black/25">
          <div className="mx-auto flex h-7 w-full max-w-[1640px] items-center justify-between gap-4 px-4 font-mono text-[10px] tracking-[0.02em] text-slate-500 sm:px-6 lg:px-8 dark:text-slate-400">
            <div className="flex min-w-0 items-center gap-2">
              <span className="relative flex h-1.5 w-1.5 shrink-0" aria-hidden>
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
              </span>
              <span className="truncate">
                Status: <span className="font-medium text-emerald-700 dark:text-emerald-400">100% Online</span> · Client-Side Processing
              </span>
            </div>
            <div className="hidden shrink-0 items-center gap-2 md:flex">
              <span>{totalToolCount} Tools Available</span>
              <span className="opacity-40">·</span>
              <span>No Sign-Up Required</span>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
