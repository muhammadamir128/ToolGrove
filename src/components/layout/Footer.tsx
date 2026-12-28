"use client";

import { useMemo, useState, type FormEvent } from "react";
import { toast } from "sonner";
import {
  ArrowUp,
  BarChart3,
  Calculator,
  Check,
  Clock,
  Code2,
  DollarSign,
  FileText,
  Globe,
  GraduationCap,
  Grid3x3,
  Heart,
  HeartPulse,
  Image as ImageIcon,
  Keyboard,
  Lock,
  Repeat,
  ShieldCheck,
  Sparkles,
  Type,
  Wrench,
  Zap,
} from "lucide-react";
import {
  allTools,
  categories,
  getPopularTools,
  getToolsByCategory,
} from "@/lib/tools-data";
import { categoryPath, scrollToSection, toolPath } from "@/lib/routes";
import { useStore } from "@/lib/store";
import { LogoMark, Wordmark } from "@/components/common/Logo";
import { SOCIAL_LINKS } from "@/lib/site";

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
};

const TRUST_BADGES = [
  { icon: Lock, label: "Privacy-First" },
  { icon: Zap, label: "Client-Side" },
  { icon: Check, label: "No Signup Required" },
];

function SocialIcon({ id }: { id: (typeof SOCIAL_LINKS)[number]["id"] }) {
  switch (id) {
    case "github":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-[18px] w-[18px]" aria-hidden>
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      );
    case "twitter":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-[17px] w-[17px]" aria-hidden>
          <path d="M22.162 5.656a8.384 8.384 0 01-2.402.658A4.196 4.196 0 0021.6 4c-.82.488-1.719.83-2.656 1.015a4.182 4.182 0 00-7.126 3.814 11.874 11.874 0 01-8.62-4.37 4.168 4.168 0 00-.566 2.103c0 1.45.738 2.731 1.86 3.481a4.168 4.168 0 01-1.894-.523v.052a4.185 4.185 0 003.355 4.101 4.21 4.21 0 01-1.89.072A4.185 4.185 0 007.97 16.65a8.394 8.394 0 01-6.191 1.732 11.83 11.83 0 006.41 1.88c7.693 0 11.9-6.373 11.9-11.9 0-.18-.005-.362-.013-.54a8.496 8.496 0 002.087-2.165z" />
        </svg>
      );
    case "discord":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-[18px] w-[18px]" aria-hidden>
          <path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028 14.09 14.09 0 001.226-1.994.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-[17px] w-[17px]" aria-hidden>
          <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-[18px] w-[18px]" aria-hidden>
          <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      );
  }
}

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribing, setSubscribing] = useState(false);

  const handleSubscribe = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setSubscribing(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Newsletter Subscriber",
          email: trimmed,
          subject: "Newsletter Subscription",
          message: "Please keep me updated about new ToolsGrove tools.",
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        toast.error(data.error || "Could not subscribe right now. Please try again.");
        return;
      }
      setEmail("");
      toast.success("Subscribed! We'll keep you posted on new tools.");
    } catch {
      toast.error("Could not reach the server. Please try again later.");
    } finally {
      setSubscribing(false);
    }
  };

  const {
    openCategory,
    openTool,
    goHome,
    openStats,
    openBlog,
    openCompare,
    openContact,
    openFavorites,
    openRecent,
    openAuth,
    openAccount,
    openRequestToolModal,
    user,
  } = useStore();

  const categoryCounts = useMemo(
    () =>
      Object.fromEntries(
        categories.map((cat) => [cat.id, getToolsByCategory(cat.id).length])
      ),
    []
  );

  const popularLinks = useMemo(() => {
    const popular = getPopularTools();
    const seen = new Set<string>();
    const picked: typeof popular = [];
    for (const tool of popular) {
      if (!seen.has(tool.categoryId)) {
        seen.add(tool.categoryId);
        picked.push(tool);
        if (picked.length === 7) break;
      }
    }
    return picked.length === 7
      ? picked
      : [...picked, ...popular.filter((t) => !picked.includes(t))].slice(0, 7);
  }, []);

  const topCategories = useMemo(() => categories.slice(0, 7), []);

  const resourceLinks = [
    { label: "Blog & Guides", href: "/blog", onClick: () => openBlog() },
    { label: "Request a Tool", href: "/", onClick: () => openRequestToolModal() },
    {
      label: "FAQ",
      href: "/",
      onClick: () => {
        goHome();
        scrollToSection("faq-section");
      },
    },
    {
      label: "Keyboard Shortcuts",
      href: "/",
      onClick: () => window.dispatchEvent(new KeyboardEvent("keydown", { key: "?" })),
    },
    { label: "Compare Tools", href: "/compare", onClick: () => openCompare() },
    { label: "Favorites", href: "/favorites", onClick: () => openFavorites() },
    { label: "Recently Used", href: "/recent", onClick: () => openRecent() },
  ];

  const companyLinks = [
    { label: "Contact Us", href: "/contact", onClick: () => openContact() },
    { label: "Statistics", href: "/stats", onClick: () => openStats() },
    {
      label: "All Categories",
      href: "/",
      onClick: () => {
        goHome();
        scrollToSection("categories-section");
      },
    },
    {
      label: "Popular Tools",
      href: "/",
      onClick: () => {
        goHome();
        scrollToSection("popular-section");
      },
    },
    {
      label: user ? "My Account" : "Sign In",
      href: user ? "/account" : "/login",
      onClick: () => (user ? openAccount() : openAuth("login")),
    },
    { label: "Sitemap", href: "/sitemap.xml", external: true },
  ];

  const linkClass =
    "text-[13px] text-slate-600 transition-colors hover:text-emerald-700 dark:text-slate-400 dark:hover:text-emerald-400";

  return (
    <footer className="mt-auto border-t border-slate-200 bg-white dark:border-white/[0.08] dark:bg-[#081217]">
      {/* Browse Categories Grid */}
      <div className="border-b border-slate-200/80 dark:border-white/[0.07]">
        <div className="mx-auto w-full max-w-[1640px] px-4 py-10 sm:px-6 lg:px-8">
          <div className="mb-6">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              Browse Categories
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Quick access to {allTools.length} free specialized utility tools
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((cat) => {
              const Icon = iconMap[cat.iconName] || Grid3x3;
              return (
                <button
                  type="button"
                  key={cat.id}
                  onClick={() => openCategory(cat.id)}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200/90 bg-slate-50/70 px-3.5 py-2.5 text-left transition-all hover:border-emerald-400/80 hover:bg-emerald-50/60 dark:border-white/[0.08] dark:bg-white/[0.025] dark:hover:border-emerald-500/45 dark:hover:bg-emerald-500/[0.08]"
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <Icon className="h-4 w-4 shrink-0 text-emerald-600 transition-transform group-hover:scale-110 dark:text-emerald-400" />
                    <span className="truncate text-[13px] font-medium text-slate-800 group-hover:text-emerald-700 dark:text-slate-200 dark:group-hover:text-white">
                      {cat.name}
                    </span>
                  </span>
                  <span className="shrink-0 rounded-md border border-slate-200/80 bg-white px-2 py-0.5 text-[11px] font-semibold tabular-nums text-slate-500 transition-colors group-hover:border-emerald-200 group-hover:text-emerald-700 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-400 dark:group-hover:border-emerald-500/30 dark:group-hover:text-emerald-300">
                    {categoryCounts[cat.id]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="mx-auto w-full max-w-[1640px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={goHome}
              className="flex items-center gap-2.5 text-left transition-transform hover:scale-[1.015]"
            >
              <LogoMark className="h-11 w-11" />
              <div className="flex flex-col leading-tight">
                <Wordmark className="text-xl" />
                <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Free Online Utility Tools · {allTools.length} Tools
                </span>
              </div>
            </button>

            <p className="mt-4 max-w-sm text-[13px] leading-relaxed text-slate-600 dark:text-slate-400">
              Your one-stop destination for {allTools.length} free, fast online tools. Convert,
              calculate, format, and optimize — right in your browser with zero tracking.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {TRUST_BADGES.map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-300"
                >
                  <Icon className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                  {label}
                </span>
              ))}
            </div>

            {/* Social Icons */}
            <div className="mt-5 flex items-center gap-2">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  title={item.label}
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-emerald-600 dark:text-slate-400 dark:hover:bg-white/[0.08] dark:hover:text-white"
                >
                  <SocialIcon id={item.id} />
                </a>
              ))}
            </div>

            {/* Newsletter Subscribe */}
            <div className="mt-5 max-w-sm">
              <p className="mb-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                Stay updated on new tools
              </p>
              <form onSubmit={handleSubscribe} className="flex items-center gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email"
                  aria-label="Email address for new tool updates"
                  className="h-9 min-w-0 flex-1 rounded-lg border border-slate-200 bg-slate-50/80 px-3 text-xs text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/15 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-emerald-500/60 dark:focus:bg-white/[0.07]"
                />
                <button
                  type="submit"
                  disabled={subscribing}
                  className="h-9 shrink-0 rounded-lg bg-emerald-600 px-4 text-xs font-semibold text-white shadow-[0_2px_10px_-2px_rgba(5,150,105,0.45)] transition-all hover:bg-emerald-700 disabled:opacity-60 dark:bg-emerald-500 dark:hover:bg-emerald-400"
                >
                  {subscribing ? "..." : "Subscribe"}
                </button>
              </form>
            </div>
          </div>

          {/* Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {/* Popular Tools */}
            <div>
              <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                Popular Tools
              </h3>
              <ul className="space-y-2.5">
                {popularLinks.map((tool) => (
                  <li key={tool.id}>
                    <a
                      href={toolPath(tool.id)}
                      onClick={(e) => {
                        if (e.ctrlKey || e.metaKey) return;
                        e.preventDefault();
                        openTool(tool.id);
                      }}
                      className={linkClass}
                    >
                      {tool.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Categories */}
            <div>
              <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                Categories
              </h3>
              <ul className="space-y-2.5">
                {topCategories.map((cat) => (
                  <li key={cat.id}>
                    <a
                      href={categoryPath(cat.id)}
                      onClick={(e) => {
                        if (e.ctrlKey || e.metaKey) return;
                        e.preventDefault();
                        openCategory(cat.id);
                      }}
                      className={linkClass}
                    >
                      {cat.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                Resources
              </h3>
              <ul className="space-y-2.5">
                {resourceLinks.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        if (e.ctrlKey || e.metaKey) return;
                        e.preventDefault();
                        item.onClick();
                      }}
                      className={linkClass}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                Company
              </h3>
              <ul className="space-y-2.5">
                {companyLinks.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        if (item.external || e.ctrlKey || e.metaKey) return;
                        e.preventDefault();
                        item.onClick?.();
                      }}
                      className={linkClass}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright & Utility Bar */}
      <div className="border-t border-slate-200/80 bg-slate-50/60 dark:border-white/[0.07] dark:bg-black/20">
        <div className="mx-auto flex w-full max-w-[1640px] flex-col items-center justify-between gap-4 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8 lg:pr-24 dark:text-slate-400">
          <div className="text-center sm:text-left">
            <p className="font-medium text-slate-700 dark:text-slate-300">
              © {new Date().getFullYear()} ToolsGrove. All rights reserved.
            </p>
            <p className="mt-0.5 flex items-center justify-center gap-1.5 sm:justify-start">
              Crafted with <Heart className="h-3 w-3 fill-rose-500 text-rose-500" /> for everyone who loves free tools
            </p>
          </div>

          <p className="hidden text-center text-[11px] text-slate-500 xl:block dark:text-slate-400">
            {allTools.length} tools online · No tracking · Browser-private
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new KeyboardEvent("keydown", { key: "?" }))}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-700 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-emerald-500/45 dark:hover:bg-emerald-500/10 dark:hover:text-emerald-300"
              title="Keyboard Shortcuts (press ?)"
            >
              <Keyboard className="h-3.5 w-3.5" />
              <span>Keyboard Shortcuts</span>
            </button>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-700 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-emerald-500/45 dark:hover:bg-emerald-500/10 dark:hover:text-emerald-300"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Back to Top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
