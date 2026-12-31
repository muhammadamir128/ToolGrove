"use client";

import { useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Calculator,
  Check,
  ChevronDown,
  Clock,
  Code2,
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

                {/* Twinkling Animated 4-Point Stars & Rising Sparkle Particles */}
                {(() => {
                  const star4 =
                    "M0 -9 C1.2 -2.6 2.6 -1.2 9 0 C2.6 1.2 1.2 2.6 0 9 C-1.2 2.6 -2.6 1.2 -9 0 C-2.6 -1.2 -1.2 -2.6 0 -9 Z";
                  const d = i * 0.48;
                  return (
                    <g>
                      {/* Primary upper-right twinkling star */}
                      <g transform={`translate(${cx + 44} 38)`}>
                        <motion.g
                          animate={
                            reducedMotion
                              ? { opacity: 0.92 }
                              : {
                                  opacity: [0.42, 1, 0.42],
                                  scale: [0.72, 1.18, 0.72],
                                  rotate: [0, 14, 0],
                                }
                          }
                          transition={{ duration: 2.8, delay: d, repeat: Infinity, ease: "easeInOut" }}
                        >
                          <path d={star4} fill="#6ee7b7" filter="url(#iso-glow)" />
                          <path d={star4} fill="#ecfdf5" transform="scale(0.62)" />
                        </motion.g>
                      </g>

                      {/* Secondary upper-left twinkling star */}
                      <g transform={`translate(${cx - 48} 54)`}>
                        <motion.g
                          animate={
                            reducedMotion
                              ? { opacity: 0.85 }
                              : {
                                  opacity: [0.35, 0.96, 0.35],
                                  scale: [0.55, 0.92, 0.55],
                                  rotate: [0, -12, 0],
                                }
                          }
                          transition={{ duration: 3.3, delay: d + 0.7, repeat: Infinity, ease: "easeInOut" }}
                        >
                          <path d={star4} fill="#34d399" filter="url(#iso-soft)" />
                          <path d={star4} fill="#ecfdf5" transform="scale(0.58)" />
                        </motion.g>
                      </g>

                      {/* Lower-right accent star near beam shoulder */}
                      <g transform={`translate(${cx + 52} 92)`}>
                        <motion.g
                          animate={
                            reducedMotion
                              ? { opacity: 0.78 }
                              : {
                                  opacity: [0.28, 0.92, 0.28],
                                  scale: [0.38, 0.68, 0.38],
                                }
                          }
                          transition={{ duration: 2.4, delay: d + 1.1, repeat: Infinity, ease: "easeInOut" }}
                        >
                          <path d={star4} fill="#a7f3d0" filter="url(#iso-soft)" />
                        </motion.g>
                      </g>

                      {/* Tiny top-center floating crown star */}
                      <g transform={`translate(${cx - 14} 22)`}>
                        <motion.g
                          animate={
                            reducedMotion
                              ? { opacity: 0.7 }
                              : {
                                  opacity: [0.22, 0.88, 0.22],
                                  scale: [0.32, 0.56, 0.32],
                                  y: [2, -6, 2],
                                }
                          }
                          transition={{ duration: 3.1, delay: d + 0.3, repeat: Infinity, ease: "easeInOut" }}
                        >
                          <path d={star4} fill="#ecfdf5" />
                        </motion.g>
                      </g>

                      {/* Rising animated mini starlets & luminous orb dust inside beam */}
                      {!reducedMotion && (
                        <>
                          <g transform={`translate(${cx - 28} ${cy - 18})`}>
                            <motion.g
                              animate={{ y: [0, -56], opacity: [0, 0.95, 0], scale: [0.35, 0.52, 0.2] }}
                              transition={{ duration: 3.2, delay: d + 0.2, repeat: Infinity, ease: "easeOut" }}
                            >
                              <path d={star4} fill="#d1fae5" />
                            </motion.g>
                          </g>
                          <g transform={`translate(${cx + 28} ${cy - 14})`}>
                            <motion.g
                              animate={{ y: [0, -60], opacity: [0, 0.9, 0], scale: [0.3, 0.48, 0.18] }}
                              transition={{ duration: 3.6, delay: d + 1.4, repeat: Infinity, ease: "easeOut" }}
                            >
                              <path d={star4} fill="#a7f3d0" />
                            </motion.g>
                          </g>
                          <motion.circle
                            cx={cx - 34}
                            cy={cy - 10}
                            r="2.2"
                            fill="#ecfdf5"
                            filter="url(#iso-soft)"
                            animate={{ y: [0, -48], opacity: [0, 0.95, 0] }}
                            transition={{ duration: 2.9, delay: d + 0.5, repeat: Infinity, ease: "easeOut" }}
                          />
                          <motion.circle
                            cx={cx + 34}
                            cy={cy - 8}
                            r="2"
                            fill="#6ee7b7"
                            filter="url(#iso-soft)"
                            animate={{ y: [0, -54], opacity: [0, 0.9, 0] }}
                            transition={{ duration: 3.4, delay: d + 1.1, repeat: Infinity, ease: "easeOut" }}
                          />
                          <motion.circle
                            cx={cx + 8}
                            cy={cy - 22}
                            r="1.8"
                            fill="#a7f3d0"
                            animate={{ y: [0, -44], opacity: [0, 0.85, 0] }}
                            transition={{ duration: 2.6, delay: d + 0.8, repeat: Infinity, ease: "easeOut" }}
                          />
                          <motion.circle
                            cx={cx - 10}
                            cy={cy - 14}
                            r="1.6"
                            fill="#34d399"
                            animate={{ y: [0, -50], opacity: [0, 0.82, 0] }}
                            transition={{ duration: 3.1, delay: d + 1.8, repeat: Infinity, ease: "easeOut" }}
                          />
                        </>
                      )}
                    </g>
                  );
                })()}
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
   STYLE 02 · 3D SPATIAL PILLAR EMBLEMS (ANIMATED)
========================================================= */
function PillarEmblem({
  kind,
  reducedMotion,
}: {
  kind: "target" | "shield" | "gift" | "sync";
  reducedMotion: boolean;
}) {
  const starPath = "M0 -8 C1 -2.4 2.4 -1 8 0 C2.4 1 1 2.4 0 8 C-1 2.4 -2.4 1 -8 0 C-2.4 -1 -1 -2.4 0 -8 Z";

  if (kind === "target") {
    return (
      <svg viewBox="0 0 128 128" width="108" height="108" aria-hidden className="overflow-visible">
        <defs>
          <filter id="pe-v3-tg-glow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="5.5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="pe-v3-tg-soft" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="2.4" />
          </filter>
          <radialGradient id="pe-v3-tg-aura" cx="50%" cy="48%" r="52%">
            <stop offset="0%" stopColor="#6ee7b7" stopOpacity="0.58" />
            <stop offset="52%" stopColor="#10b981" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
          </radialGradient>
          {/* Translucent smoked-chrome frosted glass pedestal */}
          <linearGradient id="pe-v3-tg-ped-side" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#112824" stopOpacity="0.88" />
            <stop offset="28%" stopColor="#4b6b66" stopOpacity="0.78" />
            <stop offset="52%" stopColor="#a7f3d0" stopOpacity="0.62" />
            <stop offset="76%" stopColor="#26433e" stopOpacity="0.84" />
            <stop offset="100%" stopColor="#0d1f1c" stopOpacity="0.9" />
          </linearGradient>
          <radialGradient id="pe-v3-tg-ped-top" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#6ee7b7" stopOpacity="0.55" />
            <stop offset="65%" stopColor="#1f3b36" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#a7f3d0" stopOpacity="0.48" />
          </radialGradient>
          {/* Thick left-side emerald chrome glass extrusion */}
          <linearGradient id="pe-v3-tg-slab" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ecfdf5" stopOpacity="0.85" />
            <stop offset="28%" stopColor="#6ee7b7" stopOpacity="0.65" />
            <stop offset="65%" stopColor="#065f46" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#022c22" stopOpacity="0.94" />
          </linearGradient>
          {/* Translucent glass face outer ring */}
          <linearGradient id="pe-v3-tg-glass-outer" x1="14%" y1="8%" x2="88%" y2="92%">
            <stop offset="0%" stopColor="#ecfdf5" stopOpacity="0.86" />
            <stop offset="32%" stopColor="#6ee7b7" stopOpacity="0.56" />
            <stop offset="66%" stopColor="#10b981" stopOpacity="0.44" />
            <stop offset="100%" stopColor="#d1fae5" stopOpacity="0.72" />
          </linearGradient>
          <linearGradient id="pe-v3-tg-glass-dark" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#064e3b" stopOpacity="0.78" />
            <stop offset="55%" stopColor="#042f2e" stopOpacity="0.86" />
            <stop offset="100%" stopColor="#065f46" stopOpacity="0.72" />
          </linearGradient>
          <linearGradient id="pe-v3-tg-glass-mid" x1="10%" y1="10%" x2="90%" y2="90%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
            <stop offset="42%" stopColor="#a7f3d0" stopOpacity="0.78" />
            <stop offset="82%" stopColor="#34d399" stopOpacity="0.62" />
            <stop offset="100%" stopColor="#059669" stopOpacity="0.78" />
          </linearGradient>
          <radialGradient id="pe-v3-tg-core" cx="46%" cy="42%" r="60%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="40%" stopColor="#d1fae5" />
            <stop offset="78%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#059669" />
          </radialGradient>
          {/* Brushed chrome-emerald arrow shaft & translucent glass fletching */}
          <linearGradient id="pe-v3-tg-chrome" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="38%" stopColor="#cbd5e1" />
            <stop offset="68%" stopColor="#6ee7b7" />
            <stop offset="100%" stopColor="#0f766e" />
          </linearGradient>
          <linearGradient id="pe-v3-tg-fin-a" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ecfdf5" stopOpacity="0.9" />
            <stop offset="52%" stopColor="#6ee7b7" stopOpacity="0.62" />
            <stop offset="100%" stopColor="#059669" stopOpacity="0.75" />
          </linearGradient>
          <linearGradient id="pe-v3-tg-fin-b" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a7f3d0" stopOpacity="0.78" />
            <stop offset="65%" stopColor="#10b981" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#064e3b" stopOpacity="0.78" />
          </linearGradient>
          <linearGradient id="pe-v3-tg-sweep" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#34d399" stopOpacity="0" />
            <stop offset="48%" stopColor="#6ee7b7" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#ecfdf5" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="pe-v3-tg-spec" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Pulsing luminous emerald ambient aura */}
        <motion.circle
          cx="64"
          cy="58"
          r="52"
          fill="url(#pe-v3-tg-aura)"
          animate={reducedMotion ? undefined : { opacity: [0.65, 1, 0.65], scale: [0.94, 1.06, 0.94] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "64px 58px" }}
        />

        {/* Subtle sweeping ambient motion arc behind left side */}
        <path
          d="M 22 72 C 18 46, 30 28, 48 22"
          fill="none"
          stroke="url(#pe-v3-tg-sweep)"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.75"
          filter="url(#pe-v3-tg-soft)"
        />
        <path
          d="M 16 78 C 12 58, 18 42, 26 32"
          fill="none"
          stroke="url(#pe-v3-tg-sweep)"
          strokeWidth="1.3"
          strokeLinecap="round"
          opacity="0.6"
        />

        {/* Style 01 · Frosted Glass & Emerald Chrome Cylindrical Pedestal Base */}
        <g>
          <ellipse cx="64" cy="112" rx="34" ry="5.5" fill="#022c22" opacity="0.58" filter="url(#pe-v3-tg-soft)" />
          {/* Pedestal glass body */}
          <path
            d="M 33 100 V 107 A 31 7 0 0 0 95 107 V 100 Z"
            fill="url(#pe-v3-tg-ped-side)"
            stroke="#a7f3d0"
            strokeOpacity="0.45"
            strokeWidth="0.9"
          />
          {/* Pedestal glossy top face catching green bounce light */}
          <ellipse
            cx="64"
            cy="100"
            rx="31"
            ry="6.8"
            fill="url(#pe-v3-tg-ped-top)"
            stroke="#ecfdf5"
            strokeOpacity="0.72"
            strokeWidth="1"
          />
          {/* Subtle glowing reflection pool from target disc */}
          <ellipse cx="64" cy="100" rx="18" ry="3.4" fill="#6ee7b7" opacity="0.42" filter="url(#pe-v3-tg-soft)" />
        </g>

        {/* Upright 3D Glassmorphic Target Disc (turned slightly right, thick glass edge on left) */}
        <g>
          {/* Rear/left extruded thick smoked-glass rim */}
          <ellipse
            cx="59.5"
            cy="58"
            rx="37.5"
            ry="40"
            fill="url(#pe-v3-tg-slab)"
            stroke="#d1fae5"
            strokeOpacity="0.55"
            strokeWidth="1.1"
          />
          {/* Mid chrome bevel separator */}
          <ellipse
            cx="63"
            cy="58"
            rx="37"
            ry="39.5"
            fill="#065f46"
            fillOpacity="0.55"
            stroke="#ecfdf5"
            strokeOpacity="0.75"
            strokeWidth="1.2"
          />

          {/* Main front frosted translucent glass disc face */}
          <ellipse
            cx="65.5"
            cy="58"
            rx="36"
            ry="38.5"
            fill="url(#pe-v3-tg-glass-outer)"
            stroke="#ecfdf5"
            strokeOpacity="0.92"
            strokeWidth="1.8"
          />

          {/* Ring 2: smoked emerald glass channel */}
          <ellipse
            cx="65.5"
            cy="58"
            rx="28.5"
            ry="30.5"
            fill="url(#pe-v3-tg-glass-dark)"
            stroke="#a7f3d0"
            strokeOpacity="0.62"
            strokeWidth="1.2"
          />

          {/* Ring 3: glossy translucent white-mint glass ring */}
          <ellipse
            cx="65.5"
            cy="58"
            rx="21.5"
            ry="23"
            fill="url(#pe-v3-tg-glass-mid)"
            stroke="#ffffff"
            strokeOpacity="0.88"
            strokeWidth="1.3"
          />

          {/* Ring 4: inner deep emerald channel */}
          <ellipse
            cx="65.5"
            cy="58"
            rx="14"
            ry="15"
            fill="url(#pe-v3-tg-glass-dark)"
            stroke="#6ee7b7"
            strokeOpacity="0.75"
            strokeWidth="1.1"
          />

          {/* Glowing center bullseye core */}
          <ellipse
            cx="65.5"
            cy="58"
            rx="8.2"
            ry="8.8"
            fill="url(#pe-v3-tg-core)"
            filter="url(#pe-v3-tg-glow)"
          />
          <ellipse cx="65.5" cy="58" rx="3.8" ry="4" fill="#ffffff" />

          {/* Tactile curved glass specular reflections (left & top dome) */}
          <path
            d="M 35 46 C 39 28, 56 20, 74 23 C 58 26, 45 36, 40 52 Z"
            fill="url(#pe-v3-tg-spec)"
          />
          <path
            d="M 35 66 C 38 80, 49 90, 62 93"
            fill="none"
            stroke="#ecfdf5"
            strokeOpacity="0.65"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M 94 40 C 98 47, 99.5 55, 99 63"
            fill="none"
            stroke="#d1fae5"
            strokeOpacity="0.58"
            strokeWidth="1.6"
            strokeLinecap="round"
          />

          {/* Diagonal subtle glass arrow shadow */}
          <line
            x1="67"
            y1="61"
            x2="96"
            y2="46"
            stroke="#022c22"
            strokeOpacity="0.4"
            strokeWidth="4"
            strokeLinecap="round"
            filter="url(#pe-v3-tg-soft)"
          />
        </g>

        {/* Live pulsing bullseye impact ring */}
        <motion.circle
          cx="65.5"
          cy="58"
          r="6"
          fill="none"
          stroke="#ecfdf5"
          strokeWidth="1.5"
          animate={reducedMotion ? undefined : { r: [5, 17], opacity: [0.92, 0] }}
          transition={{ duration: 2.3, repeat: Infinity, ease: "easeOut" }}
        />

        {/* Emerald-Chrome 3D Arrow with Translucent Glass Fletching */}
        <motion.g
          animate={reducedMotion ? undefined : { x: [0, 1.8, 0], y: [0, -1.8, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Tip contact glow */}
          <circle cx="65.5" cy="58" r="3.4" fill="#ffffff" opacity="0.9" filter="url(#pe-v3-tg-glow)" />
          {/* Brushed chrome cylindrical shaft */}
          <line x1="66" y1="57.5" x2="108" y2="16" stroke="#064e3b" strokeWidth="5.8" strokeLinecap="round" />
          <line x1="66" y1="57.5" x2="108" y2="16" stroke="url(#pe-v3-tg-chrome)" strokeWidth="3.6" strokeLinecap="round" />
          <line x1="67" y1="55.5" x2="106.5" y2="16.5" stroke="#ffffff" strokeOpacity="0.92" strokeWidth="1" strokeLinecap="round" />

          {/* Translucent glass feathered fletching — upper fin */}
          <path
            d="M 88 36 L 87 20 L 101 8 L 102 22 Z"
            fill="url(#pe-v3-tg-fin-a)"
            stroke="#ecfdf5"
            strokeOpacity="0.88"
            strokeWidth="1"
            strokeLinejoin="round"
          />
          <line x1="92" y1="31" x2="91" y2="19" stroke="#ecfdf5" strokeOpacity="0.58" strokeWidth="0.9" />
          <line x1="96.5" y1="27" x2="95.5" y2="14" stroke="#ecfdf5" strokeOpacity="0.58" strokeWidth="0.9" />

          {/* Translucent glass feathered fletching — lower fin */}
          <path
            d="M 89 37 L 105 38 L 117 24 L 102 23 Z"
            fill="url(#pe-v3-tg-fin-b)"
            stroke="#a7f3d0"
            strokeOpacity="0.82"
            strokeWidth="1"
            strokeLinejoin="round"
          />
          <line x1="95" y1="36" x2="107" y2="31" stroke="#d1fae5" strokeOpacity="0.55" strokeWidth="0.9" />
          <line x1="100" y1="36.5" x2="112" y2="27" stroke="#d1fae5" strokeOpacity="0.55" strokeWidth="0.9" />
        </motion.g>

        {/* Translucent floating glass micro-bubbles (Style 01 touch) */}
        <circle cx="29" cy="18" r="4" fill="#d1fae5" fillOpacity="0.45" stroke="#ecfdf5" strokeOpacity="0.72" strokeWidth="0.8" />
        <circle cx="27.8" cy="16.8" r="1.2" fill="#ffffff" opacity="0.88" />
        <circle cx="20" cy="80" r="3" fill="#6ee7b7" fillOpacity="0.48" stroke="#ecfdf5" strokeOpacity="0.65" strokeWidth="0.7" />
        <circle cx="109" cy="60" r="1.9" fill="#a7f3d0" opacity="0.82" />

        {/* Crisp 4-point star sparkles */}
        <motion.g
          transform="translate(103 80) scale(0.95)"
          animate={reducedMotion ? undefined : { scale: [0.68, 1.15, 0.68], opacity: [0.68, 1, 0.68] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <path d={starPath} fill="#ecfdf5" filter="url(#pe-v3-tg-glow)" />
        </motion.g>
        <motion.g
          transform="translate(36 28) scale(0.55)"
          animate={reducedMotion ? undefined : { scale: [0.42, 0.72, 0.42], opacity: [0.55, 1, 0.55] }}
          transition={{ duration: 3.1, delay: 0.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <path d={starPath} fill="#d1fae5" />
        </motion.g>
        <motion.g
          transform="translate(111 71) scale(0.42)"
          animate={reducedMotion ? undefined : { scale: [0.3, 0.55, 0.3], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2.9, delay: 1, repeat: Infinity, ease: "easeInOut" }}
        >
          <path d={starPath} fill="#a7f3d0" />
        </motion.g>
      </svg>
    );
  }

  if (kind === "shield") {
    return (
      <svg viewBox="0 0 128 128" width="108" height="108" aria-hidden className="overflow-visible">
        <defs>
          <filter id="pe-v2-sh-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="pe-v2-sh-soft" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="2.6" />
          </filter>
          <radialGradient id="pe-v2-sh-aura" cx="50%" cy="48%" r="50%">
            <stop offset="0%" stopColor="#6ee7b7" stopOpacity="0.54" />
            <stop offset="56%" stopColor="#10b981" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="pe-v2-sh-slab" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#059669" />
            <stop offset="60%" stopColor="#065f46" />
            <stop offset="100%" stopColor="#022c22" />
          </linearGradient>
          <linearGradient id="pe-v2-sh-outer" x1="12%" y1="6%" x2="88%" y2="96%">
            <stop offset="0%" stopColor="#ecfdf5" stopOpacity="0.95" />
            <stop offset="28%" stopColor="#6ee7b7" stopOpacity="0.88" />
            <stop offset="66%" stopColor="#10b981" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#064e3b" stopOpacity="0.96" />
          </linearGradient>
          <linearGradient id="pe-v2-sh-inner" x1="20%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#0f766e" stopOpacity="0.82" />
            <stop offset="48%" stopColor="#064e3b" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#022c22" stopOpacity="0.96" />
          </linearGradient>
          <linearGradient id="pe-v2-sh-lock" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="45%" stopColor="#d1fae5" />
            <stop offset="100%" stopColor="#6ee7b7" />
          </linearGradient>
          <linearGradient id="pe-v2-sh-shackle" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6ee7b7" />
            <stop offset="40%" stopColor="#ffffff" />
            <stop offset="75%" stopColor="#d1fae5" />
            <stop offset="100%" stopColor="#34d399" />
          </linearGradient>
          <clipPath id="pe-v2-sh-clip">
            <path d="M64 18 L99 31 V58 C99 82 84 98 64 109 C44 98 29 82 29 58 V31 Z" />
          </clipPath>
        </defs>

        {/* Pulsing emerald aura */}
        <motion.circle
          cx="64"
          cy="64"
          r="52"
          fill="url(#pe-v2-sh-aura)"
          animate={reducedMotion ? undefined : { opacity: [0.65, 1, 0.65], scale: [0.94, 1.06, 0.94] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "64px 64px" }}
        />

        {/* Soft bottom shadow */}
        <ellipse cx="64" cy="112" rx="24" ry="5" fill="#022c22" opacity="0.52" filter="url(#pe-v2-sh-soft)" />

        {/* Extruded 3D shield rear slab */}
        <path
          d="M64 21 L101 34 V61 C101 86 85 102 64 113 C43 102 27 86 27 61 V34 Z"
          fill="url(#pe-v2-sh-slab)"
          stroke="#6ee7b7"
          strokeOpacity="0.35"
          strokeWidth="1"
        />

        {/* Front crystalline translucent 3D glass shield */}
        <path
          d="M64 16 L100 29 V57 C100 82 84 99 64 110 C44 99 28 82 28 57 V29 Z"
          fill="url(#pe-v2-sh-outer)"
          stroke="#ecfdf5"
          strokeOpacity="0.88"
          strokeWidth="1.8"
        />

        {/* Left-half faceted specular glass highlight */}
        <path
          d="M64 16 L28 29 V57 C28 82 44 99 64 110 Z"
          fill="#ffffff"
          fillOpacity="0.16"
        />

        {/* Inner recessed emerald vault */}
        <path
          d="M64 25 L91 35 V56 C91 76 79 90 64 99 C49 90 37 76 37 56 V35 Z"
          fill="url(#pe-v2-sh-inner)"
          stroke="#a7f3d0"
          strokeOpacity="0.58"
          strokeWidth="1.3"
        />

        {/* Animated diagonal glass sheen sweeping across shield */}
        {!reducedMotion && (
          <g clipPath="url(#pe-v2-sh-clip)">
            <motion.rect
              y="-10"
              width="22"
              height="140"
              transform="rotate(24 64 64)"
              fill="#ffffff"
              fillOpacity="0.22"
              animate={{ x: [-40, 145] }}
              transition={{ duration: 3.8, repeat: Infinity, repeatDelay: 1.8, ease: "easeInOut" }}
            />
          </g>
        )}

        {/* Padlock drop shadow */}
        <rect x="49" y="57" width="32" height="27" rx="6.5" fill="#022c22" opacity="0.55" filter="url(#pe-v2-sh-soft)" />

        {/* 3D Glossy White-Mint Padlock */}
        <g>
          {/* Metallic curved shackle */}
          <path
            d="M52 58 V49 A12 12 0 0 1 76 49 V58"
            fill="none"
            stroke="#065f46"
            strokeWidth="7.5"
            strokeLinecap="round"
          />
          <path
            d="M52 58 V49 A12 12 0 0 1 76 49 V58"
            fill="none"
            stroke="url(#pe-v2-sh-shackle)"
            strokeWidth="5.2"
            strokeLinecap="round"
          />
          {/* Shackle inner specular glint */}
          <path
            d="M54 49 A10 10 0 0 1 68 39.8"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.3"
            strokeLinecap="round"
            opacity="0.95"
          />

          {/* Rounded 3D padlock body */}
          <rect
            x="47"
            y="55"
            width="34"
            height="27"
            rx="6.5"
            fill="url(#pe-v2-sh-lock)"
            stroke="#ffffff"
            strokeOpacity="0.88"
            strokeWidth="1.2"
          />
          {/* Top glossy bevel edge */}
          <line x1="53" y1="57.2" x2="75" y2="57.2" stroke="#ffffff" strokeOpacity="0.95" strokeWidth="1.2" strokeLinecap="round" />
          {/* Bottom shading strip */}
          <path d="M49 76 C56 80 72 80 79 76 L79 77 C78 80 76 82 73 82 H55 C52 82 50 80 49 77 Z" fill="#059669" opacity="0.32" />

          {/* Glowing dark keyhole */}
          <circle cx="64" cy="66.2" r="3.8" fill="#064e3b" />
          <path d="M62 67.5 H66 L67.2 75 H60.8 Z" fill="#064e3b" />
          <circle cx="64" cy="65.6" r="1.4" fill="#34d399" opacity="0.65" />
        </g>

        {/* Crisp 4-point star sparkles */}
        <motion.g
          transform="translate(99 24) scale(0.9)"
          animate={reducedMotion ? undefined : { scale: [0.68, 1.12, 0.68], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <path d={starPath} fill="#ecfdf5" filter="url(#pe-v2-sh-glow)" />
        </motion.g>
        <motion.g
          transform="translate(26 42) scale(0.55)"
          animate={reducedMotion ? undefined : { scale: [0.4, 0.68, 0.4], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3.1, delay: 0.7, repeat: Infinity, ease: "easeInOut" }}
        >
          <path d={starPath} fill="#a7f3d0" />
        </motion.g>
        <circle cx="94" cy="92" r="2" fill="#6ee7b7" opacity="0.82" />
        <circle cx="34" cy="22" r="1.6" fill="#ecfdf5" opacity="0.78" />
      </svg>
    );
  }

  if (kind === "gift") {
    return (
      <svg viewBox="0 0 128 128" width="108" height="108" aria-hidden className="overflow-visible">
        <defs>
          <filter id="pe-v2-gf-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="pe-v2-gf-soft" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="2.6" />
          </filter>
          <radialGradient id="pe-v2-gf-aura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#6ee7b7" stopOpacity="0.56" />
            <stop offset="56%" stopColor="#10b981" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="pe-v2-gf-left" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#34d399" />
            <stop offset="60%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#047857" />
          </linearGradient>
          <linearGradient id="pe-v2-gf-right" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="55%" stopColor="#065f46" />
            <stop offset="100%" stopColor="#022c22" />
          </linearGradient>
          <linearGradient id="pe-v2-gf-top" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#d1fae5" />
            <stop offset="55%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
          <linearGradient id="pe-v2-gf-ribbon" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="50%" stopColor="#d1fae5" />
            <stop offset="100%" stopColor="#6ee7b7" />
          </linearGradient>
          <linearGradient id="pe-v2-gf-bow-bright" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="55%" stopColor="#d1fae5" />
            <stop offset="100%" stopColor="#34d399" />
          </linearGradient>
          <linearGradient id="pe-v2-gf-bow-dark" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a7f3d0" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
        </defs>

        {/* Pulsing aura */}
        <motion.circle
          cx="64"
          cy="64"
          r="52"
          fill="url(#pe-v2-gf-aura)"
          animate={reducedMotion ? undefined : { opacity: [0.65, 1, 0.65], scale: [0.94, 1.07, 0.94] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "64px 64px" }}
        />

        {/* Ground contact shadow */}
        <ellipse cx="64" cy="108" rx="34" ry="7" fill="#022c22" opacity="0.54" filter="url(#pe-v2-gf-soft)" />

        {/* 3D Glass Gift Cube Body */}
        <g>
          {/* Left face */}
          <polygon
            points="28,54 64,71 64,106 28,89"
            fill="url(#pe-v2-gf-left)"
            stroke="#a7f3d0"
            strokeOpacity="0.62"
            strokeWidth="1.2"
          />
          {/* Right face */}
          <polygon
            points="100,54 64,71 64,106 100,89"
            fill="url(#pe-v2-gf-right)"
            stroke="#6ee7b7"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          {/* Subtle glowing edge ridge down center */}
          <line x1="64" y1="71" x2="64" y2="106" stroke="#ecfdf5" strokeOpacity="0.55" strokeWidth="1.2" />

          {/* Glossy vertical wrap ribbons */}
          <polygon points="41.5,60.3 50.5,64.6 50.5,99.6 41.5,95.3" fill="url(#pe-v2-gf-ribbon)" opacity="0.92" />
          <polygon points="86.5,60.3 77.5,64.6 77.5,99.6 86.5,95.3" fill="url(#pe-v2-gf-ribbon)" opacity="0.72" />

          {/* Contact shadow band under overhanging lid */}
          <polygon points="28,54 64,71 64,77 28,60" fill="#022c22" opacity="0.34" />
          <polygon points="100,54 64,71 64,77 100,60" fill="#022c22" opacity="0.42" />
        </g>

        {/* Gently bobbing 3D Beveled Lid + Sculpted Volumetric Satin Bow */}
        <motion.g
          animate={reducedMotion ? undefined : { y: [0, -3.5, 0] }}
          transition={{ duration: 3.3, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Lid vertical side skirts */}
          <polygon points="22,45 64,65 64,73 22,53" fill="#059669" stroke="#a7f3d0" strokeOpacity="0.55" strokeWidth="1" />
          <polygon points="106,45 64,65 64,73 106,53" fill="#064e3b" stroke="#6ee7b7" strokeOpacity="0.4" strokeWidth="1" />
          {/* Lid ribbon side tabs */}
          <polygon points="38,52.6 48,57.4 48,65.4 38,60.6" fill="#ecfdf5" opacity="0.95" />
          <polygon points="90,52.6 80,57.4 80,65.4 90,60.6" fill="#a7f3d0" opacity="0.78" />

          {/* Lid top diamond surface */}
          <polygon
            points="64,25 106,45 64,65 22,45"
            fill="url(#pe-v2-gf-top)"
            stroke="#ecfdf5"
            strokeOpacity="0.86"
            strokeWidth="1.4"
          />
          {/* Crossed top ribbons */}
          <polygon points="39,37 89,53 79,57.8 29,41.8" fill="#ecfdf5" opacity="0.85" />
          <polygon points="89,37 39,53 49,57.8 99,41.8" fill="#d1fae5" opacity="0.85" />

          {/* Back tucked bow loops */}
          <path
            d="M64 36 C56 20, 36 16, 38 28 C40 36, 56 38, 64 36 Z"
            fill="url(#pe-v2-gf-bow-dark)"
            stroke="#a7f3d0"
            strokeOpacity="0.55"
            strokeWidth="0.9"
          />
          <path
            d="M64 36 C72 20, 92 16, 90 28 C88 36, 72 38, 64 36 Z"
            fill="url(#pe-v2-gf-bow-dark)"
            stroke="#a7f3d0"
            strokeOpacity="0.55"
            strokeWidth="0.9"
          />

          {/* Volumetric bright front bow loops */}
          <path
            d="M64 37 C54 19, 32 21, 35 32 C37 40, 56 41, 64 37 Z"
            fill="url(#pe-v2-gf-bow-bright)"
            stroke="#ffffff"
            strokeOpacity="0.85"
            strokeWidth="1.1"
          />
          <path
            d="M64 37 C74 19, 96 21, 93 32 C91 40, 72 41, 64 37 Z"
            fill="url(#pe-v2-gf-bow-bright)"
            stroke="#ffffff"
            strokeOpacity="0.85"
            strokeWidth="1.1"
          />
          {/* Inner crease depth curves */}
          <path d="M40 31 C45 34, 54 35, 60 35" fill="none" stroke="#059669" strokeOpacity="0.45" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M88 31 C83 34, 74 35, 68 35" fill="none" stroke="#059669" strokeOpacity="0.45" strokeWidth="1.8" strokeLinecap="round" />

          {/* Satin center knot */}
          <ellipse cx="64" cy="37" rx="7" ry="6" fill="url(#pe-v2-gf-bow-bright)" stroke="#ffffff" strokeWidth="1.1" filter="url(#pe-v2-gf-glow)" />
        </motion.g>

        {/* Rising twinkling sparkles bursting from gift */}
        <motion.g
          transform="translate(96 26) scale(0.88)"
          animate={reducedMotion ? undefined : { y: [0, -6, 0], opacity: [0.65, 1, 0.65], scale: [0.7, 1.1, 0.7] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <path d={starPath} fill="#ecfdf5" filter="url(#pe-v2-gf-glow)" />
        </motion.g>
        <motion.g
          transform="translate(30 28) scale(0.62)"
          animate={reducedMotion ? undefined : { y: [0, -5, 0], opacity: [0.55, 1, 0.55], scale: [0.46, 0.72, 0.46] }}
          transition={{ duration: 2.9, delay: 0.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <path d={starPath} fill="#a7f3d0" />
        </motion.g>
        <circle cx="64" cy="14" r="2.2" fill="#ecfdf5" opacity="0.88" />
        <circle cx="104" cy="64" r="1.8" fill="#6ee7b7" opacity="0.78" />
        <circle cx="22" cy="72" r="1.7" fill="#a7f3d0" opacity="0.76" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 128 128" width="108" height="108" aria-hidden className="overflow-visible">
      <defs>
        <filter id="pe-v2-sy-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4.5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="pe-v2-sy-soft" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="2.5" />
        </filter>
        <radialGradient id="pe-v2-sy-aura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#5eead4" stopOpacity="0.54" />
          <stop offset="56%" stopColor="#0ea5e9" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="pe-v2-sy-ring-a" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ecfdf5" />
          <stop offset="32%" stopColor="#6ee7b7" />
          <stop offset="68%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#065f46" />
        </linearGradient>
        <linearGradient id="pe-v2-sy-ring-b" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0284c7" />
          <stop offset="42%" stopColor="#38bdf8" />
          <stop offset="76%" stopColor="#5eead4" />
          <stop offset="100%" stopColor="#ecfdf5" />
        </linearGradient>
        <radialGradient id="pe-v2-sy-sphere" cx="38%" cy="32%" r="65%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="28%" stopColor="#a7f3d0" />
          <stop offset="64%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#064e3b" />
        </radialGradient>
      </defs>

      {/* Dual-tone emerald-cyan aura */}
      <motion.circle
        cx="64"
        cy="64"
        r="52"
        fill="url(#pe-v2-sy-aura)"
        animate={reducedMotion ? undefined : { opacity: [0.65, 1, 0.65], scale: [0.94, 1.07, 0.94] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "64px 64px" }}
      />

      {/* Soft contact shadow */}
      <ellipse cx="64" cy="108" rx="28" ry="5.5" fill="#022c22" opacity="0.48" filter="url(#pe-v2-sy-soft)" />

      {/* Back half of Ring A (behind glowing core sphere) */}
      <g transform="rotate(-30 64 64)">
        <path
          d="M 20 64 A 44 19 0 0 1 108 64"
          fill="none"
          stroke="url(#pe-v2-sy-ring-a)"
          strokeWidth="9.5"
          strokeLinecap="round"
          opacity="0.72"
        />
        <path
          d="M 20 64 A 44 19 0 0 1 108 64"
          fill="none"
          stroke="#ecfdf5"
          strokeOpacity="0.42"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>

      {/* Back half of Ring B (behind glowing core sphere) */}
      <g transform="rotate(30 64 64)">
        <path
          d="M 20 64 A 44 19 0 0 1 108 64"
          fill="none"
          stroke="url(#pe-v2-sy-ring-b)"
          strokeWidth="9.5"
          strokeLinecap="round"
          opacity="0.72"
        />
      </g>

      {/* Luminous 3D Crystalline Core Sphere */}
      <motion.g
        animate={reducedMotion ? undefined : { scale: [0.95, 1.05, 0.95] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "64px 64px" }}
      >
        <circle cx="64" cy="64" r="18" fill="#34d399" opacity="0.28" filter="url(#pe-v2-sy-glow)" />
        <circle cx="64" cy="64" r="15.5" fill="url(#pe-v2-sy-sphere)" stroke="#d1fae5" strokeOpacity="0.88" strokeWidth="1.2" />
        <ellipse cx="58.5" cy="58" rx="4.8" ry="2.8" transform="rotate(-34 58.5 58)" fill="#ffffff" opacity="0.9" />
      </motion.g>

      {/* Front half of Ring A (in front of sphere for real 3D gyroscopic depth) */}
      <g transform="rotate(-30 64 64)">
        <path
          d="M 20 64 A 44 19 0 0 0 108 64"
          fill="none"
          stroke="url(#pe-v2-sy-ring-a)"
          strokeWidth="10.2"
          strokeLinecap="round"
          filter="url(#pe-v2-sy-glow)"
        />
        <path
          d="M 28 70 A 41 16 0 0 0 100 70"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.8"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </g>

      {/* Front half of Ring B (in front of sphere) */}
      <g transform="rotate(30 64 64)">
        <path
          d="M 20 64 A 44 19 0 0 0 108 64"
          fill="none"
          stroke="url(#pe-v2-sy-ring-b)"
          strokeWidth="10.2"
          strokeLinecap="round"
        />
        <path
          d="M 28 70 A 41 16 0 0 0 100 70"
          fill="none"
          stroke="#e0f2fe"
          strokeOpacity="0.85"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </g>

      {/* Animated orbiting glowing satellite pearls */}
      <motion.g
        animate={reducedMotion ? undefined : { opacity: [0.75, 1, 0.75], scale: [0.92, 1.12, 0.92] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "64px 64px" }}
      >
        <circle cx="96" cy="40" r="4.8" fill="#ecfdf5" filter="url(#pe-v2-sy-glow)" />
        <circle cx="96" cy="40" r="2.6" fill="#ffffff" />
        <circle cx="32" cy="88" r="4.4" fill="#5eead4" filter="url(#pe-v2-sy-glow)" />
        <circle cx="32" cy="88" r="2.2" fill="#e0f2fe" />
      </motion.g>

      {/* Crisp 4-point star sparkles */}
      <motion.g
        transform="translate(98 22) scale(0.75)"
        animate={reducedMotion ? undefined : { scale: [0.55, 0.92, 0.55], opacity: [0.65, 1, 0.65] }}
        transition={{ duration: 2.7, repeat: Infinity, ease: "easeInOut" }}
      >
        <path d={starPath} fill="#ecfdf5" filter="url(#pe-v2-sy-glow)" />
      </motion.g>
      <circle cx="28" cy="36" r="2" fill="#a7f3d0" opacity="0.82" />
      <circle cx="102" cy="84" r="1.8" fill="#5eead4" opacity="0.78" />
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
        <section className="grid grid-cols-1 gap-x-4 gap-y-16 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              {...fadeUp(idx * 0.08)}
              whileHover={prefersReducedMotion ? undefined : { y: -6 }}
              className="group relative flex flex-col items-center rounded-2xl border border-slate-200/90 bg-white px-5 pb-6 pt-16 text-center shadow-sm transition-colors hover:border-emerald-400/55 dark:border-white/[0.08] dark:bg-[#0a1616] dark:shadow-[0_14px_34px_-16px_rgba(0,0,0,0.75)] dark:hover:border-emerald-500/45"
            >
              {/* Subtle top emerald specular line & ambient lit glow pool */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/65 to-transparent opacity-50 transition-opacity duration-300 group-hover:opacity-100"
              />
              <span
                aria-hidden
                style={{
                  background:
                    "radial-gradient(ellipse at 50% 0%, rgba(52,211,153,0.18) 0%, rgba(16,185,129,0.06) 42%, transparent 74%)",
                }}
                className="pointer-events-none absolute inset-x-0 top-0 h-20 rounded-t-2xl opacity-65 transition-opacity duration-300 group-hover:opacity-100"
              />
              {/* Floating 3D Animated Emblem */}
              <motion.div
                animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
                transition={{
                  duration: 3.8 + idx * 0.35,
                  delay: idx * 0.3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute -top-14 left-1/2 -translate-x-1/2 transition-transform duration-300 group-hover:scale-105"
              >
                <PillarEmblem kind={pillar.kind} reducedMotion={Boolean(prefersReducedMotion)} />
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

        {/* Category Directory */}
        <motion.section {...fadeUp(0.1)} className="relative py-2">
          <div className="text-center">
            <h2 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl dark:text-white">
              Our Tool Catalog
            </h2>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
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

const PRIVACY_SECTIONS = [
  {
    title: "1. Client-Side Tool Processing",
    summary: "All inputs are processed locally inside your browser",
    body: [
      "ToolsGrove utilities run directly inside your web browser. Text, numbers, PDFs, images, code, and files entered into tools are processed locally and are not uploaded to our servers.",
    ],
  },
  {
    title: "2. Information You Voluntarily Submit",
    summary: "Optional account (PBKDF2-SHA512), reviews, contact",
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
    summary: "localStorage favorites, SameSite=Lax tg_session cookie",
    body: [
      "Favorites and recently used tools are stored locally in your browser's localStorage when signed out. A single HttpOnly, SameSite=Lax signed session cookie (tg_session) is set only when you sign in to an account.",
    ],
  },
  {
    title: "4. Security & Data Deletion",
    summary: "Hashed passwords, permanent account deletion anytime",
    body: [
      "Passwords are never stored in plain text. You may permanently delete your account and synced favorites at any time from your Account page.",
    ],
  },
  {
    title: "5. Third-Party Advertising & Analytics",
    summary: "No personal data sales, zero cross-site tracking",
    body: [
      "ToolsGrove does not sell your personal information and avoids invasive cross-site tracking. If you have privacy questions, please reach out through our Contact page.",
    ],
  },
];

interface LegalAccordionSection {
  title: string;
  summary: string;
  body: string[];
  bullets?: string[];
}

function LegalSplitAccordionView({
  title,
  subtitle,
  updated,
  imageSrc,
  imageAlt,
  contactPrompt,
  sections,
}: {
  title: string;
  subtitle: string;
  updated: string;
  imageSrc: string;
  imageAlt: string;
  contactPrompt: string;
  sections: LegalAccordionSection[];
}) {
  const prefersReducedMotion = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="tg-legal-page relative isolate -mt-[84px] min-h-[78vh] w-full overflow-x-clip pb-20 pt-[84px]">
      <style>{`
        .tg-legal-page {
          width: 100%;
          background:
            radial-gradient(ellipse 64% 52% at 24% 38%, rgba(16,185,129,0.12) 0%, transparent 72%),
            #f4faf7;
        }
        .dark .tg-legal-page {
          background:
            radial-gradient(ellipse 56% 56% at 25% 36%, rgba(16,185,129,0.16) 0%, rgba(12,23,19,0.92) 38%, #06100d 74%),
            #06100d;
        }
        .tg-legal-wrap {
          width: 100%;
          max-width: 1180px;
          margin: 0 auto;
          padding: 36px 16px 0;
        }
        @media (min-width: 640px) {
          .tg-legal-wrap { padding: 40px 24px 0; }
        }
        @media (min-width: 1024px) {
          .tg-legal-wrap { padding: 46px 32px 0; }
        }
        .tg-legal-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 36px;
          align-items: start;
          width: 100%;
        }
        @media (min-width: 860px) {
          .tg-legal-grid {
            grid-template-columns: minmax(0, 0.88fr) minmax(0, 1.12fr);
            gap: 52px;
            align-items: center;
          }
        }
        .tg-legal-emblem-frame {
          width: 100%;
          max-width: 260px;
          aspect-ratio: 1 / 1;
          border-radius: 30px;
          background: #0c1713;
          border: 1px solid rgba(16,185,129,0.3);
          box-shadow: 0 22px 48px -22px rgba(6,95,70,0.42);
          overflow: hidden;
        }
        .dark .tg-legal-emblem-frame {
          max-width: 290px;
          border-radius: 0;
          background: transparent;
          border: none;
          box-shadow: none;
          overflow: visible;
        }
        .dark .tg-legal-emblem-img {
          mask-image: radial-gradient(ellipse 48% 49% at 50% 50%, #000 66%, rgba(0,0,0,0.82) 80%, rgba(0,0,0,0.22) 93%, transparent 100%);
          -webkit-mask-image: radial-gradient(ellipse 48% 49% at 50% 50%, #000 66%, rgba(0,0,0,0.82) 80%, rgba(0,0,0,0.22) 93%, transparent 100%);
        }
        .tg-legal-acc-item {
          border-radius: 16px;
          background: rgba(255,255,255,0.92);
          border: 1px solid rgba(203,213,225,0.88);
          transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
        }
        .tg-legal-acc-item-open {
          border-color: rgba(16,185,129,0.62);
          box-shadow: 0 12px 30px -18px rgba(16,185,129,0.34);
          background: linear-gradient(180deg, #ecfdf5 0%, #ffffff 100%);
        }
        .dark .tg-legal-acc-item {
          background: linear-gradient(180deg, rgba(13,26,23,0.86) 0%, rgba(8,18,16,0.92) 100%);
          border: 1px solid rgba(255,255,255,0.08);
        }
        .dark .tg-legal-acc-item:hover {
          border-color: rgba(110,231,183,0.3);
        }
        .dark .tg-legal-acc-item-open {
          background: linear-gradient(135deg, rgba(16,78,60,0.42) 0%, rgba(10,30,25,0.86) 65%, rgba(8,22,19,0.92) 100%);
          border: 1px solid rgba(52,211,153,0.58);
          box-shadow: 0 16px 36px -18px rgba(0,0,0,0.82), 0 0 26px -12px rgba(16,185,129,0.45), inset 0 1px 0 rgba(236,253,245,0.1);
        }
        .tg-legal-contact-strip {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-top: 24px;
          padding-top: 18px;
          border-top: 1px solid rgba(15,23,42,0.1);
        }
        .dark .tg-legal-contact-strip {
          border-top: 1px solid rgba(255,255,255,0.08);
        }
      `}</style>

      <div className="tg-legal-wrap relative z-10">
        <div className="tg-legal-grid">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="min-w-0 text-center md:text-left"
          >
            <div className="relative mx-auto flex justify-center md:mx-0 md:justify-start">
              <motion.div
                aria-hidden
                animate={prefersReducedMotion ? undefined : { opacity: [0.45, 0.85, 0.45], scale: [0.95, 1.05, 0.95] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
                style={{
                  background:
                    "radial-gradient(circle, rgba(52,211,153,0.34) 0%, rgba(16,185,129,0.12) 48%, transparent 74%)",
                }}
                className="pointer-events-none absolute left-1/2 top-1/2 h-60 w-60 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl md:left-32 md:translate-x-0"
              />
              <motion.div
                animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
                className="tg-legal-emblem-frame relative z-10 flex items-center justify-center"
              >
                <img
                  src={imageSrc}
                  alt={imageAlt}
                  loading="eager"
                  draggable={false}
                  className="tg-legal-emblem-img h-full w-full scale-[1.12] object-contain"
                />
              </motion.div>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              {title}
            </h1>

            <p className="mx-auto mt-2.5 max-w-sm text-sm leading-relaxed text-slate-600 md:mx-0 dark:text-slate-300/80">
              {subtitle}
            </p>

            <span className="mt-4 inline-flex items-center rounded-full border border-emerald-300/60 bg-emerald-50/80 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-700 dark:border-white/[0.12] dark:bg-white/[0.04] dark:text-slate-300">
              Last updated: {updated}
            </span>

            <div className="tg-legal-contact-strip mx-auto max-w-sm md:mx-0">
              <div className="text-left">
                <p className="text-xs text-slate-500 dark:text-slate-400">{contactPrompt}</p>
                <button
                  type="button"
                  onClick={() => navigate("/contact")}
                  className="mt-0.5 inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:underline dark:text-emerald-300"
                >
                  Contact us →
                </button>
              </div>
              <button
                type="button"
                onClick={() => navigate("/contact")}
                aria-label="Go to Contact page"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-emerald-300/60 bg-white text-emerald-700 transition-all hover:scale-105 hover:bg-emerald-50 dark:border-white/[0.14] dark:bg-white/[0.05] dark:text-emerald-300 dark:hover:border-emerald-400/50 dark:hover:bg-emerald-500/15"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="min-w-0 space-y-3"
          >
            {sections.map((sec, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={sec.title}
                  className={cn(
                    "tg-legal-acc-item overflow-hidden",
                    isOpen && "tg-legal-acc-item-open"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <div className="min-w-0">
                      <h2
                        className={cn(
                          "text-sm font-bold tracking-tight sm:text-[15px]",
                          isOpen
                            ? "text-emerald-900 dark:text-white"
                            : "text-slate-900 dark:text-slate-100"
                        )}
                      >
                        {sec.title}
                      </h2>
                      {!isOpen && (
                        <p className="mt-1 truncate text-xs text-slate-500 dark:text-slate-400">
                          {sec.summary}
                        </p>
                      )}
                    </div>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 shrink-0 text-emerald-600 transition-transform duration-200 dark:text-emerald-300",
                        isOpen && "rotate-180"
                      )}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.24 }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-3 border-t border-emerald-200/60 px-5 pb-5 pt-3 text-xs leading-relaxed text-slate-700 sm:text-[13.5px] dark:border-emerald-400/20 dark:text-slate-200/90">
                          {sec.body.map((p, i) => (
                            <p key={i}>{p}</p>
                          ))}
                          {sec.bullets && (
                            <ul className="ml-4 list-disc space-y-1.5 text-slate-600 dark:text-slate-300/85">
                              {sec.bullets.map((b, i) => (
                                <li key={i}>{b}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export function PrivacyView() {
  return (
    <LegalSplitAccordionView
      title="Privacy Policy"
      subtitle="Clear, plain-English details about what stays on your device and what is stored when you interact with optional server features."
      updated="December 2026"
      imageSrc="/images/privacy-shield-3d.jpg"
      imageAlt="3D translucent emerald glass shield on glowing pedestal"
      contactPrompt="Questions about your data?"
      sections={PRIVACY_SECTIONS}
    />
  );
}

const TERMS_SECTIONS: LegalAccordionSection[] = [
  {
    title: "1. Free Use License",
    summary: "Free for personal, educational, and commercial use",
    body: [
      "ToolsGrove tools are free for personal, educational, and commercial use. You may use outputs generated by our calculators, converters, generators, and utilities without attribution.",
    ],
  },
  {
    title: "2. Acceptable Use",
    summary: "No spam, malicious payloads, scraping, or impersonation",
    body: ["When using optional community features (accounts, reviews, contact forms, or APIs), you agree not to:"],
    bullets: [
      "Submit spam, malicious payloads, or unlawful content.",
      "Attempt to disrupt, scrape aggressively, or bypass rate limits and authentication controls.",
      "Impersonate another person or submit deceptive reviews.",
    ],
  },
  {
    title: "3. Accuracy & Disclaimer",
    summary: "Tools provided 'as is' — verify critical outputs",
    body: [
      "Tools are provided 'as is' without warranties of any kind. Always independently verify critical financial, medical, legal, cryptographic, or production outputs before relying on them.",
    ],
  },
  {
    title: "4. Account Responsibility",
    summary: "Keep passwords confidential; violating accounts may be removed",
    body: [
      "If you create an account, you are responsible for keeping your password confidential. We reserve the right to remove accounts or reviews that violate these terms.",
    ],
  },
  {
    title: "5. Updates to These Terms",
    summary: "Terms may update periodically; continued use accepts them",
    body: [
      "We may update these terms periodically as ToolsGrove grows. Continued use of the site after updates constitutes acceptance of the revised terms.",
    ],
  },
];

export function TermsView() {
  return (
    <LegalSplitAccordionView
      title="Terms of Service"
      subtitle="Simple ground rules for using ToolsGrove and our free online utilities."
      updated="December 2026"
      imageSrc="/images/terms-document-3d.jpg"
      imageAlt="3D translucent emerald glass document emblem on glowing pedestal"
      contactPrompt="Questions about these terms?"
      sections={TERMS_SECTIONS}
    />
  );
}

export function CookiesView() {
  const prefersReducedMotion = useReducedMotion();

  const cookieCards: Array<{
    num: number;
    title: string;
    content: React.ReactNode;
  }> = [
    {
      num: 1,
      title: "Strictly Necessary Session Cookie",
      content: (
        <p>
          When you sign in to an optional ToolsGrove account, we set a single signed HttpOnly cookie
          named{" "}
          <code className="tg-ck-code">tg_session</code>. It keeps you authenticated for up to 7
          days and is deleted when you sign out.
        </p>
      ),
    },
    {
      num: 2,
      title: "Local Browser Storage",
      content: (
        <>
          <p>
            To improve usability without requiring an account, your browser stores{" "}
            <code className="tg-ck-code">toolsgrove-state</code> (favorites &amp; recent tools),{" "}
            <code className="tg-ck-code">toolsgrove-cookie-consent</code> (privacy notice state),
            and <code className="tg-ck-code">theme</code> (light or dark preference).
          </p>
        </>
      ),
    },
    {
      num: 3,
      title: "Managing or Clearing Storage",
      content: (
        <p>
          You can clear cookies and local storage at any time via your browser settings. Clearing
          them will sign you out and reset locally saved preferences without affecting the tools
          themselves.
        </p>
      ),
    },
  ];

  return (
    <div className="tg-ck-page relative isolate -mt-[84px] min-h-[78vh] w-full overflow-x-clip pb-20 pt-[84px]">
      <style>{`
        .tg-ck-page {
          width: 100%;
          background:
            radial-gradient(ellipse 64% 52% at 24% 38%, rgba(16,185,129,0.12) 0%, transparent 72%),
            #f4faf7;
        }
        .dark .tg-ck-page {
          background:
            radial-gradient(ellipse 56% 56% at 25% 36%, rgba(16,185,129,0.16) 0%, rgba(12,23,19,0.92) 38%, #06100d 74%),
            #06100d;
        }
        .tg-ck-wrap {
          width: 100%;
          max-width: 1180px;
          margin: 0 auto;
          padding: 36px 16px 0;
        }
        @media (min-width: 640px) {
          .tg-ck-wrap { padding: 40px 24px 0; }
        }
        @media (min-width: 1024px) {
          .tg-ck-wrap { padding: 46px 32px 0; }
        }
        .tg-ck-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 36px;
          align-items: start;
          width: 100%;
        }
        @media (min-width: 860px) {
          .tg-ck-grid {
            grid-template-columns: minmax(0, 0.88fr) minmax(0, 1.12fr);
            gap: 52px;
            align-items: center;
          }
        }
        .tg-ck-vault-frame {
          width: 100%;
          max-width: 270px;
          aspect-ratio: 1 / 1;
          border-radius: 30px;
          background: #0c1713;
          border: 1px solid rgba(16,185,129,0.3);
          box-shadow: 0 22px 48px -22px rgba(6,95,70,0.42);
          overflow: hidden;
        }
        .dark .tg-ck-vault-frame {
          max-width: 310px;
          border-radius: 0;
          background: transparent;
          border: none;
          box-shadow: none;
          overflow: visible;
        }
        .dark .tg-ck-vault-img {
          mask-image: radial-gradient(ellipse 48% 49% at 50% 50%, #000 66%, rgba(0,0,0,0.82) 80%, rgba(0,0,0,0.22) 93%, transparent 100%);
          -webkit-mask-image: radial-gradient(ellipse 48% 49% at 50% 50%, #000 66%, rgba(0,0,0,0.82) 80%, rgba(0,0,0,0.22) 93%, transparent 100%);
        }
        .tg-ck-card {
          display: flex;
          align-items: flex-start;
          gap: 18px;
          padding: 20px 22px;
          border-radius: 18px;
          background: rgba(255,255,255,0.92);
          border: 1px solid rgba(203,213,225,0.88);
          box-shadow: 0 10px 26px -18px rgba(15,23,42,0.16);
          transition: border-color 0.22s, box-shadow 0.22s, transform 0.22s;
        }
        .tg-ck-card:hover {
          border-color: rgba(16,185,129,0.52);
          transform: translateY(-2px);
        }
        .dark .tg-ck-card {
          background: linear-gradient(135deg, rgba(16,44,38,0.56) 0%, rgba(10,22,20,0.88) 58%, rgba(8,18,16,0.94) 100%);
          border: 1px solid rgba(110,231,183,0.16);
          box-shadow: 0 18px 40px -22px rgba(0,0,0,0.86), inset 0 1px 0 rgba(236,253,245,0.07);
        }
        .dark .tg-ck-card:hover {
          border-color: rgba(52,211,153,0.48);
          box-shadow: 0 20px 44px -20px rgba(0,0,0,0.88), 0 0 24px -12px rgba(16,185,129,0.4);
        }
        .tg-ck-num {
          display: flex;
          height: 44px;
          width: 44px;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          border-radius: 13px;
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          font-size: 18px;
          font-weight: 800;
          color: #047857;
          background: linear-gradient(145deg, #ecfdf5 0%, #a7f3d0 100%);
          border: 1px solid rgba(16,185,129,0.42);
        }
        .dark .tg-ck-num {
          color: #6ee7b7;
          background: linear-gradient(145deg, rgba(16,185,129,0.24) 0%, rgba(6,78,59,0.48) 100%);
          border: 1px solid rgba(110,231,183,0.34);
          box-shadow: 0 0 20px -6px rgba(52,211,153,0.55), inset 0 1px 0 rgba(236,253,245,0.18);
        }
        .tg-ck-code {
          display: inline;
          padding: 1px 6px;
          border-radius: 6px;
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          font-size: 11.5px;
          color: #065f46;
          background: rgba(16,185,129,0.12);
          border: 1px solid rgba(16,185,129,0.25);
        }
        .dark .tg-ck-code {
          color: #a7f3d0;
          background: rgba(16,185,129,0.14);
          border: 1px solid rgba(52,211,153,0.28);
        }
      `}</style>

      <div className="tg-ck-wrap relative z-10">
        {/* STYLE 02 · 3D Glass Cookie & Storage Vault Hero */}
        <div className="tg-ck-grid">
          {/* LEFT: 3D Glass Cookie & Vault + Heading + 2 Status Pills */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="min-w-0 text-center md:text-left"
          >
            <div className="relative mx-auto flex justify-center md:mx-0 md:justify-start">
              <motion.div
                aria-hidden
                animate={prefersReducedMotion ? undefined : { opacity: [0.45, 0.85, 0.45], scale: [0.95, 1.05, 0.95] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
                style={{
                  background:
                    "radial-gradient(circle, rgba(52,211,153,0.34) 0%, rgba(16,185,129,0.12) 48%, transparent 74%)",
                }}
                className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl md:left-36 md:translate-x-0"
              />
              <motion.div
                animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
                className="tg-ck-vault-frame relative z-10 flex items-center justify-center"
              >
                <img
                  src="/images/cookies-vault-3d.jpg"
                  alt="3D translucent emerald glass cookie and storage vault on glowing pedestal"
                  loading="eager"
                  draggable={false}
                  className="tg-ck-vault-img h-full w-full scale-[1.1] object-contain"
                />
              </motion.div>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Cookie Policy
            </h1>

            <p className="mx-auto mt-2.5 max-w-sm text-sm leading-relaxed text-slate-600 md:mx-0 dark:text-slate-300/80">
              ToolsGrove keeps cookies and browser storage strictly minimal and transparent.
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 md:justify-start">
              <span className="inline-flex items-center rounded-full border border-slate-200 bg-white/85 px-3 py-1 font-mono text-[11px] font-semibold text-slate-600 dark:border-white/[0.12] dark:bg-white/[0.04] dark:text-slate-300">
                Last updated: December 2026
              </span>
              <span className="inline-flex items-center rounded-full border border-emerald-300/70 bg-emerald-50 px-3 py-1 font-mono text-[11px] font-bold text-emerald-700 dark:border-emerald-400/35 dark:bg-emerald-500/15 dark:text-emerald-300">
                100% Client-Side
              </span>
            </div>
          </motion.div>

          {/* RIGHT: 3 Numbered Glass Cards */}
          <div className="min-w-0 space-y-4">
            {cookieCards.map((card, idx) => (
              <motion.section
                key={card.num}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, delay: idx * 0.08 }}
                className="tg-ck-card"
              >
                <span className="tg-ck-num">{card.num}</span>
                <div className="min-w-0 flex-1">
                  <h2 className="text-base font-bold tracking-tight text-slate-900 sm:text-[17px] dark:text-white">
                    {card.title}
                  </h2>
                  <div className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-[13.5px] dark:text-slate-300/82">
                    {card.content}
                  </div>
                </div>
              </motion.section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
