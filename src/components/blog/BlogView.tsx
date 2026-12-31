"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type MouseEvent,
  type ReactNode,
} from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { toast } from "sonner";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  ChevronRight,
  Clock,
  Search,
  Sparkles,
  Tag,
  X,
  Zap,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { blogArticles, type BlogArticle } from "@/lib/blog-data";
import { allTools } from "@/lib/tools-data";
import { cn } from "@/lib/utils";

interface ToolCtaSpec {
  label: string;
  toolId: string | null;
}

const CATEGORY_TOOL_MATCH: Record<string, { label: string; toolType: string; categoryId?: string }> = {
  "PDF Tools": { label: "Try PDF Merger", toolType: "pdf-merger", categoryId: "pdf-tools" },
  Security: { label: "Try Password Generator", toolType: "password-generator", categoryId: "security-tools" },
  "Web & SEO": { label: "Try Meta Tag Generator", toolType: "meta-tag-generator", categoryId: "web-seo-tools" },
  Developer: { label: "Try JSON Formatter", toolType: "json-formatter", categoryId: "developer-tools" },
  "Image Tools": { label: "Try Image Compressor", toolType: "image-compressor", categoryId: "image-tools" },
  Finance: { label: "Try Interest Calc", toolType: "compound-interest", categoryId: "calculators" },
};

function getRelatedTool(category: string): ToolCtaSpec {
  const spec = CATEGORY_TOOL_MATCH[category];
  if (!spec) return { label: "Explore Tools", toolId: null };
  const found =
    (spec.categoryId
      ? allTools.find((t) => t.toolType === spec.toolType && t.categoryId === spec.categoryId)
      : undefined) ?? allTools.find((t) => t.toolType === spec.toolType);
  return { label: spec.label, toolId: found?.id ?? null };
}

