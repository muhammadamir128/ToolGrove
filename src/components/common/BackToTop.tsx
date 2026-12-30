"use client";

import { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { ArrowUp } from "lucide-react";

const RING_SIZE = 48;
const STROKE = 2.5;
const RADIUS = (RING_SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function BackToTop() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [percent, setPercent] = useState(0);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: prefersReducedMotion ? 500 : 180,
    damping: prefersReducedMotion ? 50 : 28,
    restDelta: 0.001,
  });
  const dashOffset = useTransform(smoothProgress, (p) => CIRCUMFERENCE * (1 - p));

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 360);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    return scrollYProgress.on("change", (latest) => {
      setPercent(Math.round(Math.min(1, Math.max(0, latest)) * 100));
    });
  }, [scrollYProgress]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.72, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.72, y: 18 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="group fixed bottom-6 right-6 z-40 flex items-center"
        >
          {/* Hover mono pill showing scroll % */}
          <span
            aria-hidden
            className="pointer-events-none mr-2.5 hidden translate-x-2 items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/92 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.06em] text-emerald-700 opacity-0 shadow-md backdrop-blur-md transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 sm:inline-flex dark:border-emerald-400/25 dark:bg-[#071916]/95 dark:text-emerald-200"
          >
            <span className="tabular-nums">{percent}%</span>
            <span className="opacity-40">·</span>
            <span>TOP</span>
          </span>

          {/* Studio Dark-Emerald Glass Scroll-Progress Orb */}
          <motion.button
            type="button"
            whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label={`Back to top (${percent}% scrolled)`}
            className="relative flex h-12 w-12 items-center justify-center rounded-full border border-emerald-200/90 bg-white/92 text-emerald-700 shadow-[0_10px_28px_-8px_rgba(16,185,129,0.3)] backdrop-blur-xl transition-colors duration-300 hover:border-emerald-400 hover:bg-emerald-50/95 hover:text-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 dark:border-emerald-400/22 dark:bg-[#071916]/90 dark:text-emerald-300 dark:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75),0_0_24px_-8px_rgba(16,185,129,0.38)] dark:hover:border-emerald-300/65 dark:hover:bg-[#0b2722]/95 dark:hover:text-emerald-200"
          >
            {/* Subtle ambient inner glow on hover */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-1 rounded-full bg-emerald-400/0 blur-md transition-colors duration-300 group-hover:bg-emerald-400/20"
            />

            {/* Live Circular SVG Scroll-Progress Ring */}
            <svg
              viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}
              width={RING_SIZE}
              height={RING_SIZE}
              aria-hidden
              className="pointer-events-none absolute inset-0 -rotate-90"
            >
              <defs>
                <linearGradient id="btt-ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#34d399" />
                  <stop offset="100%" stopColor="#2dd4bf" />
                </linearGradient>
              </defs>
              {/* Subtle base track */}
              <circle
                cx={RING_SIZE / 2}
                cy={RING_SIZE / 2}
                r={RADIUS}
                fill="none"
                stroke="currentColor"
                strokeWidth={STROKE}
                className="text-emerald-500/18 dark:text-emerald-400/15"
              />
              {/* Animated scroll progress arc */}
              <motion.circle
                cx={RING_SIZE / 2}
                cy={RING_SIZE / 2}
                r={RADIUS}
                fill="none"
                stroke="url(#btt-ring-grad)"
                strokeWidth={STROKE}
                strokeLinecap="round"
                strokeDasharray={CIRCUMFERENCE}
                style={{
                  strokeDashoffset: dashOffset,
                  filter: "drop-shadow(0 0 4px rgba(52,211,153,0.55))",
                }}
              />
            </svg>

            <ArrowUp
              aria-hidden
              className="relative h-4.5 w-4.5 transition-transform duration-200 group-hover:-translate-y-0.5"
            />
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
