"use client";

import { motion } from "framer-motion";
import {
  Calculator,
  Code2,
  DollarSign,
  FileText,
  Globe,
  Type,
  Zap,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { totalToolCount } from "@/lib/tools-data";

const GRAPH_W = 780;
const GRAPH_H = 180;

// Exact pixel-matched coordinates around the center hub (cx=390, cy=90, r=58).
const NODES = [
  // Left arc (top tucked in, middle pushed out, bottom tucked in)
  {
    id: "pdf-tools",
    label: "PDF Conversion",
    icon: FileText,
    side: "left" as const,
    pillStyle: { right: 538, top: 10 }, // right edge x=242, center y=28
    path: "M242 28 C292 28, 294 64, 338 64",
    dot: { cx: 242, cy: 28 },
    delay: 0,
  },
  {
    id: "calculators",
    label: "Calculators",
    icon: Calculator,
    side: "left" as const,
    pillStyle: { right: 596, top: 72 }, // right edge x=184, center y=90
    path: "M184 90 L332 90",
    dot: { cx: 184, cy: 90 },
    delay: 0.65,
  },
  {
    id: "finance-tools",
    label: "Finance & Business",
    icon: DollarSign,
    side: "left" as const,
    pillStyle: { right: 538, top: 134 }, // right edge x=242, center y=152
    path: "M242 152 C292 152, 294 116, 338 116",
    dot: { cx: 242, cy: 152 },
    delay: 1.3,
  },
  // Right arc (mirror image)
  {
    id: "text-tools",
    label: "Text Processing",
    icon: Type,
    side: "right" as const,
    pillStyle: { left: 538, top: 10 }, // left edge x=538, center y=28
    path: "M538 28 C488 28, 486 64, 442 64",
    dot: { cx: 538, cy: 28 },
    delay: 0.32,
  },
  {
    id: "web-seo-tools",
    label: "SEO Utilities",
    icon: Globe,
    side: "right" as const,
    pillStyle: { left: 596, top: 72 }, // left edge x=596, center y=90
    path: "M596 90 L448 90",
    dot: { cx: 596, cy: 90 },
    delay: 0.97,
  },
  {
    id: "developer-tools",
    label: "Dev Utilities",
    icon: Code2,
    side: "right" as const,
    pillStyle: { left: 538, top: 134 }, // left edge x=538, center y=152
    path: "M538 152 C488 152, 486 116, 442 116",
    dot: { cx: 538, cy: 152 },
    delay: 1.62,
  },
];

export function HeroWorkflowGraph() {
  const { openCategory } = useStore();

  const pillCls =
    "group inline-flex h-9 items-center gap-2 whitespace-nowrap rounded-lg border border-emerald-200/90 bg-white/90 px-3.5 text-[12.5px] font-semibold text-slate-700 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.12)] backdrop-blur-md transition-all hover:scale-[1.03] hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-700 dark:border-emerald-400/20 dark:bg-[#0b1f1b]/95 dark:text-slate-200 dark:shadow-[0_6px_20px_-8px_rgba(0,0,0,0.7)] dark:hover:border-emerald-400/55 dark:hover:bg-[#0f2c25] dark:hover:text-emerald-100";

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto mt-5 flex flex-col items-center"
    >
      {/* Desktop exact-geometry radial node map */}
      <div className="relative hidden md:block" style={{ width: GRAPH_W, height: GRAPH_H }}>
        {/* Soft radial ambient glow behind center hub */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-400/25 blur-3xl dark:bg-emerald-400/30"
        />

        {/* Pixel-locked SVG curves & travelling pulses */}
        <svg
          aria-hidden
          width={GRAPH_W}
          height={GRAPH_H}
          viewBox={`0 0 ${GRAPH_W} ${GRAPH_H}`}
          fill="none"
          className="pointer-events-none absolute inset-0"
        >
          <defs>
            <linearGradient id="wf-grad-l" x1="184" y1="0" x2="340" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#34d399" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#6ee7b7" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="wf-grad-r" x1="596" y1="0" x2="440" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#34d399" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#6ee7b7" stopOpacity="0.95" />
            </linearGradient>
            <filter id="wf-dot-glow" x="-120%" y="-120%" width="340%" height="340%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {NODES.map((node, i) => (
            <g key={node.id}>
              {/* Outer soft trace */}
              <motion.path
                d={node.path}
                stroke="#10b981"
                strokeOpacity="0.2"
                strokeWidth="4.5"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.35 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              />
              {/* Crisp glowing connector */}
              <motion.path
                d={node.path}
                stroke={node.side === "left" ? "url(#wf-grad-l)" : "url(#wf-grad-r)"}
                strokeWidth="1.5"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.35 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              />
              {/* Anchor dot on pill edge */}
              <circle
                cx={node.dot.cx}
                cy={node.dot.cy}
                r="3.2"
                fill="#6ee7b7"
                filter="url(#wf-dot-glow)"
              />
              {/* Travelling energy pulse */}
              <circle r="2.8" fill="#a7f3d0" filter="url(#wf-dot-glow)">
                <animateMotion
                  dur="2.6s"
                  begin={`${node.delay}s`}
                  repeatCount="indefinite"
                  path={node.path}
                />
                <animate
                  attributeName="opacity"
                  values="0;1;1;0"
                  keyTimes="0;0.2;0.82;1"
                  dur="2.6s"
                  begin={`${node.delay}s`}
                  repeatCount="indefinite"
                />
              </circle>
            </g>
          ))}
        </svg>

        {/* Center double-ring glowing hub */}
        <motion.button
          type="button"
          onClick={() => openCategory("calculators")}
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="group absolute left-1/2 top-1/2 z-10 flex h-[116px] w-[116px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-2 border-emerald-400/90 bg-gradient-to-b from-emerald-50 to-white shadow-[0_0_32px_rgba(16,185,129,0.4),inset_0_0_18px_rgba(16,185,129,0.14)] transition-transform hover:scale-105 dark:border-emerald-300/90 dark:from-[#0f3d31] dark:via-[#08241e] dark:to-[#071c17] dark:shadow-[0_0_42px_rgba(16,185,129,0.55),inset_0_0_22px_rgba(52,211,153,0.22)]"
        >
          {/* Outer subtle halo ring */}
          <span
            aria-hidden
            className="pointer-events-none -inset-2 absolute rounded-full border border-emerald-400/35"
          />
          {/* Slow breathing wave ring */}
          <motion.span
            aria-hidden
            animate={{ scale: [1, 1.24], opacity: [0.55, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeOut" }}
            className="pointer-events-none absolute inset-0 rounded-full border border-emerald-300/70"
          />
          <span className="text-[24px] font-extrabold leading-none tracking-tight tabular-nums text-emerald-700 dark:text-emerald-200 dark:drop-shadow-[0_0_12px_rgba(52,211,153,0.55)]">
            {totalToolCount}+
          </span>
          <span className="mt-1 text-center text-[9.5px] font-bold uppercase leading-[1.2] tracking-[0.08em] text-slate-600 dark:text-emerald-100/90">
            Free Online
            <br />
            Tools
          </span>
        </motion.button>

        {/* Staggered arc pills */}
        {NODES.map((node, i) => {
          const Icon = node.icon;
          return (
            <motion.button
              key={node.id}
              type="button"
              onClick={() => openCategory(node.id)}
              initial={{ opacity: 0, x: node.side === "left" ? -14 : 14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.3 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              style={node.pillStyle}
              className={`${pillCls} absolute z-10`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0 text-emerald-600 transition-transform group-hover:scale-110 dark:text-emerald-400" />
              <span>{node.label}</span>
            </motion.button>
          );
        })}
      </div>

      {/* Mobile compact layout */}
      <div className="flex w-full flex-col items-center gap-3 md:hidden">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/60 bg-emerald-50 px-4 py-1.5 text-xs font-bold text-emerald-800 shadow-[0_0_24px_rgba(16,185,129,0.22)] dark:bg-emerald-950/75 dark:text-emerald-200">
          {totalToolCount}+ Free Online Tools
        </div>
        <div className="grid w-full max-w-sm grid-cols-2 gap-2">
          {NODES.map(({ id, label, icon: Icon }) => (
            <button key={id} type="button" onClick={() => openCategory(id)} className={`${pillCls} justify-center px-2.5 text-xs`}>
              <Icon className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span className="truncate">{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Bottom trust pill */}
      <p className="mt-4 inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-full border border-slate-200/80 bg-white/75 px-4 py-1.5 text-[11px] font-medium text-slate-600 backdrop-blur-sm sm:text-xs dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-300">
        <Zap className="h-3 w-3 shrink-0 fill-amber-400 text-amber-400" aria-hidden />
        <span>No Signup Required</span>
        <span aria-hidden className="opacity-40">•</span>
        <span>Instant Local Access</span>
        <span aria-hidden className="opacity-40">•</span>
        <span>Zero Data Storage</span>
      </p>
    </motion.div>
  );
}
