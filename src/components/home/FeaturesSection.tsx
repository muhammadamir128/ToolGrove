"use client";

import { motion } from "framer-motion";
import {
  Zap, ShieldCheck, Heart, Smartphone, Globe, RefreshCw,
  Copy, Download, Search, Gift,
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "All tools run instantly in your browser. No waiting, no loading screens.",
    color: "from-amber-400 to-orange-500",
  },
  {
    icon: ShieldCheck,
    title: "100% Private",
    description: "Your data never leaves your device. Everything is processed locally.",
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: Gift,
    title: "Completely Free",
    description: "No signup, no subscription, no hidden fees. Free forever.",
    color: "from-rose-500 to-pink-500",
  },
  {
    icon: Smartphone,
    title: "Mobile Friendly",
    description: "Works perfectly on any device — phone, tablet, or desktop.",
    color: "from-violet-500 to-purple-500",
  },
  {
    icon: Globe,
    title: "No Installation",
    description: "Works in any modern browser. No downloads or plugins required.",
    color: "from-sky-500 to-blue-500",
  },
  {
    icon: RefreshCw,
    title: "Always Updated",
    description: "We constantly add new tools and improve existing ones.",
    color: "from-cyan-500 to-teal-500",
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
    <section className="relative overflow-hidden bg-gradient-to-b from-white to-emerald-50/30 py-16 dark:from-slate-950 dark:to-emerald-950/10 sm:py-20">
      <div className="mx-auto w-full max-w-[1720px] px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section header */}
        <div className="mb-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-400"
          >
            <Zap className="h-3.5 w-3.5" />
            WHY TOOLSGROVE
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl"
          >
            Built for speed, privacy & convenience
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-3 max-w-2xl text-slate-600 dark:text-slate-400"
          >
            Everything you need in one place, with no compromises
          </motion.p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.4, delay: idx * 0.07 }}
              whileHover={{ y: -6, scale: 1.015 }}
              whileTap={{ scale: 0.98 }}
              className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-card transition-all duration-300 hover:border-emerald-400/80 hover:shadow-xl hover:shadow-emerald-500/10 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-500/60 dark:hover:shadow-emerald-950/40"
            >
              {/* Shimmer sweep on hover */}
              <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 dark:via-white/5 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full" />

              <div className={`absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br ${feature.color} opacity-10 blur-2xl transition-opacity duration-300 group-hover:opacity-25`} />
              <div className={`relative mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${feature.color} text-white shadow-lg transition-all duration-300 group-hover:scale-115 group-hover:rotate-6 group-hover:shadow-xl`}>
                <feature.icon className="h-6 w-6 transition-transform duration-300 group-hover:scale-105" />
              </div>
              <h3 className="mb-2 text-lg font-bold text-slate-900 dark:text-white transition-colors group-hover:text-emerald-700 dark:group-hover:text-emerald-400">
                {feature.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Capabilities bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-wrap items-center justify-center gap-3"
        >
          {capabilities.map((cap) => (
            <div
              key={cap.label}
              className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
            >
              <cap.icon className="h-4 w-4 text-emerald-500" />
              {cap.label}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
