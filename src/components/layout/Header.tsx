"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Search,
  Zap,
  ChevronDown,
  TreePine,
  Grid3x3,
  Home as HomeIcon,
  Calculator,
  FileText,
  PenTool,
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
import { categories, totalToolCount } from "@/lib/tools-data";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme-toggle";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Calculator, FileText, Repeat, Type, Globe, Code2, DollarSign,
  HeartPulse, GraduationCap, Sparkles, Clock, Image: ImageIcon,
  ShieldCheck, BarChart3, Wrench, Grid3x3,
};

export function Header() {
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchVal, setSearchVal] = useState("");

  useEffect(() => {
    setMounted(true);
  }, []);

  const {
    goHome,
    openCategory,
    openSearch,
    openFavorites,
    openRecent,
    openBlog,
    openAdmin,
    favorites,
    recentTools,
    user,
    openAuthModal,
    openProfileModal,
    openSignOutModal,
    logout,
  } = useStore();
  const { view } = useRoute();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchVal.trim()) {
      openSearch(searchVal.trim());
      setShowSearch(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Announcement bar - Full width */}
      <div className="w-full bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600 text-white">
        <div className="mx-auto flex w-full max-w-[1720px] items-center justify-between px-4 py-1.5 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Zap className="h-3.5 w-3.5 flex-shrink-0 animate-pulse text-amber-300" />
            <span className="font-medium hidden sm:inline">
              <strong>{totalToolCount} Free Tools:</strong> PDF, Calculators, Finance, Text, SEO, Developers & more.
            </span>
            <span className="font-medium sm:hidden">
              {totalToolCount} Free Online Utilities
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-100">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400"></span>
              </span>
              100% Free & Fast
            </span>
            <span className="text-[11px] text-emerald-200 hidden md:inline">• Instant Access</span>
          </div>
        </div>
      </div>

      {/* Main nav - Full width fluid */}
      <div
        className={cn(
          "w-full border-b backdrop-blur-xl transition-all duration-300",
          scrolled
            ? "bg-white/95 dark:bg-slate-950/95 shadow-sm"
            : "bg-white/85 dark:bg-slate-950/85"
        )}
      >
        <div className="mx-auto flex h-16 w-full max-w-[1720px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 xl:px-10">
          {/* Logo */}
          <button
            onClick={goHome}
            className="flex items-center gap-2.5 transition-transform hover:scale-[1.02] flex-shrink-0"
          >
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 shadow-md shadow-emerald-500/25">
              <TreePine className="h-6 w-6 text-white" />
            </div>
            <div className="flex flex-col text-left leading-none">
              <span className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
                Tools<span className="text-emerald-600 dark:text-emerald-400">Grove</span>
              </span>
              <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                {totalToolCount} Online Tools
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden items-center gap-1 whitespace-nowrap xl:gap-1.5 lg:flex">
            <button
              onClick={goHome}
              className={cn(
                "flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                view === "home"
                  ? "bg-emerald-50 text-emerald-700 font-semibold dark:bg-emerald-950/50 dark:text-emerald-400"
                  : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              )}
            >
              <HomeIcon className="h-4 w-4" />
              Home
            </button>

            {/* Categories Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800">
                  <Grid3x3 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  Categories
                  <ChevronDown className="h-3.5 w-3.5 opacity-70" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="w-[94vw] max-w-[720px] sm:w-[720px] p-3 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-2xl"
                align="start"
                sideOffset={8}
              >
                {/* Header */}
                <div className="flex items-center justify-between px-2 py-1 pb-2 border-b border-slate-100 dark:border-slate-800/80 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                      Tool Categories
                    </span>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/70 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/60">
                      {categories.length} Categories
                    </span>
                  </div>
                  <DropdownMenuItem asChild>
                    <button
                      type="button"
                      onClick={() => {
                        goHome();
                        scrollToSection("categories-section");
                      }}
                      className="text-xs font-medium text-slate-500 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400 transition-colors flex items-center gap-1 group/btn cursor-pointer"
                    >
                      Explore all
                      <ArrowRight className="h-3 w-3 transition-transform group-hover/btn:translate-x-0.5" />
                    </button>
                  </DropdownMenuItem>
                </div>

                {/* Categories 3-column grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-1.5 p-0.5">
                  {categories.map((cat) => {
                    const Icon = iconMap[cat.iconName] || Grid3x3;
                    return (
                      <DropdownMenuItem
                        key={cat.id}
                        onClick={() => openCategory(cat.id)}
                        className="group flex items-center gap-2.5 rounded-xl p-2 cursor-pointer transition-all duration-150 hover:bg-emerald-50/80 dark:hover:bg-emerald-950/40 focus:bg-emerald-50/80 dark:focus:bg-emerald-950/40"
                      >
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-xs group-hover:scale-105 group-hover:shadow-md group-hover:shadow-emerald-500/20 transition-all">
                          <Icon className="h-4 w-4 text-white" />
                        </div>
                        <div className="flex flex-col min-w-0 flex-1">
                          <span className="text-xs font-semibold text-slate-900 dark:text-slate-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 truncate">
                            {cat.name}
                          </span>
                          <span className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                            {cat.description}
                          </span>
                        </div>
                      </DropdownMenuItem>
                    );
                  })}
                </div>

                {/* Footer bar */}
                <div className="mt-2 pt-2 border-t border-slate-100 dark:border-slate-800/80 px-2 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                    <span>{totalToolCount} Free Online Tools</span>
                  </span>
                  <span className="text-[10px] text-slate-400 dark:text-slate-500">
                    Instant access • No signup required
                  </span>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Quick Categories */}
            <button
              onClick={() => openCategory("calculators")}
              className="hidden min-[1720px]:flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <Calculator className="h-4 w-4 text-emerald-600" />
              Calculators
            </button>
            <button
              onClick={() => openCategory("pdf-tools")}
              className="hidden min-[1440px]:flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <FileText className="h-4 w-4 text-rose-500" />
              PDF Tools
            </button>
            <button
              onClick={() => openCategory("developer-tools")}
              className="hidden min-[1720px]:flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <Code2 className="h-4 w-4 text-indigo-500" />
              Developer
            </button>
            <button
              onClick={() => openCategory("text-tools")}
              className="hidden min-[1440px]:flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <PenTool className="h-4 w-4 text-teal-500" />
              Text Tools
            </button>

            {/* Blog */}
            <button
              onClick={() => openBlog()}
              className={cn(
                "flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                view === "blog"
                  ? "bg-emerald-50 text-emerald-700 font-semibold dark:bg-emerald-950/50 dark:text-emerald-400"
                  : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              )}
            >
              <Newspaper className="h-4 w-4 text-blue-500" />
              Blog
            </button>

            {/* Admin Panel Button (Exclusive for ADMIN role) */}
            {user?.role === "ADMIN" && (
              <button
                onClick={() => openAdmin()}
                className={cn(
                  "flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-bold transition-all",
                  view === "admin"
                    ? "bg-amber-500 text-white shadow-md"
                    : "text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-300 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800"
                )}
                aria-label="Admin Panel"
              >
                <ShieldCheck className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                <span className="hidden xl:inline">Admin Panel</span>
              </button>
            )}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
            {/* Search Trigger */}
            <button
              onClick={() => setShowSearch(!showSearch)}
              className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50/80 px-3 py-1.5 text-xs text-slate-500 transition-colors hover:border-emerald-400 hover:bg-white dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-emerald-600"
              aria-label="Search tools"
              title="Search tools (Ctrl+K)"
            >
              <Search className="h-4 w-4 text-slate-400" />
              <span className="hidden md:inline lg:hidden xl:inline whitespace-nowrap font-medium">Search tools...</span>
              <kbd className="hidden xl:inline rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-400 dark:border-slate-700 dark:bg-slate-800">
                ⌘K
              </kbd>
            </button>

            {/* Favorites button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={openFavorites}
              className="relative hidden sm:inline-flex rounded-full text-slate-700 dark:text-slate-300 hover:bg-rose-50 hover:text-rose-500 dark:hover:bg-rose-950/30 h-9 w-9"
              aria-label="View favorites"
              title="Favorites"
            >
              <Heart className="h-4 w-4" />
              {mounted && favorites.length > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">
                  {favorites.length}
                </span>
              )}
            </Button>

            {/* Recent button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={openRecent}
              className="relative hidden sm:inline-flex rounded-full text-slate-700 dark:text-slate-300 hover:bg-emerald-50 hover:text-emerald-600 dark:hover:bg-emerald-950/50 h-9 w-9"
              aria-label="View recently used"
              title="Recently Used"
            >
              <History className="h-4 w-4" />
              {mounted && recentTools.length > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-emerald-500 px-1 text-[10px] font-bold text-white">
                  {recentTools.length}
                </span>
              )}
            </Button>

            {/* Theme toggle */}
            <ThemeToggle />

            {/* Authentication UI / User Profile Dropdown */}
            {mounted && user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="hidden sm:flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-50/70 p-1 pl-1 pr-2.5 text-xs font-semibold text-slate-800 hover:bg-emerald-100/80 transition-all dark:bg-emerald-950/40 dark:text-slate-200 dark:border-emerald-800">
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="h-7 w-7 rounded-full bg-white object-cover shadow-xs dark:bg-slate-900"
                    />
                    <span className="hidden md:inline lg:hidden xl:inline max-w-[100px] truncate">{user.name}</span>
                    <ChevronDown className="h-3 w-3 text-slate-400" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-60 p-2" align="end">
                  <div className="flex items-center gap-3 p-2">
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="h-10 w-10 rounded-xl bg-slate-100 object-cover dark:bg-slate-800"
                    />
                    <div className="flex flex-col min-w-0">
                      <span className="text-sm font-bold text-slate-900 dark:text-white truncate">
                        {user.name}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {user.email}
                      </span>
                    </div>
                  </div>
                  <DropdownMenuSeparator />
                  {user.role === "ADMIN" && (
                    <DropdownMenuItem
                      onClick={openAdmin}
                      className="flex items-center gap-2.5 p-2 rounded-lg cursor-pointer bg-amber-50/80 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300 font-bold mb-1 border border-amber-200 dark:border-amber-800"
                    >
                      <ShieldCheck className="h-4 w-4 text-amber-600" />
                      <span>Admin Dashboard</span>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem
                    onClick={openProfileModal}
                    className="flex items-center gap-2.5 p-2 rounded-lg cursor-pointer"
                  >
                    <User className="h-4 w-4 text-emerald-600" />
                    <span>My Profile</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={openFavorites}
                    className="flex items-center gap-2.5 p-2 rounded-lg cursor-pointer"
                  >
                    <Heart className="h-4 w-4 text-rose-500" />
                    <span>Favorite Tools ({favorites.length})</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={openRecent}
                    className="flex items-center gap-2.5 p-2 rounded-lg cursor-pointer"
                  >
                    <History className="h-4 w-4 text-teal-600" />
                    <span>Recent Activity ({recentTools.length})</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={openSignOutModal}
                    className="flex items-center gap-2.5 p-2 rounded-lg cursor-pointer text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Sign Out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="hidden sm:flex items-center gap-1.5">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => openAuthModal("login")}
                  className="h-9 px-3 text-xs font-semibold text-slate-700 hover:text-emerald-700 hover:bg-emerald-50 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <LogIn className="mr-1.5 h-3.5 w-3.5" />
                  Sign In
                </Button>
                <Button
                  size="sm"
                  onClick={() => openAuthModal("register")}
                  className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md hover:shadow-lg transition-all h-9 px-3.5 text-xs font-semibold rounded-xl"
                >
                  <UserPlus className="mr-1.5 h-3.5 w-3.5" />
                  Register
                </Button>
              </div>
            )}

            {/* Mobile menu trigger */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden rounded-lg h-9 w-9" aria-label="Open menu">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[320px] sm:w-[380px] overflow-y-auto p-6">
                <SheetHeader>
                  <SheetTitle className="flex items-center gap-2.5 text-left">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-sm">
                      <TreePine className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-base font-bold text-slate-900 dark:text-white">ToolsGrove</div>
                      <div className="text-xs font-normal text-slate-500">{totalToolCount} Free Online Tools</div>
                    </div>
                  </SheetTitle>
                </SheetHeader>

                {/* Mobile User Profile or Login CTA */}
                <div className="mt-4 mb-2 rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-900/60">
                  {mounted && user ? (
                    <div className="flex items-center justify-between">
                      <button
                        onClick={() => {
                          setMobileOpen(false);
                          openProfileModal();
                        }}
                        className="flex items-center gap-3 min-w-0 text-left"
                        title="My Profile"
                      >
                        <img
                          src={user.avatar}
                          alt={user.name}
                          className="h-9 w-9 rounded-xl bg-white object-cover dark:bg-slate-950 shadow-xs"
                        />
                        <div className="flex flex-col min-w-0">
                          <span className="text-xs font-bold text-slate-900 dark:text-white truncate">{user.name}</span>
                          <span className="text-[11px] text-slate-500 truncate">{user.email}</span>
                        </div>
                      </button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => {
                          setMobileOpen(false);
                          openSignOutModal();
                        }}
                        className="text-rose-500 h-8 w-8 rounded-lg"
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
                          openAuthModal("login");
                          setMobileOpen(false);
                        }}
                        variant="outline"
                        className="w-full justify-center text-xs rounded-xl"
                      >
                        <LogIn className="mr-1.5 h-3.5 w-3.5" />
                        Sign In to Account
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => {
                          openAuthModal("register");
                          setMobileOpen(false);
                        }}
                        className="w-full justify-center bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-xs rounded-xl"
                      >
                        <UserPlus className="mr-1.5 h-3.5 w-3.5" />
                        Create Free Account
                      </Button>
                    </div>
                  )}
                </div>

                <div className="mt-4 flex flex-col gap-1.5">
                  {mounted && user?.role === "ADMIN" && (
                    <button
                      onClick={() => { openAdmin(); setMobileOpen(false); }}
                      className="flex items-center gap-3 rounded-xl bg-amber-500/15 border border-amber-300/60 px-3.5 py-2.5 text-sm font-bold text-amber-800 dark:text-amber-300 dark:bg-amber-950/40"
                    >
                      <ShieldCheck className="h-4 w-4 text-amber-600" /> Admin Control Panel
                    </button>
                  )}

                  <button
                    onClick={() => { goHome(); setMobileOpen(false); }}
                    className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <HomeIcon className="h-4 w-4 text-emerald-600" /> Home
                  </button>

                  <button
                    onClick={() => { openBlog(); setMobileOpen(false); }}
                    className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <Newspaper className="h-4 w-4 text-blue-500" /> Blog & Guides
                  </button>

                  <button
                    onClick={() => { openFavorites(); setMobileOpen(false); }}
                    className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <Heart className="h-4 w-4 text-rose-500" /> Favorites{mounted && favorites.length > 0 ? ` (${favorites.length})` : ""}
                  </button>

                  <button
                    onClick={() => { openRecent(); setMobileOpen(false); }}
                    className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <History className="h-4 w-4 text-teal-600" /> Recently Used
                  </button>

                  <div className="mt-4 border-t pt-4">
                    <div className="px-3.5 pb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                      All Tool Categories
                    </div>
                    <div className="grid grid-cols-1 gap-1">
                      {categories.map((cat) => {
                        const Icon = iconMap[cat.iconName] || Grid3x3;
                        return (
                          <button
                            key={cat.id}
                            onClick={() => { openCategory(cat.id); setMobileOpen(false); }}
                            className="flex items-center gap-3 rounded-lg px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 dark:text-slate-300 dark:hover:bg-slate-800"
                          >
                            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-emerald-500 to-teal-600 text-white">
                              <Icon className="h-3.5 w-3.5 text-white" />
                            </div>
                            <span className="truncate">{cat.name}</span>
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

        {/* Expandable search bar */}
        <AnimatePresence>
          {showSearch && (
            <motion.form
              onSubmit={handleSearch}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-slate-100 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-900/50"
            >
              <div className="mx-auto flex w-full max-w-[1720px] items-center gap-2 px-4 py-3 sm:px-6 lg:px-8">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                  <input
                    autoFocus
                    value={searchVal}
                    onChange={(e) => setSearchVal(e.target.value)}
                    placeholder={`Search ${totalToolCount} tools (e.g. PDF merger, BMI calculator, JSON formatter)...`}
                    className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-12 pr-4 text-sm shadow-sm outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-900"
                  />
                </div>
                <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700 rounded-xl">
                  Search
                </Button>
                <Button type="button" variant="ghost" size="icon" onClick={() => setShowSearch(false)} className="rounded-xl">
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