/* =========================================================
   HERO RIGHT-SIDE 3D ISOMETRIC GLASS CUBE MOSAIC
========================================================= */
function HeroCubeMosaic({ reducedMotion }: { reducedMotion: boolean }) {
  const cubes = [
    { cx: 120, cy: 130, h: 16, delay: 0.4, bright: false },
    { cx: 205, cy: 88, h: 20, delay: 0.9, bright: false },
    { cx: 292, cy: 52, h: 18, delay: 0.2, bright: false },
    { cx: 215, cy: 168, h: 16, delay: 1.1, bright: false },
    { cx: 300, cy: 130, h: 22, delay: 0.6, bright: false },
    { cx: 378, cy: 96, h: 16, delay: 1.4, bright: false },
    { cx: 210, cy: 118, h: 42, delay: 0, bright: true },
  ];

  return (
    <svg
      viewBox="0 0 440 210"
      className="h-full w-full overflow-visible select-none"
      aria-hidden
    >
      <defs>
        <filter id="bg-hero-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="10" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient id="bg-hero-aura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#34d399" stopOpacity="0.48" />
          <stop offset="55%" stopColor="#10b981" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="bg-cube-top-dark" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1e423d" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#0a1f1c" stopOpacity="0.92" />
        </linearGradient>
        <linearGradient id="bg-cube-left-dark" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#143530" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#071614" stopOpacity="0.96" />
        </linearGradient>
        <linearGradient id="bg-cube-right-dark" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#26544d" stopOpacity="0.86" />
          <stop offset="100%" stopColor="#0b221e" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id="bg-cube-top-hero" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ecfdf5" stopOpacity="0.92" />
          <stop offset="48%" stopColor="#6ee7b7" stopOpacity="0.58" />
          <stop offset="100%" stopColor="#10b981" stopOpacity="0.42" />
        </linearGradient>
        <linearGradient id="bg-cube-left-hero" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#34d399" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#064e3b" stopOpacity="0.88" />
        </linearGradient>
        <linearGradient id="bg-cube-right-hero" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#a7f3d0" stopOpacity="0.58" />
          <stop offset="100%" stopColor="#065f46" stopOpacity="0.85" />
        </linearGradient>
      </defs>

      <ellipse cx="215" cy="112" rx="140" ry="72" fill="url(#bg-hero-aura)" />

      {cubes.map((c, idx) => {
        const rx = 50;
        const ry = 25;
        return (
          <g key={idx} transform={`translate(${c.cx} ${c.cy})`}>
            <motion.g
              animate={
                reducedMotion
                  ? undefined
                  : { y: c.bright ? [0, -7, 0] : [0, -3.5, 0] }
              }
              transition={{
                duration: c.bright ? 4.4 : 5.2 + idx * 0.35,
                delay: c.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              {/* Left extruded face */}
              <polygon
                points={`${-rx},0 0,${ry} 0,${ry + c.h} ${-rx},${c.h}`}
                fill={c.bright ? "url(#bg-cube-left-hero)" : "url(#bg-cube-left-dark)"}
                stroke={c.bright ? "#a7f3d0" : "#34d399"}
                strokeOpacity={c.bright ? "0.7" : "0.24"}
                strokeWidth={c.bright ? "1.3" : "0.9"}
              />
              {/* Right extruded face */}
              <polygon
                points={`${rx},0 0,${ry} 0,${ry + c.h} ${rx},${c.h}`}
                fill={c.bright ? "url(#bg-cube-right-hero)" : "url(#bg-cube-right-dark)"}
                stroke={c.bright ? "#ecfdf5" : "#6ee7b7"}
                strokeOpacity={c.bright ? "0.72" : "0.26"}
                strokeWidth={c.bright ? "1.3" : "0.9"}
              />
              {/* Top diamond face */}
              <polygon
                points={`0,${-ry} ${rx},0 0,${ry} ${-rx},0`}
                fill={c.bright ? "url(#bg-cube-top-hero)" : "url(#bg-cube-top-dark)"}
                stroke={c.bright ? "#ecfdf5" : "#6ee7b7"}
                strokeOpacity={c.bright ? "0.92" : "0.35"}
                strokeWidth={c.bright ? "1.6" : "1"}
                filter={c.bright ? "url(#bg-hero-glow)" : undefined}
              />
              {c.bright && (
                <>
                  {/* Inner glowing glass recess */}
                  <polygon
                    points={`0,${-ry + 9} ${rx - 18},0 0,${ry - 9} ${-rx + 18},0`}
                    fill="#ecfdf5"
                    fillOpacity="0.24"
                    stroke="#ffffff"
                    strokeOpacity="0.72"
                    strokeWidth="1"
                  />
                  {/* Center vertical inner beam */}
                  <line
                    x1="0"
                    y1={-ry + 9}
                    x2="0"
                    y2={ry + c.h - 4}
                    stroke="#ecfdf5"
                    strokeOpacity="0.45"
                    strokeWidth="1"
                  />
                </>
              )}
            </motion.g>
          </g>
        );
      })}

      {/* Floating mint micro sparkles */}
      <motion.circle
        cx="154"
        cy="66"
        r="2.4"
        fill="#a7f3d0"
        filter="url(#bg-hero-glow)"
        animate={reducedMotion ? undefined : { opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.circle
        cx="278"
        cy="108"
        r="2"
        fill="#ecfdf5"
        animate={reducedMotion ? undefined : { opacity: [0.3, 0.95, 0.3] }}
        transition={{ duration: 3.2, delay: 0.7, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.circle
        cx="336"
        cy="72"
        r="1.8"
        fill="#6ee7b7"
        animate={reducedMotion ? undefined : { opacity: [0.35, 0.9, 0.35] }}
        transition={{ duration: 2.6, delay: 1.2, repeat: Infinity, ease: "easeInOut" }}
      />
    </svg>
  );
}

/* =========================================================
   STYLE 04 · UNIFIED 3D EMERALD GLASS CARD ARTWORK
========================================================= */
function BlogArtwork({
  category,
  reducedMotion,
  compact = false,
}: {
  category: string;
  reducedMotion: boolean;
  compact?: boolean;
}) {
  const starPath = "M0 -6 C0.9 -1.8 1.8 -0.9 6 0 C1.8 0.9 0.9 1.8 0 6 C-0.9 1.8 -1.8 0.9 -6 0 C-1.8 -0.9 -0.9 -1.8 0 -6 Z";

  return (
    <div
      className={cn(
        "tg-blog-art relative flex items-center justify-center overflow-hidden rounded-xl",
        compact ? "h-full min-h-[122px] w-full" : "h-48 w-full sm:h-52"
      )}
    >
      {/* Subtle architectural dark-emerald grid + ambient center glow */}
      <div
        aria-hidden
        className="bg-grid-pattern-sm pointer-events-none absolute inset-0 opacity-20"
      />
      <div
        aria-hidden
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(52,211,153,0.34) 0%, rgba(16,185,129,0.12) 42%, transparent 74%)",
        }}
        className="pointer-events-none absolute inset-0"
      />

      <svg
        viewBox="0 0 220 180"
        className="relative z-10 h-full w-full max-w-[230px] overflow-visible p-2 transition-transform duration-500 group-hover:scale-105"
        aria-hidden
      >
        <defs>
          <filter id={`ba-glow-${category.replace(/\W/g, "")}`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id={`ba-g1-${category.replace(/\W/g, "")}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ecfdf5" />
            <stop offset="42%" stopColor="#6ee7b7" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
          <linearGradient id={`ba-g2-${category.replace(/\W/g, "")}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#34d399" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#064e3b" stopOpacity="0.92" />
          </linearGradient>
          <radialGradient id={`ba-core-${category.replace(/\W/g, "")}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="42%" stopColor="#6ee7b7" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
          </radialGradient>
        </defs>

        {category === "PDF Tools" && (
          <g transform="translate(110 90)">
            <motion.g
              animate={reducedMotion ? undefined : { rotate: [0, 360] }}
              transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
            >
              {/* Outer wireframe icosahedron hexagon */}
              <polygon
                points="0,-60 52,-30 52,30 0,60 -52,30 -52,-30"
                fill="#10b981"
                fillOpacity="0.08"
                stroke={`url(#ba-g1-${category.replace(/\W/g, "")})`}
                strokeWidth="2.2"
                filter={`url(#ba-glow-${category.replace(/\W/g, "")})`}
              />
              {/* Inner triangles creating 3D geodesic crystal */}
              <polygon
                points="0,-60 36,-10 -36,-10"
                fill="#34d399"
                fillOpacity="0.14"
                stroke="#a7f3d0"
                strokeOpacity="0.72"
                strokeWidth="1.4"
              />
              <polygon
                points="0,60 36,12 -36,12"
                fill="#065f46"
                fillOpacity="0.22"
                stroke="#6ee7b7"
                strokeOpacity="0.65"
                strokeWidth="1.4"
              />
              <line x1="-52" y1="-30" x2="-36" y2="-10" stroke="#6ee7b7" strokeOpacity="0.7" strokeWidth="1.2" />
              <line x1="52" y1="-30" x2="36" y2="-10" stroke="#6ee7b7" strokeOpacity="0.7" strokeWidth="1.2" />
              <line x1="-52" y1="30" x2="-36" y2="12" stroke="#34d399" strokeOpacity="0.7" strokeWidth="1.2" />
              <line x1="52" y1="30" x2="36" y2="12" stroke="#34d399" strokeOpacity="0.7" strokeWidth="1.2" />
              <line x1="-36" y1="-10" x2="36" y2="12" stroke="#d1fae5" strokeOpacity="0.55" strokeWidth="1" />
              <line x1="36" y1="-10" x2="-36" y2="12" stroke="#d1fae5" strokeOpacity="0.55" strokeWidth="1" />
              <line x1="-36" y1="-10" x2="-36" y2="12" stroke="#a7f3d0" strokeOpacity="0.7" strokeWidth="1.2" />
              <line x1="36" y1="-10" x2="36" y2="12" stroke="#a7f3d0" strokeOpacity="0.7" strokeWidth="1.2" />
              {/* Glowing vertex nodes */}
              {[
                [0, -60],
                [52, -30],
                [52, 30],
                [0, 60],
                [-52, 30],
                [-52, -30],
                [36, -10],
                [-36, -10],
                [36, 12],
                [-36, 12],
              ].map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r="3" fill="#ecfdf5" />
              ))}
            </motion.g>
            {/* Pulsing inner core */}
            <motion.circle
              cx="0"
              cy="0"
              r="24"
              fill={`url(#ba-core-${category.replace(/\W/g, "")})`}
              animate={reducedMotion ? undefined : { opacity: [0.55, 1, 0.55], scale: [0.9, 1.15, 0.9] }}
              transition={{ duration: 3.1, repeat: Infinity, ease: "easeInOut" }}
            />
          </g>
        )}

        {category === "Security" && (
          <g transform="translate(110 92)">
            {/* Subtle circuit traces behind padlock */}
            <g stroke="#34d399" strokeOpacity="0.35" strokeWidth="1.5" strokeLinecap="round" fill="none">
              <path d="M-86 0 H-46 M46 0 H86" />
              <path d="M-76 -26 H-56 L-44 -14 M76 -26 H56 L44 -14" />
              <path d="M-72 28 H-50 L-40 16 M72 28 H50 L40 16" />
            </g>
            <circle cx="-86" cy="0" r="2.8" fill="#6ee7b7" />
            <circle cx="86" cy="0" r="2.8" fill="#6ee7b7" />
            <circle cx="-76" cy="-26" r="2.2" fill="#a7f3d0" />
            <circle cx="76" cy="-26" r="2.2" fill="#a7f3d0" />

            <motion.g
              animate={reducedMotion ? undefined : { y: [0, -4, 0] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
            >
              {/* 3D glossy padlock shackle */}
              <path
                d="M-24 -8 V-28 A24 24 0 0 1 24 -28 V-8"
                fill="none"
                stroke="#064e3b"
                strokeWidth="15"
                strokeLinecap="round"
              />
              <path
                d="M-24 -8 V-28 A24 24 0 0 1 24 -28 V-8"
                fill="none"
                stroke={`url(#ba-g1-${category.replace(/\W/g, "")})`}
                strokeWidth="10.5"
                strokeLinecap="round"
              />
              <path
                d="M-19 -28 A19 19 0 0 1 9 -45"
                fill="none"
                stroke="#ffffff"
                strokeOpacity="0.88"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              {/* 3D bevel body */}
              <rect
                x="-38"
                y="-12"
                width="76"
                height="62"
                rx="14"
                fill={`url(#ba-g2-${category.replace(/\W/g, "")})`}
                stroke="#a7f3d0"
                strokeOpacity="0.85"
                strokeWidth="2"
                filter={`url(#ba-glow-${category.replace(/\W/g, "")})`}
              />
              <rect x="-32" y="-7" width="64" height="50" rx="10" fill="none" stroke="#ecfdf5" strokeOpacity="0.32" strokeWidth="1.2" />
              {/* Keyhole */}
              <circle cx="0" cy="14" r="7.5" fill="#04241e" />
              <path d="M-4.5 18 H4.5 L6.5 34 H-6.5 Z" fill="#04241e" />
              <circle cx="0" cy="13" r="2.6" fill="#6ee7b7" opacity="0.65" />
            </motion.g>
          </g>
        )}

        {category === "Finance" && (
          <g transform="translate(110 96)">
            {/* Floor grid baseline */}
            <line x1="-68" y1="46" x2="68" y2="46" stroke="#6ee7b7" strokeOpacity="0.38" strokeWidth="1.6" strokeLinecap="round" />
            {/* 4 Ascending 3D Glowing Emerald Bars */}
            {[
              { x: -56, h: 28, d: 0 },
              { x: -26, h: 48, d: 0.15 },
              { x: 4, h: 68, d: 0.3 },
              { x: 34, h: 88, d: 0.45 },
            ].map((b, i) => (
              <motion.g
                key={i}
                animate={reducedMotion ? undefined : { opacity: [0.85, 1, 0.85] }}
                transition={{ duration: 2.8, delay: b.d, repeat: Infinity, ease: "easeInOut" }}
              >
                <rect
                  x={b.x}
                  y={44 - b.h}
                  width="20"
                  height={b.h}
                  rx="4"
                  fill={`url(#ba-g2-${category.replace(/\W/g, "")})`}
                  stroke="#a7f3d0"
                  strokeOpacity="0.72"
                  strokeWidth="1.2"
                />
                {/* Side 3D bevel */}
                <polygon
                  points={`${b.x + 20},${44 - b.h} ${b.x + 26},${38 - b.h} ${b.x + 26},38 ${b.x + 20},44`}
                  fill="#064e3b"
                  opacity="0.88"
                />
                {/* Glossy top cap */}
                <polygon
                  points={`${b.x},${44 - b.h} ${b.x + 6},${38 - b.h} ${b.x + 26},${38 - b.h} ${b.x + 20},${44 - b.h}`}
                  fill="#a7f3d0"
                  opacity="0.88"
                />
              </motion.g>
            ))}
            {/* Sweeping ascending glowing arrow */}
            <motion.g
              animate={reducedMotion ? undefined : { y: [0, -4, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            >
              <path
                d="M-56 12 C-24 4, 10 -22, 48 -54"
                fill="none"
                stroke="#ecfdf5"
                strokeWidth="4.5"
                strokeLinecap="round"
                filter={`url(#ba-glow-${category.replace(/\W/g, "")})`}
              />
              <polygon points="56,-60 36,-56 50,-40" fill="#a7f3d0" stroke="#ecfdf5" strokeWidth="1" />
            </motion.g>
          </g>
        )}

        {category === "Developer" && (
          <g transform="translate(110 92)">
            {/* Glowing { ... } code braces */}
            <motion.g
              animate={reducedMotion ? undefined : { y: [0, -4, 0] }}
              transition={{ duration: 4.1, repeat: Infinity, ease: "easeInOut" }}
            >
              <path
                d="M-38 -48 C-56 -48 -56 -14 -72 0 C-56 14 -56 48 -38 48"
                fill="none"
                stroke={`url(#ba-g1-${category.replace(/\W/g, "")})`}
                strokeWidth="12"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter={`url(#ba-glow-${category.replace(/\W/g, "")})`}
              />
              <path
                d="M38 -48 C56 -48 56 -14 72 0 C56 14 56 48 38 48"
                fill="none"
                stroke={`url(#ba-g1-${category.replace(/\W/g, "")})`}
                strokeWidth="12"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter={`url(#ba-glow-${category.replace(/\W/g, "")})`}
              />
            </motion.g>
            {/* Pulsing ellipsis code dots */}
            {[-20, 0, 20].map((dx, i) => (
              <motion.circle
                key={dx}
                cx={dx}
                cy="0"
                r="7.5"
                fill="#a7f3d0"
                filter={`url(#ba-glow-${category.replace(/\W/g, "")})`}
                animate={reducedMotion ? undefined : { opacity: [0.45, 1, 0.45], scale: [0.85, 1.15, 0.85] }}
                transition={{ duration: 1.8, delay: i * 0.25, repeat: Infinity, ease: "easeInOut" }}
              />
            ))}
          </g>
        )}

        {category === "Web & SEO" && (
          <g transform="translate(110 92)">
            {/* Concentric emerald radar globe */}
            <circle cx="-10" cy="-4" r="46" fill="#10b981" fillOpacity="0.1" stroke="#6ee7b7" strokeOpacity="0.62" strokeWidth="2" />
            <ellipse cx="-10" cy="-4" rx="22" ry="46" fill="none" stroke="#34d399" strokeOpacity="0.45" strokeWidth="1.4" />
            <line x1="-56" y1="-4" x2="36" y2="-4" stroke="#34d399" strokeOpacity="0.45" strokeWidth="1.4" />
            <path d="M-48 -24 H28 M-48 16 H28" stroke="#6ee7b7" strokeOpacity="0.3" strokeWidth="1.2" />
            {/* Floating glass search lens */}
            <motion.g
              animate={reducedMotion ? undefined : { x: [0, 4, 0], y: [0, -3, 0] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <circle
                cx="26"
                cy="14"
                r="26"
                fill="#064e3b"
                fillOpacity="0.58"
                stroke="#ecfdf5"
                strokeWidth="4.2"
                filter={`url(#ba-glow-${category.replace(/\W/g, "")})`}
              />
              <line x1="45" y1="33" x2="66" y2="54" stroke="#a7f3d0" strokeWidth="8" strokeLinecap="round" />
              <path d="M12 10 A16 16 0 0 1 28 2" fill="none" stroke="#ffffff" strokeOpacity="0.72" strokeWidth="2.2" strokeLinecap="round" />
            </motion.g>
          </g>
        )}

        {category === "Image Tools" && (
          <g transform="translate(110 92)">
            {/* Back offset glass layer */}
            <rect x="-46" y="-44" width="92" height="68" rx="12" fill="#064e3b" fillOpacity="0.55" stroke="#34d399" strokeOpacity="0.45" strokeWidth="1.5" />
            {/* Main glowing image prism frame */}
            <motion.g
              animate={reducedMotion ? undefined : { y: [0, -4, 0] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <rect
                x="-56"
                y="-30"
                width="102"
                height="72"
                rx="14"
                fill={`url(#ba-g2-${category.replace(/\W/g, "")})`}
                stroke="#ecfdf5"
                strokeOpacity="0.82"
                strokeWidth="2"
                filter={`url(#ba-glow-${category.replace(/\W/g, "")})`}
              />
              <circle cx="-26" cy="-6" r="9.5" fill="#ecfdf5" opacity="0.92" />
              <path d="M-46 32 L-16 -2 L8 20 L22 6 L36 32 Z" fill="#a7f3d0" fillOpacity="0.82" />
            </motion.g>
            {/* Compress side arrows */}
            <path d="M-84 6 H-64 M-72 -2 L-64 6 L-72 14" stroke="#6ee7b7" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M78 6 H58 M66 -2 L58 6 L66 14" stroke="#6ee7b7" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}

        {/* Twinkling corner star sparkle */}
        <g transform="translate(182 32)">
          <motion.path
            d={starPath}
            fill="#d1fae5"
            animate={reducedMotion ? undefined : { opacity: [0.45, 1, 0.45], scale: [0.7, 1.15, 0.7] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </g>
        <circle cx="38" cy="144" r="2" fill="#6ee7b7" opacity="0.7" />
      </svg>
    </div>
  );
}

function ToolTagButton({
  category,
  onLaunch,
  compact = false,
}: {
  category: string;
  onLaunch: (toolId: string) => void;
  compact?: boolean;
}) {
  const related = getRelatedTool(category);
  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (related.toolId) {
      onLaunch(related.toolId);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={!related.toolId}
      className={cn(
        "tg-blog-tool-tag inline-flex w-fit items-center gap-1.5 rounded-lg px-2.5 text-[11.5px] font-semibold transition-all active:scale-95 disabled:opacity-50",
        compact ? "h-8" : "h-9"
      )}
    >
      <Zap className="h-3 w-3 shrink-0 text-emerald-600 dark:text-emerald-300" />
      <span>{related.label}</span>
    </button>
  );
}

function renderInlineMarkdown(text: string): ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith("**") && token.endsWith("**") && token.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-slate-900 dark:text-white">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith("`") && token.endsWith("`") && token.length > 2) {
      return (
        <code
          key={idx}
          className="rounded bg-emerald-50 px-1.5 py-0.5 font-mono text-xs text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    return token;
  });
}

/* =========================================================
   MOSAIC CARDS (TALL PORTRAIT + HORIZONTAL COMPACT)
========================================================= */
function TallMosaicCard({
  article,
  index,
  reducedMotion,
  onOpenArticle,
  onLaunchTool,
}: {
  article: BlogArticle;
  index: number;
  reducedMotion: boolean;
  onOpenArticle: () => void;
  onLaunchTool: (toolId: string) => void;
}) {
  return (
    <motion.div
      role="article"
      tabIndex={0}
      onClick={onOpenArticle}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpenArticle();
        }
      }}
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.42, delay: index * 0.08 }}
      whileHover={reducedMotion ? undefined : { y: -5 }}
      className="tg-blog-card group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 sm:p-5"
    >
      <BlogArtwork category={article.category} reducedMotion={reducedMotion} />

      <div className="mt-4 flex flex-1 flex-col">
        <span className="inline-flex w-fit items-center rounded-full border border-emerald-200/80 bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:border-emerald-500/25 dark:bg-emerald-950/60 dark:text-emerald-300">
          {article.category}
        </span>

        <h3 className="mt-3 text-lg font-extrabold leading-snug tracking-tight text-slate-900 transition-colors group-hover:text-emerald-700 sm:text-[19px] dark:text-white dark:group-hover:text-emerald-300">
          {article.title}
        </h3>

        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          {article.excerpt}
        </p>

        <div className="mt-3 flex items-center gap-1.5 text-[11.5px] text-slate-500 dark:text-slate-400">
          <Clock className="h-3.5 w-3.5 text-emerald-600/80 dark:text-emerald-400/80" />
          <span>{article.readTime} min read</span>
        </div>

        <div className="mt-auto pt-4">
          <div className="mb-3.5 flex items-center gap-2.5 border-t border-slate-100 pt-3 dark:border-white/[0.07]">
            <div
              className={cn(
                "flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-[10px] font-bold text-white shadow-xs",
                article.authorColor
              )}
            >
              {article.authorAvatar}
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-slate-800 dark:text-slate-200">
                {article.author}
              </p>
              <p className="truncate font-mono text-[10.5px] text-slate-500 dark:text-slate-400">
                {article.date}
              </p>
            </div>
          </div>

          <ToolTagButton category={article.category} onLaunch={onLaunchTool} />
        </div>
      </div>
    </motion.div>
  );
}

function HorizontalMosaicCard({
  article,
  index,
  reducedMotion,
  onOpenArticle,
  onLaunchTool,
}: {
  article: BlogArticle;
  index: number;
  reducedMotion: boolean;
  onOpenArticle: () => void;
  onLaunchTool: (toolId: string) => void;
}) {
  return (
    <motion.div
      role="article"
      tabIndex={0}
      onClick={onOpenArticle}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpenArticle();
        }
      }}
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.42, delay: index * 0.08 }}
      whileHover={reducedMotion ? undefined : { y: -4 }}
      className="tg-blog-card group grid h-full cursor-pointer grid-cols-1 gap-4 overflow-hidden rounded-2xl p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 sm:grid-cols-[1fr_144px] sm:items-stretch sm:p-5"
    >
      <div className="flex min-w-0 flex-col">
        <span className="inline-flex w-fit items-center rounded-full border border-emerald-200/80 bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:border-emerald-500/25 dark:bg-emerald-950/60 dark:text-emerald-300">
          {article.category}
        </span>

        <h3 className="mt-2.5 text-[15.5px] font-extrabold leading-snug tracking-tight text-slate-900 transition-colors group-hover:text-emerald-700 sm:text-[17px] dark:text-white dark:group-hover:text-emerald-300">
          {article.title}
        </h3>

        <div className="mt-2 flex items-center gap-1.5 text-[11.5px] text-slate-500 dark:text-slate-400">
          <Clock className="h-3.5 w-3.5 text-emerald-600/80 dark:text-emerald-400/80" />
          <span>{article.readTime} min read</span>
        </div>

        <div className="mt-auto pt-4">
          <ToolTagButton category={article.category} onLaunch={onLaunchTool} compact />
        </div>
      </div>

      <div className="min-h-[124px]">
        <BlogArtwork category={article.category} reducedMotion={reducedMotion} compact />
      </div>
    </motion.div>
  );
}

/* =========================================================
   MAIN BLOG VIEW
========================================================= */
export function BlogView({ slug = null }: { slug?: string | null }) {
  const { openBlog, openTool } = useStore();
  const prefersReducedMotion = useReducedMotion();
  const [articles, setArticles] = useState<BlogArticle[]>(blogArticles);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All Articles");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribing, setSubscribing] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/blog", { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.success && Array.isArray(data.articles) && data.articles.length > 0) {
          setArticles(data.articles);
        }
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  const activeArticle = useMemo(
    () => (slug ? articles.find((a) => a.id === slug) ?? null : null),
    [slug, articles]
  );

  const categoryOptions = useMemo(() => {
    const unique = Array.from(new Set(articles.map((a) => a.category)));
    return ["All Articles", ...unique];
  }, [articles]);

  const filtered = useMemo(() => {
    return articles.filter((article) => {
      const matchesCategory =
        activeCategory === "All Articles" || article.category === activeCategory;
      if (!matchesCategory) return false;
      if (!search.trim()) return true;
      const q = search.toLowerCase();
      return (
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q) ||
        article.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [articles, search, activeCategory]);

  const handleSubscribe = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setSubscribing(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed, source: "blog" }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        toast.error(data.error || "Could not subscribe right now.");
        return;
      }
      setNewsletterEmail("");
      toast.success(data.message || "Subscribed! We'll notify you about new guides.");
    } catch {
      toast.error("Could not reach the server. Please try again later.");
    } finally {
      setSubscribing(false);
    }
  };

  if (slug && activeArticle) {
    return (
      <ArticleReader
        article={activeArticle}
        onBack={() => openBlog()}
        onLaunchTool={openTool}
      />
    );
  }

  // Asymmetric 3-column mosaic layout when showing unfiltered catalog with >= 4 posts
  const useMosaic =
    activeCategory === "All Articles" && !search.trim() && filtered.length >= 4;

  const findById = (id: string) => filtered.find((a) => a.id === id);
  const leftTall = useMosaic ? (findById("pdf-conversion-guide") ?? filtered[0]) : undefined;
  const centerTop = useMosaic
    ? (findById("password-security-guide") ?? filtered[1])
    : undefined;
  const centerBottom = useMosaic
    ? (findById("financial-calculators-guide") ?? filtered[2])
    : undefined;
  const rightTall = useMosaic
    ? (findById("json-formatting-guide") ?? filtered[3])
    : undefined;
  const mosaicIds = new Set(
    [leftTall?.id, centerTop?.id, centerBottom?.id, rightTall?.id].filter(Boolean)
  );
  const remaining = useMosaic ? filtered.filter((a) => !mosaicIds.has(a.id)) : [];

  return (
    <div className="tg-blog-page relative isolate min-h-[70vh] overflow-x-clip pb-16 pt-6 sm:pt-8">
      <style>{`
        .tg-blog-page {
          background: linear-gradient(180deg, #f2fbf7 0%, #f8fafc 42%, #f8fafc 100%);
        }
        .dark .tg-blog-page {
          background:
            radial-gradient(ellipse 80% 42% at 50% 0%, rgba(16,185,129,0.14) 0%, rgba(6,78,59,0.08) 40%, transparent 72%),
            #040d0f;
        }
        .tg-blog-hero {
          background: linear-gradient(135deg, #ecfdf5 0%, #f4fbf9 52%, #e6f9f1 100%);
          border: 1px solid rgba(16,185,129,0.25);
          box-shadow: 0 18px 42px -24px rgba(6,95,70,0.24);
        }
        .dark .tg-blog-hero {
          background: linear-gradient(125deg, #091d18 0%, #071314 55%, #050f10 100%);
          border: 1px solid rgba(110,231,183,0.14);
          box-shadow: 0 24px 60px -24px rgba(0,0,0,0.88), inset 0 1px 0 rgba(236,253,245,0.07);
        }
        .tg-blog-card {
          background: rgba(255,255,255,0.95);
          border: 1px solid rgba(203,213,225,0.85);
          box-shadow: 0 10px 28px -18px rgba(15,23,42,0.16);
        }
        .tg-blog-card:hover {
          border-color: rgba(16,185,129,0.48);
          box-shadow: 0 18px 36px -18px rgba(16,185,129,0.24);
        }
        .dark .tg-blog-card {
          background: linear-gradient(180deg, rgba(11,22,22,0.94) 0%, rgba(7,15,17,0.98) 100%);
          border: 1px solid rgba(255,255,255,0.08);
          box-shadow: 0 16px 40px -20px rgba(0,0,0,0.82), inset 0 1px 0 rgba(236,253,245,0.05);
        }
        .dark .tg-blog-card:hover {
          border-color: rgba(52,211,153,0.42);
          box-shadow: 0 22px 44px -18px rgba(0,0,0,0.86), 0 0 28px -12px rgba(16,185,129,0.38);
        }
        .tg-blog-art {
          background: radial-gradient(circle at 50% 45%, #0e332a 0%, #061815 62%, #030e0d 100%);
          border: 1px solid rgba(110,231,183,0.18);
        }
        .tg-blog-tool-tag {
          background: rgba(16,185,129,0.1);
          border: 1px solid rgba(16,185,129,0.3);
          color: #065f46;
        }
        .tg-blog-tool-tag:hover:not(:disabled) {
          background: rgba(16,185,129,0.18);
          border-color: rgba(16,185,129,0.55);
        }
        .dark .tg-blog-tool-tag {
          background: rgba(16,185,129,0.1);
          border: 1px solid rgba(52,211,153,0.28);
          color: #a7f3d0;
        }
        .dark .tg-blog-tool-tag:hover:not(:disabled) {
          background: rgba(16,185,129,0.2);
          border-color: rgba(110,231,183,0.55);
          box-shadow: 0 0 16px -4px rgba(16,185,129,0.55);
          color: #ecfdf5;
        }
        .tg-blog-pill-active {
          box-shadow: 0 6px 16px -6px rgba(16,185,129,0.6);
        }
        .dark .tg-blog-pill-active {
          box-shadow: 0 0 18px -3px rgba(52,211,153,0.62);
        }
      `}</style>

      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* STYLE 04 · Rounded Hero Banner with Integrated Filters & 3D Cube Mosaic */}
        <motion.section
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="tg-blog-hero relative overflow-hidden rounded-2xl px-6 py-7 sm:px-8 sm:py-8"
        >
          {/* Right-side glowing 3D isometric glass cube cluster */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] overflow-hidden lg:block"
            style={{
              maskImage:
                "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 18%, black 42%, black 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 18%, black 42%, black 100%)",
            }}
          >
            <HeroCubeMosaic reducedMotion={Boolean(prefersReducedMotion)} />
          </div>

          <div className="relative z-10 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/60 bg-white/80 px-3 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.08em] text-emerald-700 dark:border-emerald-500/25 dark:bg-emerald-950/60 dark:text-emerald-300">
              <Sparkles className="h-3 w-3" />
              Knowledge Base · {articles.length} Guides
            </span>

            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Blog &amp;{" "}
              <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent dark:from-emerald-300 dark:to-teal-300">
                Guides
              </span>
            </h1>

            <p className="mt-2 max-w-lg text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-slate-300/80">
              Practical tutorials, privacy tips, and hands-on workflows built around our browser
              tools.
            </p>

            {/* Category filter pills with Framer Motion gliding active pill */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {categoryOptions.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={cn(
                      "relative rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                      active
                        ? "border-transparent text-white dark:text-[#04211a]"
                        : "border-slate-200/90 bg-white/80 text-slate-600 hover:border-emerald-400/50 hover:text-emerald-700 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-emerald-400/40 dark:hover:text-white"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="tg-blog-cat-pill"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 380, damping: 32 }
                        }
                        className="tg-blog-pill-active pointer-events-none absolute inset-0 rounded-full bg-emerald-600 dark:bg-emerald-400"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>

            {/* Compact inline search field */}
            <div className="relative mt-4 max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-emerald-200/50" />
              <input
                id="blog-search-input"
                name="q"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search guides, topics, or tags..."
                aria-label="Search blog articles"
                className="h-10 w-full rounded-xl border border-slate-200/90 bg-white/90 pl-10 pr-9 text-xs text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 sm:text-sm dark:border-white/[0.1] dark:bg-[#071113]/90 dark:text-white dark:placeholder:text-slate-400 dark:focus:border-emerald-400/60"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-white/[0.08] dark:hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </motion.section>

        {/* Visual Card Mosaic OR Filtered Grid */}
        <section className="mt-7">
          {filtered.length === 0 ? (
            <div className="tg-blog-card flex flex-col items-center justify-center rounded-2xl px-6 py-16 text-center">
              <Search className="h-8 w-8 text-slate-400" />
              <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                No articles found
              </h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Try a different keyword or select another category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setActiveCategory("All Articles");
                }}
                className="mt-4 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500 dark:bg-emerald-400 dark:text-[#04211a]"
              >
                Reset filters
              </button>
            </div>
          ) : useMosaic && leftTall && centerTop && centerBottom && rightTall ? (
            <div className="space-y-5">
              {/* Primary 3-column asymmetric mosaic (Tall | 2 Stacked Horizontal | Tall) */}
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <TallMosaicCard
                    article={leftTall}
                    index={0}
                    reducedMotion={Boolean(prefersReducedMotion)}
                    onOpenArticle={() => openBlog(leftTall.id)}
                    onLaunchTool={openTool}
                  />
                </div>

                <div className="flex flex-col gap-5 lg:col-span-4">
                  <div className="flex-1">
                    <HorizontalMosaicCard
                      article={centerTop}
                      index={1}
                      reducedMotion={Boolean(prefersReducedMotion)}
                      onOpenArticle={() => openBlog(centerTop.id)}
                      onLaunchTool={openTool}
                    />
                  </div>
                  <div className="flex-1">
                    <HorizontalMosaicCard
                      article={centerBottom}
                      index={2}
                      reducedMotion={Boolean(prefersReducedMotion)}
                      onOpenArticle={() => openBlog(centerBottom.id)}
                      onLaunchTool={openTool}
                    />
                  </div>
                </div>

                <div className="lg:col-span-4">
                  <TallMosaicCard
                    article={rightTall}
                    index={3}
                    reducedMotion={Boolean(prefersReducedMotion)}
                    onOpenArticle={() => openBlog(rightTall.id)}
                    onLaunchTool={openTool}
                  />
                </div>
              </div>

              {/* Balanced row for remaining guides */}
              {remaining.length > 0 && (
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  {remaining.map((article, idx) => (
                    <HorizontalMosaicCard
                      key={article.id}
                      article={article}
                      index={idx + 4}
                      reducedMotion={Boolean(prefersReducedMotion)}
                      onOpenArticle={() => openBlog(article.id)}
                      onLaunchTool={openTool}
                    />
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((article, idx) => (
                <TallMosaicCard
                  key={article.id}
                  article={article}
                  index={idx}
                  reducedMotion={Boolean(prefersReducedMotion)}
                  onOpenArticle={() => openBlog(article.id)}
                  onLaunchTool={openTool}
                />
              ))}
            </div>
          )}
        </section>

        {/* Newsletter strip */}
        <motion.section
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="tg-blog-card mt-10 rounded-2xl p-5 sm:p-6"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Never miss a new guide.
              </h3>
              <p className="mt-0.5 text-xs text-slate-600 sm:text-sm dark:text-slate-400">
                Get practical tutorials and new ToolsGrove releases straight to your inbox.
              </p>
            </div>
            <form
              onSubmit={handleSubscribe}
              className="flex w-full items-center gap-2 md:max-w-md"
            >
              <input
                id="blog-newsletter-email"
                name="email"
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email"
                aria-label="Email address for newsletter"
                className="h-10 min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 dark:border-white/[0.1] dark:bg-[#071113] dark:text-white dark:placeholder:text-slate-500"
              />
              <button
                type="submit"
                disabled={subscribing}
                className="tg-blog-pill-active h-10 shrink-0 rounded-xl bg-emerald-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-emerald-500 disabled:opacity-60 dark:bg-emerald-400 dark:text-[#04211a] dark:hover:bg-emerald-300"
              >
                {subscribing ? "..." : "Subscribe"}
              </button>
            </form>
          </div>
        </motion.section>
      </div>
    </div>
  );
}

/* =========================================================
   ARTICLE READER WITH READING PROGRESS BAR & TOOL LAUNCHER
========================================================= */
function ArticleReader({
  article,
  onBack,
  onLaunchTool,
}: {
  article: BlogArticle;
  onBack: () => void;
  onLaunchTool: (toolId: string) => void;
}) {
  const { goHome } = useStore();
  const prefersReducedMotion = useReducedMotion();
  const articleRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: articleRef,
    offset: ["start start", "end end"],
  });
  const progressScaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });
  const paragraphs = article.content.split("\n\n");

  return (
    <div className="tg-blog-page relative min-h-[70vh] pb-16">
      <style>{`
        .tg-blog-page {
          background: linear-gradient(180deg, #f2fbf7 0%, #f8fafc 42%, #f8fafc 100%);
        }
        .dark .tg-blog-page {
          background:
            radial-gradient(ellipse 80% 35% at 50% 0%, rgba(16,185,129,0.12) 0%, transparent 70%),
            #040d0f;
        }
        .tg-blog-art {
          background: radial-gradient(circle at 50% 45%, #0e332a 0%, #061815 62%, #030e0d 100%);
          border-bottom: 1px solid rgba(110,231,183,0.18);
        }
        .tg-blog-tool-tag {
          background: rgba(16,185,129,0.12);
          border: 1px solid rgba(16,185,129,0.34);
          color: #065f46;
        }
        .dark .tg-blog-tool-tag {
          background: rgba(16,185,129,0.14);
          border: 1px solid rgba(52,211,153,0.35);
          color: #a7f3d0;
        }
      `}</style>

      {/* Reading progress bar */}
      <motion.div
        aria-hidden
        style={{ scaleX: progressScaleX, transformOrigin: "0% 50%" }}
        className="fixed inset-x-0 top-[84px] z-40 h-0.5 bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-300"
      />

      {/* Breadcrumb bar */}
      <div className="border-b border-slate-200/80 bg-white/85 backdrop-blur-xl dark:border-white/[0.07] dark:bg-[#071113]/85">
        <div className="mx-auto max-w-4xl px-4 py-3 sm:px-6">
          <div className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
            <button
              type="button"
              onClick={goHome}
              className="hover:text-emerald-600 dark:hover:text-emerald-400"
            >
              Home
            </button>
            <ChevronRight className="h-3.5 w-3.5" />
            <button
              type="button"
              onClick={onBack}
              className="hover:text-emerald-600 dark:hover:text-emerald-400"
            >
              Blog
            </button>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="truncate font-medium text-slate-800 dark:text-slate-200">
              {article.title}
            </span>
          </div>
        </div>
      </div>

      <article ref={articleRef} className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
        <button
          type="button"
          onClick={onBack}
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Blog &amp; Guides
        </button>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm dark:border-white/[0.08] dark:bg-[#0a1616]"
        >
          <div className="p-2 sm:p-3">
            <BlogArtwork category={article.category} reducedMotion={Boolean(prefersReducedMotion)} />
          </div>

          <div className="p-6 sm:p-8 lg:p-10">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {article.featured && (
                  <span className="rounded-full bg-emerald-500 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-950">
                    Featured
                  </span>
                )}
                <span className="rounded-full border border-emerald-200/80 bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:border-emerald-500/25 dark:bg-emerald-950/60 dark:text-emerald-300">
                  {article.category}
                </span>
              </div>

              <ToolTagButton category={article.category} onLaunch={onLaunchTool} />
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              {article.title}
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-4 border-b border-slate-100 pb-6 dark:border-white/[0.08]">
              <div className="flex items-center gap-2.5">
                <div
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br text-xs font-bold text-white shadow-xs",
                    article.authorColor
                  )}
                >
                  {article.authorAvatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    {article.author}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Author</p>
                </div>
              </div>
              <div className="h-8 w-px bg-slate-200 dark:bg-white/[0.08]" />
              <span className="flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400">
                <Calendar className="h-4 w-4" />
                {article.date}
              </span>
              <span className="flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400">
                <Clock className="h-4 w-4" />
                {article.readTime} min read
              </span>
            </div>

            {/* Tags */}
            <div className="my-6 flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-300"
                >
                  <Tag className="h-3 w-3" />
                  {tag}
                </span>
              ))}
            </div>

            {/* Content */}
            <div className="max-w-none space-y-4 text-slate-700 dark:text-slate-300">
              {paragraphs.map((p, i) => {
                if (p.startsWith("# ")) return null;
                if (p.startsWith("## ")) {
                  return (
                    <h2 key={i} className="pt-4 text-xl font-bold text-slate-900 dark:text-white">
                      {p.replace("## ", "")}
                    </h2>
                  );
                }
                if (p.startsWith("### ")) {
                  return (
                    <h3 key={i} className="pt-2 text-lg font-bold text-slate-900 dark:text-white">
                      {p.replace("### ", "")}
                    </h3>
                  );
                }
                if (p.match(/^\d+\.\s/m) || p.startsWith("- ")) {
                  const items = p.split("\n").filter((l) => l.trim());
                  const isOrdered = items[0]?.match(/^\d+\./);
                  const ListTag = isOrdered ? "ol" : "ul";
                  return (
                    <ListTag
                      key={i}
                      className={
                        isOrdered
                          ? "ml-6 list-decimal space-y-1.5"
                          : "ml-6 list-disc space-y-1.5"
                      }
                    >
                      {items.map((item, j) => (
                        <li key={j}>{renderInlineMarkdown(item.replace(/^(\d+\.|-)\s/, ""))}</li>
                      ))}
                    </ListTag>
                  );
                }
                return (
                  <p key={i} className="leading-relaxed">
                    {renderInlineMarkdown(p)}
                  </p>
                );
              })}
            </div>

            {/* Author bio & Try tool footer */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-200/80 bg-emerald-50/60 p-5 dark:border-emerald-500/20 dark:bg-emerald-950/25">
              <div className="flex items-center gap-4">
                <div
                  className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br text-sm font-bold text-white shadow-md",
                    article.authorColor
                  )}
                >
                  {article.authorAvatar}
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">{article.author}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Contributor at ToolsGrove
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  const rel = getRelatedTool(article.category);
                  if (rel.toolId) onLaunchTool(rel.toolId);
                }}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-emerald-600 px-4 text-xs font-bold text-white transition-colors hover:bg-emerald-500 dark:bg-emerald-400 dark:text-[#04211a] dark:hover:bg-emerald-300"
              >
                <span>{getRelatedTool(article.category).label}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      </article>
    </div>
  );
}
