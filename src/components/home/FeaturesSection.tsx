"use client";

import { motion } from "framer-motion";
import {
  Check,
  Copy,
  Download,
  Gift,
  Globe,
  Heart,
  Lock,
  RefreshCw,
  Search,
  ShieldCheck,
  Smartphone,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "All tools run instantly in your browser. No waiting, no loading screens.",
    badge: "<10ms",
    badgeIcon: Zap,
    color: "from-amber-400 to-orange-500",
    glow: "shadow-amber-500/20",
    hoverBorder: "hover:border-amber-400/70 dark:hover:border-amber-500/45",
    badgeStyle:
      "border-amber-200/90 bg-amber-50 text-amber-700 dark:border-amber-500/25 dark:bg-amber-500/10 dark:text-amber-300",
    titleHover: "group-hover:text-amber-700 dark:group-hover:text-amber-300",
  },
  {
    icon: ShieldCheck,
    title: "100% Private",
    description: "Your data never leaves your device. Everything is processed locally.",
    badge: "100% Client-Side",
    badgeIcon: Lock,
    color: "from-emerald-400 to-teal-500",
    glow: "shadow-emerald-500/20",
    hoverBorder: "hover:border-emerald-400/80 dark:hover:border-emerald-500/50",
    badgeStyle:
      "border-emerald-200/90 bg-emerald-50 text-emerald-700 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-300",
    titleHover: "group-hover:text-emerald-700 dark:group-hover:text-emerald-300",
  },
  {
    icon: Gift,
    title: "Completely Free",
    description: "No signup, no subscription, no hidden fees. Free forever.",
    badge: "$0 Forever",
    badgeIcon: Check,
    color: "from-rose-500 to-pink-500",
    glow: "shadow-rose-500/20",
    hoverBorder: "hover:border-rose-400/70 dark:hover:border-rose-500/45",
    badgeStyle:
      "border-rose-200/90 bg-rose-50 text-rose-700 dark:border-rose-500/25 dark:bg-rose-500/10 dark:text-rose-300",
    titleHover: "group-hover:text-rose-700 dark:group-hover:text-rose-300",
  },
  {
    icon: Smartphone,
    title: "Mobile Friendly",
    description: "Works perfectly on any device — phone, tablet, or desktop.",
    badge: "Responsive",
    badgeIcon: Smartphone,
    color: "from-violet-500 to-purple-500",
    glow: "shadow-violet-500/20",
    hoverBorder: "hover:border-violet-400/70 dark:hover:border-violet-500/45",
    badgeStyle:
      "border-violet-200/90 bg-violet-50 text-violet-700 dark:border-violet-500/25 dark:bg-violet-500/10 dark:text-violet-300",
    titleHover: "group-hover:text-violet-700 dark:group-hover:text-violet-300",
  },
  {
    icon: Globe,
    title: "No Installation",
    description: "Works in any modern browser. No downloads or plugins required.",
    badge: "Browser Only",
    badgeIcon: Globe,
    color: "from-sky-500 to-blue-500",
    glow: "shadow-sky-500/20",
    hoverBorder: "hover:border-sky-400/70 dark:hover:border-sky-500/45",
    badgeStyle:
      "border-sky-200/90 bg-sky-50 text-sky-700 dark:border-sky-500/25 dark:bg-sky-500/10 dark:text-sky-300",
    titleHover: "group-hover:text-sky-700 dark:group-hover:text-sky-300",
  },
  {
    icon: RefreshCw,
    title: "Always Updated",
    description: "We constantly add new tools and improve existing ones.",
    badge: "Live Updates",
    badgeIcon: RefreshCw,
    color: "from-cyan-500 to-teal-500",
    glow: "shadow-teal-500/20",
    hoverBorder: "hover:border-teal-400/70 dark:hover:border-teal-500/45",
    badgeStyle:
      "border-teal-200/90 bg-teal-50 text-teal-700 dark:border-teal-500/25 dark:bg-teal-500/10 dark:text-teal-300",
    titleHover: "group-hover:text-teal-700 dark:group-hover:text-teal-300",
  },
];

const capabilities = [
  { icon: Copy, label: "Copy to Clipboard" },
  { icon: Download, label: "Download Results" },
  { icon: Search, label: "Instant Search" },
  { icon: Heart, label: "Save Favorites" },
];

export function FeaturesSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-emerald-50/25 to-white py-16 dark:from-[#060d12] dark:via-[#081519] dark:to-[#060d12] sm:py-20">
      {/* Subtle ambient background glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-emerald-400/15 blur-3xl dark:bg-emerald-500/12"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-teal-400/12 blur-3xl dark:bg-teal-500/10"
      />

      <div className="relative mx-auto w-full max-w-[1720px] px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section header */}
        <div className="mb-10 text-center sm:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-bold tracking-wider text-emerald-700 uppercase dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-300"
          >
            <Zap className="h-3.5 w-3.5" />
            Features
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl"
          >
            Built for speed, privacy &amp; convenience
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.14 }}
            className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 dark:text-slate-400 sm:text-base"
          >
            Everything you need in one place, with no compromises
          </motion.p>
        </div>

        {/* Features horizontal card grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            const BadgeIcon = feature.badgeIcon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20, scale: 0.985 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                whileHover={{ y: -3 }}
                className={cn(
                  "group relative flex items-start gap-4 overflow-hidden rounded-2xl border border-slate-200/90 bg-white/90 p-5 shadow-[0_2px_12px_-4px_rgba(15,23,42,0.06)] backdrop-blur-sm transition-all duration-300 hover:shadow-[0_12px_30px_-12px_rgba(15,23,42,0.12)] sm:p-6 dark:border-white/[0.08] dark:bg-[#0b161b]/80 dark:shadow-[0_4px_20px_-8px_rgba(0,0,0,0.45)] dark:hover:bg-[#0e1c22]/90",
                  feature.hoverBorder
                )}
              >
                {/* Soft corner glow matching card accent */}
                <div
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute -left-8 -top-8 h-28 w-28 rounded-full bg-gradient-to-br opacity-[0.06] blur-2xl transition-opacity duration-300 group-hover:opacity-[0.16] dark:opacity-[0.08] dark:group-hover:opacity-[0.20]",
                    feature.color
                  )}
                />

                {/* Icon tile */}
                <div
                  className={cn(
                    "relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-lg transition-transform duration-300 group-hover:scale-105 sm:h-12 sm:w-12",
                    feature.color,
                    feature.glow
                  )}
                >
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>

                {/* Content */}
                <div className="relative min-w-0 flex-1">
                  <h3
                    className={cn(
                      "text-base font-bold leading-snug text-slate-900 transition-colors sm:text-[17px] dark:text-white",
                      feature.titleHover
                    )}
                  >
                    {feature.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-[13px] dark:text-slate-400">
                    {feature.description}
                  </p>
                  <span
                    className={cn(
                      "mt-3 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tabular-nums",
                      feature.badgeStyle
                    )}
                  >
                    <BadgeIcon className="h-3 w-3 shrink-0" />
                    {feature.badge}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Capabilities bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
        >
          {capabilities.map((cap) => (
            <div
              key={cap.label}
              className="flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-4 py-1.5 text-xs font-medium text-slate-700 shadow-xs sm:text-sm dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-300"
            >
              <cap.icon className="h-3.5 w-3.5 text-emerald-500 sm:h-4 sm:w-4" />
              {cap.label}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
