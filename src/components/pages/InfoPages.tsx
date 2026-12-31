"use client";

import { useMemo, useRef, type PointerEvent as ReactPointerEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import {
  ArrowLeft,
  BarChart3,
  Calculator,
  Check,
  Clock,
  Code2,
  Cookie,
  Cpu,
  DollarSign,
  Download,
  FileText,
  FolderOpen,
  Globe,
  GraduationCap,
  HeartPulse,
  Image as ImageIcon,
  Layers,
  Lock,
  Repeat,
  Rocket,
  Search,
  ShieldCheck,
  Sparkles,
  Type,
  Wrench,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { navigate } from "@/lib/routes";
import { useStore } from "@/lib/store";
import { categories, getToolsByCategory, totalToolCount } from "@/lib/tools-data";
import { cn } from "@/lib/utils";

const categoryIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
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

const categoryDotAccent: Record<string, string> = {
  emerald: "text-emerald-600 dark:text-emerald-400",
  rose: "text-rose-600 dark:text-rose-400",
  violet: "text-violet-600 dark:text-violet-400",
  sky: "text-sky-600 dark:text-sky-400",
  amber: "text-amber-600 dark:text-amber-400",
  indigo: "text-indigo-600 dark:text-indigo-400",
  teal: "text-teal-600 dark:text-teal-400",
  pink: "text-pink-600 dark:text-pink-400",
  blue: "text-blue-600 dark:text-blue-400",
  purple: "text-purple-600 dark:text-purple-400",
  orange: "text-orange-600 dark:text-orange-400",
  cyan: "text-cyan-600 dark:text-cyan-400",
  red: "text-red-600 dark:text-red-400",
  green: "text-green-600 dark:text-green-400",
  fuchsia: "text-fuchsia-600 dark:text-fuchsia-400",
  slate: "text-slate-600 dark:text-slate-300",
};

interface PageSection {
  title: string;
  body: string[];
  bullets?: string[];
}

function InfoPageLayout({
  badge,
  title,
  subtitle,
  updated,
  icon: Icon,
  sections,
  footerNote,
}: {
  badge: string;
  title: string;
  subtitle: string;
  updated?: string;
  icon: React.ComponentType<{ className?: string }>;
  sections: PageSection[];
  footerNote?: React.ReactNode;
}) {
  const { goHome } = useStore();

  return (
    <div className="min-h-[70vh] bg-slate-50/70 pb-16 dark:bg-[#071016]">
      <section className="relative -mt-[84px] overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-emerald-50/80 via-emerald-50/25 to-slate-50/70 pt-[84px] dark:border-white/[0.07] dark:from-[#081d18] dark:via-[#071618] dark:to-[#071016]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_48%_75%_at_12%_65%,rgb(16_185_129/0.12),transparent_70%)] dark:bg-[radial-gradient(ellipse_48%_80%_at_12%_65%,rgb(16_185_129/0.16),transparent_70%)]"
        />
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid-pattern-sm opacity-45 dark:opacity-25" />
        <div className="relative mx-auto w-full max-w-5xl px-4 pb-8 pt-6 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={goHome}
            className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-emerald-700 dark:text-slate-400 dark:hover:text-emerald-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </button>

          <div className="flex items-start gap-4">
            <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border border-emerald-200 bg-emerald-100/90 text-emerald-700 shadow-sm sm:h-14 sm:w-14 dark:border-emerald-500/25 dark:bg-emerald-500/15 dark:text-emerald-400">
              <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
            </div>
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-300">
                {badge}
              </span>
              <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                {title}
              </h1>
              <p className="mt-1.5 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-400">
                {subtitle}
              </p>
              {updated && (
                <p className="mt-2 text-xs font-medium text-slate-500 dark:text-slate-500">
                  Last updated: {updated}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-5xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="space-y-5">
          {sections.map((section) => (
            <section
              key={section.title}
              className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-white/[0.08] dark:bg-[#0d1822]"
            >
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">{section.title}</h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {section.body.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
                {section.bullets && (
                  <ul className="ml-5 list-disc space-y-1.5 pt-1">
                    {section.bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
        </div>

        {footerNote && <div className="mt-8">{footerNote}</div>}
      </div>
    </div>
  );
}

/* =========================================================
   STYLE 04 · ISOMETRIC 3D GLASS PEDESTAL FLOW
========================================================= */
function IsometricPedestalFlow({ reducedMotion }: { reducedMotion: boolean }) {
  const steps = [
    {
      cx: 170,
      badge: "Step 01",
      title: "1. Open Tool",
      desc: "Instant, no-signup access",
      delay: 0,
      icon: FolderOpen,
    },
    {
      cx: 480,
      badge: "Step 02",
      title: "2. Local Compute",
      desc: "100% client-side processing",
      delay: 0.7,
      icon: Cpu,
    },
    {
      cx: 790,
      badge: "Step 03",
      title: "3. Instant Export",
      desc: "Files never leave your device",
      delay: 1.4,
      icon: Download,
    },
  ];

  const connectors = [
    // Graceful S-curve ribbon from Pedestal 1 right corner -> Pedestal 2 left corner
    "M 244 128 C 300 128, 306 162, 344 162 C 378 162, 384 128, 406 128",
    // Graceful S-curve ribbon from Pedestal 2 right corner -> Pedestal 3 left corner
    "M 554 128 C 610 128, 616 162, 654 162 C 688 162, 694 128, 716 128",
  ];

  return (
    <div className="relative mx-auto mt-10 w-full max-w-4xl">
      <motion.h2
        initial={reducedMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.28 }}
        className="mb-2 text-center text-base font-bold tracking-tight text-slate-900 sm:text-lg dark:text-white"
      >
        How ToolsGrove Works
      </motion.h2>

      {/* Desktop 3D Isometric Glass Pedestal Scene */}
      <div className="hidden md:block">
        <div className="relative">
          <svg
            viewBox="0 0 960 210"
            className="h-auto w-full overflow-visible"
            aria-hidden
          >
          <defs>
            {/* Soft Volumetric Light Beam */}
            <linearGradient id="iso-beam" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#6ee7b7" stopOpacity="0.45" />
              <stop offset="45%" stopColor="#34d399" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
            </linearGradient>

            {/* Glowing Top Energy Diamond Pad */}
            <linearGradient id="iso-pad-top" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#d1fae5" stopOpacity="0.96" />
              <stop offset="50%" stopColor="#34d399" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#0d9488" stopOpacity="0.88" />
            </linearGradient>

            {/* Outer Dark Glass Slab Faces */}
            <linearGradient id="iso-slab-top" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1c3b37" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#0d2220" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="iso-slab-left" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#14322e" />
              <stop offset="100%" stopColor="#071715" />
            </linearGradient>
            <linearGradient id="iso-slab-right" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#26544e" />
              <stop offset="100%" stopColor="#0b211f" />
            </linearGradient>

            {/* Floor Ambient Glow */}
            <radialGradient id="iso-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#34d399" stopOpacity="0.38" />
              <stop offset="60%" stopColor="#10b981" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#064e3b" stopOpacity="0" />
            </radialGradient>

            {/* S-Curve Connecting Ribbon Gradient */}
            <linearGradient id="iso-ribbon" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6ee7b7" stopOpacity="0.35" />
              <stop offset="50%" stopColor="#34d399" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#2dd4bf" stopOpacity="0.45" />
            </linearGradient>

            <filter id="iso-glow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="4.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <filter id="iso-soft" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Animated S-Curve Glowing Energy Ribbons Linking Pedestals */}
          {connectors.map((d, i) => (
            <g key={i}>
              {/* Wide translucent energy haze */}
              <path
                d={d}
                fill="none"
                stroke="#34d399"
                strokeWidth="12"
                strokeLinecap="round"
                opacity="0.12"
                filter="url(#iso-glow)"
              />
              {/* Crisp core ribbon */}
              <path
                d={d}
                fill="none"
                stroke="url(#iso-ribbon)"
                strokeWidth="2.5"
                strokeLinecap="round"
                filter="url(#iso-soft)"
              />
              {/* Continuous travelling energy pulse */}
              {!reducedMotion && (
                <motion.path
                  d={d}
                  fill="none"
                  stroke="#ecfdf5"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeDasharray="34 210"
                  filter="url(#iso-glow)"
                  animate={{ strokeDashoffset: [244, 0] }}
                  transition={{
                    duration: 2.6,
                    delay: i * 0.9,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
              )}
              {/* Small chevron hint midway */}
              <circle
                cx={i === 0 ? 325 : 635}
                cy={148}
                r="2.6"
                fill="#a7f3d0"
                filter="url(#iso-soft)"
              />
            </g>
          ))}

          {/* 3 Layered Isometric 3D Glass Pedestals */}
          {steps.map((step, i) => {
            const cx = step.cx;
            const cy = 128;
            return (
              <g key={step.badge}>
                {/* Ambient base glow on deck */}
                <ellipse cx={cx} cy={cy + 26} rx="92" ry="36" fill="url(#iso-aura)" />

                {/* Bottom Extruded Dark Metallic Glass Slab */}
                <polygon
                  points={`${cx},${cy - 28} ${cx + 76},${cy + 8} ${cx},${cy + 44} ${cx - 76},${cy + 8}`}
                  fill="url(#iso-slab-top)"
                  stroke="#6ee7b7"
                  strokeOpacity="0.4"
                  strokeWidth="1.2"
                />
                <polygon
                  points={`${cx - 76},${cy + 8} ${cx},${cy + 44} ${cx},${cy + 56} ${cx - 76},${cy + 20}`}
                  fill="url(#iso-slab-left)"
                  stroke="#34d399"
                  strokeOpacity="0.28"
                  strokeWidth="1"
                />
                <polygon
                  points={`${cx + 76},${cy + 8} ${cx},${cy + 44} ${cx},${cy + 56} ${cx + 76},${cy + 20}`}
                  fill="url(#iso-slab-right)"
                  stroke="#6ee7b7"
                  strokeOpacity="0.32"
                  strokeWidth="1"
                />

                {/* Inner glowing etched perimeter line */}
                <polygon
                  points={`${cx},${cy - 21} ${cx + 62},${cy + 8} ${cx},${cy + 37} ${cx - 62},${cy + 8}`}
                  fill="none"
                  stroke="#a7f3d0"
                  strokeOpacity="0.28"
                  strokeWidth="1"
                />

                {/* Raised Glowing Mint-Emerald Energy Pad */}
                <motion.g
                  animate={reducedMotion ? undefined : { opacity: [0.82, 1, 0.82] }}
                  transition={{
                    duration: 3.2,
                    delay: i * 0.55,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <polygon
                    points={`${cx},${cy - 18} ${cx + 42},${cy + 2} ${cx},${cy + 22} ${cx - 42},${cy + 2}`}
                    fill="url(#iso-pad-top)"
                    filter="url(#iso-glow)"
                  />
                  <polygon
                    points={`${cx - 42},${cy + 2} ${cx},${cy + 22} ${cx},${cy + 28} ${cx - 42},${cy + 8}`}
                    fill="#059669"
                    opacity="0.88"
                  />
                  <polygon
                    points={`${cx + 42},${cy + 2} ${cx},${cy + 22} ${cx},${cy + 28} ${cx + 42},${cy + 8}`}
                    fill="#10b981"
                    opacity="0.92"
                  />
                </motion.g>

                {/* Upward Volumetric Light Beam */}
                <motion.polygon
                  points={`${cx - 56},24 ${cx + 56},24 ${cx + 40},${cy + 2} ${cx - 40},${cy + 2}`}
                  fill="url(#iso-beam)"
                  animate={reducedMotion ? undefined : { opacity: [0.55, 0.92, 0.55] }}
                  transition={{
                    duration: 3.4,
                    delay: i * 0.55,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />

                {/* Drifting Ambient Sparkles inside Beam */}
                {!reducedMotion && (
                  <>
                    <motion.circle
                      cx={cx - 22}
                      cy={cy - 20}
                      r="1.8"
                      fill="#ecfdf5"
                      animate={{ y: [0, -34], opacity: [0, 0.9, 0] }}
                      transition={{ duration: 2.8, delay: i * 0.6, repeat: Infinity, ease: "easeOut" }}
                    />
                    <motion.circle
                      cx={cx + 24}
                      cy={cy - 14}
                      r="1.5"
                      fill="#6ee7b7"
                      animate={{ y: [0, -38], opacity: [0, 0.85, 0] }}
                      transition={{ duration: 3.3, delay: i * 0.6 + 1, repeat: Infinity, ease: "easeOut" }}
                    />
                    <motion.circle
                      cx={cx + 6}
                      cy={cy - 26}
                      r="1.3"
                      fill="#a7f3d0"
                      animate={{ y: [0, -30], opacity: [0, 0.75, 0] }}
                      transition={{ duration: 2.5, delay: i * 0.6 + 0.4, repeat: Infinity, ease: "easeOut" }}
                    />
                  </>
                )}
              </g>
            );
          })}
        </svg>

          {/* Floating Frosted Glass Icons Positioned Directly Over Each Diamond Pad */}
          <div className="pointer-events-none absolute inset-0">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.badge}
                  style={{ left: `${(step.cx / 960) * 100}%`, top: "17%" }}
                  className="pointer-events-auto absolute -translate-x-1/2"
                >
                  <motion.div
                    initial={reducedMotion ? false : { opacity: 0, y: 12, scale: 0.9 }}
                    animate={
                      reducedMotion
                        ? { opacity: 1 }
                        : { opacity: 1, y: [0, -7, 0], scale: 1 }
                    }
                    transition={
                      reducedMotion
                        ? { duration: 0.3 }
                        : {
                            opacity: { duration: 0.45, delay: 0.35 + i * 0.1 },
                            scale: { duration: 0.45, delay: 0.35 + i * 0.1 },
                            y: {
                              duration: 3.6,
                              delay: i * 0.55,
                              repeat: Infinity,
                              ease: "easeInOut",
                            },
                          }
                    }
                    className="group flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-200/55 bg-gradient-to-b from-emerald-100/85 to-emerald-400/35 text-emerald-950 shadow-[0_0_28px_-4px_rgba(52,211,153,0.75),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-md transition-transform duration-300 hover:-translate-y-2 hover:scale-105 dark:border-emerald-200/50 dark:from-emerald-300/35 dark:to-teal-500/20 dark:text-emerald-50"
                  >
                    <Icon className="h-7 w-7 drop-shadow-[0_2px_8px_rgba(52,211,153,0.8)]" />
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Crisp Step Labels Underneath Each Pedestal */}
        <div className="mt-1 grid grid-cols-3 gap-4 px-2 text-center">
          {steps.map((step, i) => (
            <motion.div
              key={step.badge}
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
              className="flex flex-col items-center"
            >
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-emerald-600 dark:text-emerald-400">
                {step.badge}
              </span>
              <h3 className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                {step.title}
              </h3>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Responsive Mobile Stacked Isometric Flow */}
      <div className="mt-5 flex flex-col items-center gap-3 md:hidden">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          return (
            <div key={step.badge} className="flex w-full max-w-xs flex-col items-center">
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                className="flex w-full items-center gap-3.5 rounded-2xl border border-emerald-500/25 bg-white p-4 shadow-sm dark:border-emerald-500/25 dark:bg-[#0a1616]"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-emerald-400/40 bg-emerald-50 text-emerald-600 shadow-[0_0_18px_-6px_rgba(52,211,153,0.65)] dark:bg-emerald-950/60 dark:text-emerald-300">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="text-left">
                  <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.08em] text-emerald-600 dark:text-emerald-400">
                    {step.badge}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{step.desc}</p>
                </div>
              </motion.div>
              {idx < steps.length - 1 && (
                <span
                  aria-hidden
                  className="my-1.5 h-5 w-0.5 rounded-full bg-gradient-to-b from-emerald-400 to-teal-500 opacity-70"
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================
   STYLE 02 · 3D SPATIAL PILLAR EMBLEMS
========================================================= */
function PillarEmblem({ kind }: { kind: "target" | "shield" | "gift" | "sync" }) {
  if (kind === "target") {
    return (
      <svg viewBox="0 0 96 96" width="84" height="84" aria-hidden className="drop-shadow-[0_12px_22px_rgba(16,185,129,0.45)]">
        <defs>
          <radialGradient id="pe-tg-bg" cx="42%" cy="38%" r="58%">
            <stop offset="0%" stopColor="#a7f3d0" />
            <stop offset="45%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#064e3b" />
          </radialGradient>
        </defs>
        <circle cx="46" cy="50" r="32" fill="url(#pe-tg-bg)" stroke="#6ee7b7" strokeOpacity="0.65" strokeWidth="1.5" />
        <circle cx="46" cy="50" r="22" fill="#062822" stroke="#6ee7b7" strokeOpacity="0.85" strokeWidth="3.5" />
        <circle cx="46" cy="50" r="11" fill="#34d399" />
        <circle cx="46" cy="50" r="4.5" fill="#ecfdf5" />
        {/* Dart arrow */}
        <line x1="80" y1="18" x2="48" y2="48" stroke="#ecfdf5" strokeWidth="3.2" strokeLinecap="round" />
        <polygon points="82,16 74,17 79,25" fill="#6ee7b7" />
        <polygon points="75,23 68,20 71,27" fill="#34d399" />
        <circle cx="20" cy="24" r="2.2" fill="#a7f3d0" opacity="0.85" />
        <circle cx="76" cy="70" r="1.8" fill="#6ee7b7" opacity="0.7" />
      </svg>
    );
  }
  if (kind === "shield") {
    return (
      <svg viewBox="0 0 96 96" width="84" height="84" aria-hidden className="drop-shadow-[0_12px_22px_rgba(16,185,129,0.45)]">
        <defs>
          <linearGradient id="pe-sh-bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#d1fae5" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#34d399" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#064e3b" stopOpacity="0.92" />
          </linearGradient>
        </defs>
        <path
          d="M48 12 L78 24 V46 C78 65 65 78 48 86 C31 78 18 65 18 46 V24 Z"
          fill="url(#pe-sh-bg)"
          stroke="#a7f3d0"
          strokeOpacity="0.75"
          strokeWidth="1.6"
        />
        <path
          d="M48 20 L70 29 V46 C70 60 60 70 48 77 C36 70 26 60 26 46 V29 Z"
          fill="#062822"
          opacity="0.72"
        />
        {/* Padlock */}
        <path
          d="M40 46 V40 A8 8 0 0 1 56 40 V46"
          fill="none"
          stroke="#a7f3d0"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <rect x="36" y="45" width="24" height="19" rx="4.5" fill="#34d399" stroke="#ecfdf5" strokeOpacity="0.5" strokeWidth="1" />
        <circle cx="48" cy="53" r="2.6" fill="#062822" />
        <rect x="46.8" y="54" width="2.4" height="5" rx="1" fill="#062822" />
      </svg>
    );
  }
  if (kind === "gift") {
    return (
      <svg viewBox="0 0 96 96" width="84" height="84" aria-hidden className="drop-shadow-[0_12px_22px_rgba(16,185,129,0.45)]">
        <defs>
          <linearGradient id="pe-gf-top" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a7f3d0" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
          <linearGradient id="pe-gf-left" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#065f46" />
          </linearGradient>
          <linearGradient id="pe-gf-right" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#064e3b" />
          </linearGradient>
        </defs>
        {/* Box body */}
        <polygon points="20,42 48,56 48,82 20,68" fill="url(#pe-gf-left)" stroke="#6ee7b7" strokeOpacity="0.4" strokeWidth="1" />
        <polygon points="76,42 48,56 48,82 76,68" fill="url(#pe-gf-right)" stroke="#6ee7b7" strokeOpacity="0.4" strokeWidth="1" />
        {/* Lid */}
        <polygon points="48,24 80,38 48,52 16,38" fill="url(#pe-gf-top)" stroke="#ecfdf5" strokeOpacity="0.55" strokeWidth="1" />
        {/* Vertical ribbons */}
        <polygon points="31,47.5 37,50.5 37,76.5 31,73.5" fill="#ecfdf5" opacity="0.72" />
        <polygon points="65,47.5 59,50.5 59,76.5 65,73.5" fill="#d1fae5" opacity="0.6" />
        {/* Bow loops */}
        <ellipse cx="40" cy="24" rx="10" ry="6" transform="rotate(-28 40 24)" fill="none" stroke="#ecfdf5" strokeWidth="3.2" />
        <ellipse cx="56" cy="24" rx="10" ry="6" transform="rotate(28 56 24)" fill="none" stroke="#a7f3d0" strokeWidth="3.2" />
        <circle cx="48" cy="28" r="4" fill="#ecfdf5" />
        <circle cx="20" cy="22" r="2.2" fill="#a7f3d0" opacity="0.9" />
        <circle cx="76" cy="18" r="1.8" fill="#6ee7b7" opacity="0.85" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 96 96" width="84" height="84" aria-hidden className="drop-shadow-[0_12px_22px_rgba(16,185,129,0.45)]">
      <defs>
        <linearGradient id="pe-sy-1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#a7f3d0" />
          <stop offset="100%" stopColor="#10b981" />
        </linearGradient>
        <linearGradient id="pe-sy-2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#5eead4" />
          <stop offset="100%" stopColor="#0ea5e9" />
        </linearGradient>
      </defs>
      {/* Interlocking 3D orbital sync rings */}
      <ellipse
        cx="48"
        cy="48"
        rx="32"
        ry="15"
        transform="rotate(-32 48 48)"
        fill="none"
        stroke="url(#pe-sy-1)"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <ellipse
        cx="48"
        cy="48"
        rx="32"
        ry="15"
        transform="rotate(32 48 48)"
        fill="none"
        stroke="url(#pe-sy-2)"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle cx="48" cy="48" r="10" fill="#062822" stroke="#6ee7b7" strokeWidth="2.2" />
      <circle cx="48" cy="48" r="4" fill="#a7f3d0" />
      <circle cx="72" cy="30" r="3.2" fill="#ecfdf5" />
      <circle cx="24" cy="66" r="3" fill="#5eead4" />
    </svg>
  );
}

/* =========================================================
   STYLE 04 · 3D FLOATING LIGHTBULB WORKSPACE ART
========================================================= */
function FloatingIdeaBulb({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <div className="relative flex h-[152px] w-[166px] shrink-0 items-center justify-center select-none">
      <style>{`
        .tg-cta-banner {
          background: linear-gradient(135deg, #ecfdf5 0%, #f0fdfa 52%, #e6f9f1 100%);
          border: 1px solid rgba(16,185,129,0.28);
          box-shadow: 0 16px 38px -22px rgba(6,95,70,0.22);
        }
        .dark .tg-cta-banner {
          background: radial-gradient(circle at 12% 52%, rgba(16,185,129,0.18) 0%, rgba(6,19,14,0.92) 26%, #071113 54%, #091315 100%);
          border: 1px solid rgba(110,231,183,0.16);
          box-shadow: 0 24px 56px -22px rgba(0,0,0,0.88), inset 0 1px 0 rgba(236,253,245,0.08);
        }
        .tg-bulb-frame {
          border-radius: 20px;
          background: #06120e;
          border: 1px solid rgba(16,185,129,0.34);
          box-shadow: 0 14px 30px -14px rgba(6,95,70,0.38);
          overflow: hidden;
        }
        .dark .tg-bulb-frame {
          border-radius: 0;
          background: transparent;
          border: none;
          box-shadow: none;
          overflow: visible;
        }
        .dark .tg-bulb-img {
          mask-image: radial-gradient(ellipse 49% 49% at 50% 50%, #000 76%, rgba(0,0,0,0.86) 85%, rgba(0,0,0,0.3) 94%, transparent 100%);
          -webkit-mask-image: radial-gradient(ellipse 49% 49% at 50% 50%, #000 76%, rgba(0,0,0,0.86) 85%, rgba(0,0,0,0.3) 94%, transparent 100%);
        }
        .dark .tg-cta-primary-btn {
          box-shadow: 0 0 26px -3px rgba(16,185,129,0.68), 0 8px 20px -8px rgba(16,185,129,0.55), inset 0 1px 0 rgba(236,253,245,0.42);
        }
        .tg-cta-glass-btn {
          background: rgba(255,255,255,0.88);
          border: 1px solid rgba(16,185,129,0.3);
        }
        .dark .tg-cta-glass-btn {
          background: linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(10,22,22,0.86) 100%);
          border: 1px solid rgba(255,255,255,0.13);
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.08);
        }
        .dark .tg-cta-glass-btn:hover {
          border-color: rgba(52,211,153,0.45);
          background: linear-gradient(180deg, rgba(16,185,129,0.12) 0%, rgba(7,17,19,0.94) 100%);
        }
      `}</style>

      {/* Breathing ambient emerald aura behind the 3D artwork */}
      <motion.div
        aria-hidden
        animate={reducedMotion ? undefined : { opacity: [0.55, 0.95, 0.55], scale: [0.94, 1.06, 0.94] }}
        transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
        style={{
          background:
            "radial-gradient(circle, rgba(52,211,153,0.36) 0%, rgba(16,185,129,0.16) 44%, rgba(16,185,129,0) 74%)",
        }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[156px] w-[156px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-lg"
      />

      {/* Photorealistic 3D emerald glass lightbulb artwork */}
      <motion.div
        animate={reducedMotion ? undefined : { y: [0, -4, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
        whileHover={reducedMotion ? undefined : { scale: 1.04 }}
        className="tg-bulb-frame relative z-10 flex h-[146px] w-[156px] items-center justify-center transition-transform duration-300"
      >
        <img
          src="/images/idea-bulb-3d.jpg"
          alt="Glowing 3D emerald lightbulb with orbiting tool icons"
          loading="lazy"
          draggable={false}
          className="tg-bulb-img h-full w-full scale-[1.08] object-contain"
        />
      </motion.div>
    </div>
  );
}

export function AboutView() {
  const { openCategory, openContact, openRequestToolModal } = useStore();
  const prefersReducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const floatFarX = useSpring(useTransform(px, [-1, 1], [-18, 18]), { stiffness: 120, damping: 20 });
  const floatFarY = useSpring(useTransform(py, [-1, 1], [-12, 12]), { stiffness: 120, damping: 20 });
  const floatNearX = useSpring(useTransform(px, [-1, 1], [14, -14]), { stiffness: 140, damping: 22 });
  const floatNearY = useSpring(useTransform(py, [-1, 1], [10, -10]), { stiffness: 140, damping: 22 });

  const handleHeroMove = (e: ReactPointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    px.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
    py.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const handleHeroLeave = () => {
    px.set(0);
    py.set(0);
  };

  const categoryCounts = useMemo(
    () => Object.fromEntries(categories.map((cat) => [cat.id, getToolsByCategory(cat.id).length])),
    []
  );

  const heroStats = [
    { icon: Wrench, label: `${totalToolCount}+ Tools` },
    { icon: Layers, label: `${categories.length} Categories` },
    { icon: ShieldCheck, label: "0 KB Uploaded" },
    { icon: Zap, label: "< 10ms Speed" },
  ];

  const pillars = [
    {
      kind: "target" as const,
      title: "Our Mission",
      desc: "Clean, dependable browser tools with zero pop-ups or forced sign-ups.",
    },
    {
      kind: "shield" as const,
      title: "Zero-Tracking Privacy",
      desc: "Files stay on your device with 100% private client-side execution.",
    },
    {
      kind: "gift" as const,
      title: "No Paywalls or Popups",
      desc: "Free forever — no intrusive ads, upgrade prompts, or hidden fees.",
    },
    {
      kind: "sync" as const,
      title: "Cross-Device Sync",
      desc: "Optional free account to sync favorites across desktop and mobile.",
    },
  ];

  const fadeUp = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <div className="min-h-[70vh] bg-slate-50/70 pb-16 dark:bg-[#040d0f]">
      {/* STYLE 01 · Spatial Glassmorphic Editorial Hero + Integrated Flow */}
      <section
        ref={heroRef}
        onPointerMove={handleHeroMove}
        onPointerLeave={handleHeroLeave}
        className="relative -mt-[84px] overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-emerald-50/85 via-teal-50/35 to-slate-50/80 pt-[84px] dark:border-white/[0.06] dark:from-[#081B15] dark:via-[#061316] dark:to-[#040d0f]"
      >
        {/* Layered Spatial Depth Spotlights */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-[34%] h-[360px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-400/20 blur-[120px] dark:bg-emerald-500/18"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 top-28 h-64 w-64 rounded-full bg-teal-300/20 blur-[90px] dark:bg-teal-500/12"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 top-20 h-72 w-72 rounded-full bg-emerald-300/20 blur-[95px] dark:bg-emerald-400/12"
        />

        {/* Subtle Flowing Editorial Wave Ribbons */}
        <svg
          viewBox="0 0 1440 520"
          preserveAspectRatio="none"
          aria-hidden
          className="pointer-events-none absolute inset-0 h-full w-full opacity-55 dark:opacity-35"
        >
          <defs>
            <linearGradient id="about-ribbon-a" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0" />
              <stop offset="45%" stopColor="#34d399" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#14b8a6" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M -60 360 C 260 220, 520 440, 860 260 C 1100 135, 1300 220, 1500 140"
            fill="none"
            stroke="url(#about-ribbon-a)"
            strokeWidth="1.5"
          />
          <path
            d="M -60 220 C 220 350, 560 120, 920 290 C 1180 410, 1320 260, 1500 320"
            fill="none"
            stroke="url(#about-ribbon-a)"
            strokeWidth="1"
            opacity="0.65"
          />
        </svg>

        {/* Floating 3D Glass Crystal — Top Right */}
        <motion.div
          aria-hidden
          style={{ x: floatFarX, y: floatFarY }}
          animate={prefersReducedMotion ? undefined : { y: [0, -10, 0], rotate: [0, 6, 0] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute right-[8%] top-[104px] hidden md:block lg:right-[13%]"
        >
          <svg viewBox="0 0 96 96" width="84" height="84" className="drop-shadow-[0_14px_24px_rgba(16,185,129,0.28)]">
            <defs>
              <linearGradient id="ag-c1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#d1fae5" stopOpacity="0.65" />
                <stop offset="50%" stopColor="#34d399" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#064e3b" stopOpacity="0.45" />
              </linearGradient>
              <linearGradient id="ag-c2" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0.1" />
              </linearGradient>
            </defs>
            <polygon points="48,8 82,28 84,64 50,86 14,66 16,28" fill="url(#ag-c1)" stroke="#a7f3d0" strokeOpacity="0.6" strokeWidth="1.2" />
            <polygon points="48,8 82,28 50,48 16,28" fill="url(#ag-c2)" />
            <line x1="48" y1="8" x2="50" y2="48" stroke="#ecfdf5" strokeOpacity="0.55" strokeWidth="1" />
            <line x1="16" y1="28" x2="50" y2="48" stroke="#ecfdf5" strokeOpacity="0.4" strokeWidth="0.9" />
            <line x1="82" y1="28" x2="50" y2="48" stroke="#ecfdf5" strokeOpacity="0.4" strokeWidth="0.9" />
            <line x1="50" y1="48" x2="50" y2="86" stroke="#6ee7b7" strokeOpacity="0.45" strokeWidth="0.9" />
            <line x1="14" y1="66" x2="50" y2="48" stroke="#6ee7b7" strokeOpacity="0.3" strokeWidth="0.8" />
            <line x1="84" y1="64" x2="50" y2="48" stroke="#6ee7b7" strokeOpacity="0.3" strokeWidth="0.8" />
          </svg>
        </motion.div>

        {/* Floating 3D Isometric Glass Cube — Lower Left */}
        <motion.div
          aria-hidden
          style={{ x: floatNearX, y: floatNearY }}
          animate={prefersReducedMotion ? undefined : { y: [0, 9, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 8.5, delay: 0.6, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute left-[7%] top-[210px] hidden md:block lg:left-[12%]"
        >
          <svg viewBox="0 0 84 84" width="68" height="68" className="drop-shadow-[0_12px_22px_rgba(16,185,129,0.24)]">
            <defs>
              <linearGradient id="ag-cube-top" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ecfdf5" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#6ee7b7" stopOpacity="0.22" />
              </linearGradient>
              <linearGradient id="ag-cube-left" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#34d399" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#065f46" stopOpacity="0.45" />
              </linearGradient>
              <linearGradient id="ag-cube-right" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#99f6e4" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#042f2e" stopOpacity="0.55" />
              </linearGradient>
            </defs>
            <polygon points="42,10 72,26 42,42 12,26" fill="url(#ag-cube-top)" stroke="#a7f3d0" strokeOpacity="0.6" strokeWidth="1" />
            <polygon points="12,26 42,42 42,74 12,58" fill="url(#ag-cube-left)" stroke="#6ee7b7" strokeOpacity="0.45" strokeWidth="1" />
            <polygon points="72,26 42,42 42,74 72,58" fill="url(#ag-cube-right)" stroke="#6ee7b7" strokeOpacity="0.45" strokeWidth="1" />
          </svg>
        </motion.div>

        {/* Small Floating Glass Diamond — Upper Left */}
        <motion.div
          aria-hidden
          style={{ x: floatFarX, y: floatNearY }}
          animate={prefersReducedMotion ? undefined : { y: [0, -6, 0], rotate: [12, 22, 12] }}
          transition={{ duration: 6, delay: 1.1, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute left-[18%] top-[134px] hidden lg:block"
        >
          <svg viewBox="0 0 36 36" width="28" height="28" className="opacity-80 drop-shadow-[0_0_12px_rgba(52,211,153,0.45)]">
            <polygon points="18,3 33,18 18,33 3,18" fill="rgba(167,243,208,0.28)" stroke="#a7f3d0" strokeOpacity="0.65" strokeWidth="1" />
            <line x1="18" y1="3" x2="18" y2="33" stroke="#ecfdf5" strokeOpacity="0.4" strokeWidth="0.8" />
            <line x1="3" y1="18" x2="33" y2="18" stroke="#ecfdf5" strokeOpacity="0.4" strokeWidth="0.8" />
          </svg>
        </motion.div>

        {/* Subtle grid texture */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-grid-pattern-sm opacity-35 dark:opacity-15"
        />

        <div className="relative mx-auto w-full max-w-5xl px-4 pb-12 pt-12 sm:px-6 sm:pt-14 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <motion.span
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-50 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-emerald-700 backdrop-blur-md dark:border-emerald-500/30 dark:bg-emerald-950/60 dark:text-emerald-300"
            >
              About ToolsGrove
            </motion.span>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.1] dark:text-white"
            >
              Simple, private online tools
              <br className="hidden sm:block" />{" "}
              <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-600 bg-clip-text text-transparent dark:from-white dark:via-emerald-200 dark:to-emerald-300">
                for everyone.
              </span>
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16 }}
              className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-[15.5px] dark:text-slate-300/80"
            >
              {`ToolsGrove brings ${totalToolCount} everyday utilities across ${categories.length} categories into one fast, browser-based workspace.`}
            </motion.p>

            {/* Unified Frosted Glass Stat Strip (Style 01 signature bar) */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.48, delay: 0.24 }}
              className="mx-auto mt-7 inline-flex max-w-full flex-wrap items-center justify-center divide-y divide-slate-200/80 rounded-2xl border border-slate-200/90 bg-white/85 px-2 py-1 shadow-sm backdrop-blur-xl sm:flex-nowrap sm:divide-x sm:divide-y-0 dark:divide-white/[0.08] dark:border-white/[0.1] dark:bg-[#0a1616] dark:shadow-[0_14px_38px_-14px_rgba(0,0,0,0.72)]"
            >
              {heroStats.map(({ icon: StatIcon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-700 whitespace-nowrap dark:text-slate-200"
                >
                  <StatIcon className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span>{label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* STYLE 04 · Animated Isometric 3D Glass Pedestal Flow */}
          <IsometricPedestalFlow reducedMotion={Boolean(prefersReducedMotion)} />
        </div>
      </section>

      <div className="mx-auto w-full max-w-5xl space-y-12 px-4 pt-14 sm:px-6 lg:px-8">
        {/* STYLE 02 · 4-Column 3D Spatial Pillar Cards */}
        <section className="grid grid-cols-1 gap-x-4 gap-y-12 pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              {...fadeUp(idx * 0.08)}
              whileHover={prefersReducedMotion ? undefined : { y: -6 }}
              className="group relative flex flex-col items-center rounded-2xl border border-slate-200/90 bg-white px-5 pb-6 pt-14 text-center shadow-sm transition-colors hover:border-emerald-400/55 dark:border-white/[0.08] dark:bg-[#0a1616] dark:shadow-[0_14px_34px_-16px_rgba(0,0,0,0.75)] dark:hover:border-emerald-500/45"
            >
              {/* Subtle top emerald specular line */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent opacity-40 transition-opacity duration-300 group-hover:opacity-100"
              />
              {/* Floating 3D Illustrated Emblem */}
              <motion.div
                animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
                transition={{
                  duration: 3.8 + idx * 0.35,
                  delay: idx * 0.3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute -top-11 left-1/2 -translate-x-1/2 transition-transform duration-300 group-hover:scale-105"
              >
                <PillarEmblem kind={pillar.kind} />
              </motion.div>

              <h3 className="text-[15px] font-bold tracking-tight text-slate-900 dark:text-white">
                {pillar.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {pillar.desc}
              </p>
            </motion.div>
          ))}
        </section>

        {/* Category Spotlight Container */}
        <motion.section
          {...fadeUp(0.1)}
          className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8 dark:border-emerald-500/20 dark:bg-[#081B15] dark:shadow-[0_18px_46px_-20px_rgba(0,0,0,0.8)]"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 left-1/2 h-56 w-[520px] -translate-x-1/2 rounded-full bg-emerald-400/18 blur-[80px] dark:bg-emerald-500/16"
          />

          <div className="relative text-center">
            <h2 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl dark:text-white">
              {`Our Tool Catalog — ${categories.length} Focused Categories`}
            </h2>
          </div>

          <div className="relative mt-6 flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat, idx) => {
              const CatIcon = categoryIconMap[cat.iconName] || Wrench;
              const iconColor = categoryDotAccent[cat.accent] ?? "text-emerald-500";
              return (
                <motion.button
                  key={cat.id}
                  type="button"
                  onClick={() => openCategory(cat.id)}
                  {...fadeUp(Math.min(idx * 0.02, 0.24))}
                  whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-200/90 bg-slate-50/90 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-emerald-400/60 hover:bg-emerald-50 hover:text-emerald-800 dark:border-white/[0.08] dark:bg-[#0a1616] dark:text-slate-200 dark:hover:border-emerald-400/50 dark:hover:bg-[#071113] dark:hover:text-emerald-200"
                >
                  <CatIcon className={cn("h-3.5 w-3.5 shrink-0", iconColor)} />
                  <span>{cat.name}</span>
                  <span className="font-mono text-[10.5px] font-medium text-slate-400 dark:text-slate-500">
                    {categoryCounts[cat.id]}
                  </span>
                </motion.button>
              );
            })}
          </div>

          <div className="relative mt-6 text-center">
            <button
              type="button"
              onClick={() => navigate("/tools")}
              className="group inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 transition-colors hover:text-emerald-600 dark:text-emerald-300 dark:hover:text-emerald-200"
            >
              <span>
                {`Explore ${totalToolCount}+ browser-based tools across ${categories.length} categories`}
              </span>
              <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                →
              </span>
            </button>
          </div>
        </motion.section>

        {/* STYLE 04 · 3D Floating Workspace Tool Request Banner */}
        <motion.section
          {...fadeUp(0.12)}
          className="tg-cta-banner relative grid grid-cols-1 items-center gap-5 overflow-hidden rounded-2xl px-5 py-4 lg:grid-cols-[auto_1fr_auto] lg:px-6 lg:py-3.5"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -left-16 top-1/2 h-56 w-56 -translate-y-1/2 rounded-full bg-emerald-400/20 blur-[70px] dark:bg-emerald-500/20"
          />

          {/* Left: 3D Floating Glass Lightbulb Workspace */}
          <div className="relative flex justify-center lg:justify-start">
            <FloatingIdeaBulb reducedMotion={Boolean(prefersReducedMotion)} />
          </div>

          {/* Center: Copy */}
          <div className="relative min-w-0 text-center lg:text-left">
            <h3 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-[22px] dark:text-white">
              Have an idea for a tool?
            </h3>
            <p className="mx-auto mt-1.5 max-w-[290px] text-[13px] leading-relaxed text-slate-600 lg:mx-0 dark:text-slate-300/80">
              Tell us what would save you time and we&apos;ll consider adding it next.
            </p>
            <p className="mt-2.5 inline-flex items-center gap-1.5 text-[11.5px] font-medium text-emerald-700 dark:text-emerald-300/90">
              <Check className="h-3.5 w-3.5 shrink-0" />
              <span>Free forever · Custom utilities built for our users</span>
            </p>
          </div>

          {/* Right: 3 Action Buttons on ONE Single Horizontal Row */}
          <div className="relative flex shrink-0 flex-wrap items-center justify-center gap-2 lg:flex-nowrap lg:justify-end">
            <Button
              onClick={openRequestToolModal}
              className="tg-cta-primary-btn h-10 shrink-0 gap-1.5 whitespace-nowrap rounded-xl bg-emerald-600 px-4 text-xs font-bold text-white transition-all hover:bg-emerald-500 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
            >
              <Rocket className="h-3.5 w-3.5 shrink-0" />
              Request a Tool
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate("/tools")}
              className="tg-cta-glass-btn h-10 shrink-0 gap-1.5 whitespace-nowrap rounded-xl px-3.5 text-xs font-semibold text-emerald-800 transition-all hover:bg-emerald-50 dark:text-white"
            >
              <Search className="h-3.5 w-3.5 shrink-0 text-emerald-700 dark:text-slate-300" />
              {`Browse ${totalToolCount} Tools`}
            </Button>
            <Button
              variant="outline"
              onClick={openContact}
              className="tg-cta-glass-btn h-10 shrink-0 whitespace-nowrap rounded-xl px-3.5 text-xs font-semibold text-slate-700 transition-all hover:bg-slate-50 dark:text-slate-100"
            >
              Contact Us
            </Button>
          </div>
        </motion.section>
      </div>
    </div>
  );
}

export function PrivacyView() {
  return (
    <InfoPageLayout
      badge="Legal"
      title="Privacy Policy"
      subtitle="Clear, plain-English details about what stays on your device and what is stored when you interact with optional server features."
      updated="December 2026"
      icon={ShieldCheck}
      sections={[
        {
          title: "1. Client-Side Tool Processing",
          body: [
            "ToolsGrove utilities run directly inside your web browser. Text, numbers, PDFs, images, code, and files entered into tools are processed locally and are not uploaded to our servers.",
          ],
        },
        {
          title: "2. Information You Voluntarily Submit",
          body: ["We only store data when you explicitly choose to use an account or form feature:"],
          bullets: [
            "Optional Account: your display name, email address, securely hashed password (PBKDF2-SHA512), and synced favorite tool IDs.",
            "Reviews: the display name, star rating, and comment you submit on a tool page.",
            "Contact & Tool Requests: the details you enter in the contact form or tool request form.",
            "Newsletter: your email address if you subscribe to updates (you can unsubscribe at any time).",
          ],
        },
        {
          title: "3. Browser Storage & Cookies",
          body: [
            "Favorites and recently used tools are stored locally in your browser's localStorage when signed out. A single HttpOnly, SameSite=Lax signed session cookie (tg_session) is set only when you sign in to an account.",
          ],
        },
        {
          title: "4. Security & Data Deletion",
          body: [
            "Passwords are never stored in plain text. You may permanently delete your account and synced favorites at any time from your Account page.",
          ],
        },
        {
          title: "5. Third-Party Advertising & Analytics",
          body: [
            "ToolsGrove does not sell your personal information and avoids invasive cross-site tracking. If you have privacy questions, please reach out through our Contact page.",
          ],
        },
      ]}
      footerNote={
        <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-600 dark:border-white/[0.08] dark:bg-[#0d1822] dark:text-slate-300">
          <Lock className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          <span>Questions about your data?</span>
          <button
            type="button"
            onClick={() => navigate("/contact")}
            className="font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
          >
            Contact us →
          </button>
        </div>
      }
    />
  );
}

export function TermsView() {
  return (
    <InfoPageLayout
      badge="Legal"
      title="Terms of Service"
      subtitle="Simple ground rules for using ToolsGrove and our free online utilities."
      updated="December 2026"
      icon={FileText}
      sections={[
        {
          title: "1. Free Use License",
          body: [
            "ToolsGrove tools are free for personal, educational, and commercial use. You may use outputs generated by our calculators, converters, generators, and utilities without attribution.",
          ],
        },
        {
          title: "2. Acceptable Use",
          body: ["When using optional community features (accounts, reviews, contact forms, or APIs), you agree not to:"],
          bullets: [
            "Submit spam, malicious payloads, or unlawful content.",
            "Attempt to disrupt, scrape aggressively, or bypass rate limits and authentication controls.",
            "Impersonate another person or submit deceptive reviews.",
          ],
        },
        {
          title: "3. Accuracy & Disclaimer",
          body: [
            "Tools are provided 'as is' without warranties of any kind. Always independently verify critical financial, medical, legal, cryptographic, or production outputs before relying on them.",
          ],
        },
        {
          title: "4. Account Responsibility",
          body: [
            "If you create an account, you are responsible for keeping your password confidential. We reserve the right to remove accounts or reviews that violate these terms.",
          ],
        },
        {
          title: "5. Updates to These Terms",
          body: [
            "We may update these terms periodically as ToolsGrove grows. Continued use of the site after updates constitutes acceptance of the revised terms.",
          ],
        },
      ]}
    />
  );
}

export function CookiesView() {
  return (
    <InfoPageLayout
      badge="Legal"
      title="Cookie Policy"
      subtitle="ToolsGrove keeps cookies and browser storage strictly minimal and transparent."
      updated="December 2026"
      icon={Cookie}
      sections={[
        {
          title: "1. Strictly Necessary Session Cookie",
          body: [
            "When you sign in to an optional ToolsGrove account, we set a single signed HttpOnly cookie named tg_session. It keeps you authenticated for up to 7 days and is deleted when you sign out.",
          ],
        },
        {
          title: "2. Local Browser Storage",
          body: ["To improve usability without requiring an account, your browser stores:"],
          bullets: [
            "toolsgrove-state — your local favorite tools and recently used tool list.",
            "toolsgrove-cookie-consent — remembers that you dismissed the privacy notice.",
            "theme — remembers your light or dark appearance preference.",
          ],
        },
        {
          title: "3. Managing or Clearing Storage",
          body: [
            "You can clear cookies and local storage at any time via your browser settings. Clearing them will sign you out and reset locally saved preferences without affecting the tools themselves.",
          ],
        },
      ]}
    />
  );
}
