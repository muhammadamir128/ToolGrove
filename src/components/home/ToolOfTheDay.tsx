"use client";

import { useMemo, useRef, type PointerEvent as ReactPointerEvent } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { ArrowRight, Check, Zap } from "lucide-react";
import { useStore } from "@/lib/store";
import { allTools, getCategoryById } from "@/lib/tools-data";

export function ToolOfTheDay() {
  const { openCategory, openTool } = useStore();
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const cardScale = useTransform(scrollYProgress, [0, 0.35, 1], [0.97, 1, 0.99]);
  const cardY = useTransform(scrollYProgress, [0, 0.4, 1], [24, 0, -10]);

  // Interactive 3D parallax physics on mouse move over the workbench banner
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const spotX = useMotionValue(72);
  const spotY = useMotionValue(50);

  const smoothRotY = useSpring(useTransform(pointerX, [-1, 1], [-5.5, 5.5]), {
    stiffness: 180,
    damping: 22,
  });
  const smoothRotX = useSpring(useTransform(pointerY, [-1, 1], [4.5, -4.5]), {
    stiffness: 180,
    damping: 22,
  });
  const smoothShiftX = useSpring(useTransform(pointerX, [-1, 1], [-10, 10]), {
    stiffness: 160,
    damping: 22,
  });
  const smoothShiftY = useSpring(useTransform(pointerY, [-1, 1], [-6, 6]), {
    stiffness: 160,
    damping: 22,
  });

  const spotlightBg = useTransform(
    [spotX, spotY],
    ([x, y]) =>
      `radial-gradient(460px circle at ${x}% ${y}%, rgba(52, 211, 153, 0.14), transparent 65%)`
  );

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !bannerRef.current) return;
    const rect = bannerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(nx);
    pointerY.set(ny);
    spotX.set(((e.clientX - rect.left) / rect.width) * 100);
    spotY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
    spotX.set(72);
    spotY.set(50);
  };

  const tool = useMemo(() => {
    return (
      allTools.find((t) => t.toolType === "discount-calculator" && t.categoryId === "calculators") ??
      allTools.find((t) => t.toolType === "discount-calculator") ??
      allTools[0]
    );
  }, []);

  const cat = getCategoryById(tool.categoryId);
  const description = `${tool.description}. Fast, private, browser-based processing with zero sign-up required.`;

  return (
    <section
      ref={sectionRef}
      className="relative mx-auto w-full max-w-[1720px] px-4 py-10 sm:px-6 lg:px-8 xl:px-12"
    >
      <style>{`
        .tg-totd-banner {
          position: relative;
          overflow: hidden;
          border-radius: 24px;
          border: 1px solid #a9c8b8;
          background: linear-gradient(135deg, #d5e4dc 0%, #dfece6 52%, #cfe3d9 100%);
          box-shadow: 0 18px 42px -18px rgba(14, 107, 80, 0.24), 0 4px 14px -6px rgba(17, 33, 28, 0.08);
        }
        .tg-totd-banner:hover {
          border-color: #82b59b;
        }
        .dark .tg-totd-banner {
          overflow: hidden;
          border-radius: 24px;
          border: 1px solid rgba(16, 185, 129, 0.22);
          background: #081B15;
          box-shadow: 0 24px 60px -20px rgba(0, 0, 0, 0.75);
        }
        .dark .tg-totd-banner:hover {
          border-color: rgba(52, 211, 153, 0.35);
        }
        .tg-totd-art-btn {
          position: relative;
          display: block;
          width: 100%;
          overflow: visible;
          border-radius: 0;
          border: none;
          background: transparent;
          box-shadow: none;
          text-align: left;
        }
        .dark .tg-totd-art-btn {
          overflow: hidden;
          border-radius: 16px;
          border: 1px solid rgba(6, 78, 59, 0.2);
          background: #081B15;
        }
        @media (min-width: 1024px) {
          .dark .tg-totd-art-btn {
            height: 300px;
            border-color: transparent;
            background: transparent;
            box-shadow: none;
          }
        }
        @media (min-width: 1280px) {
          .dark .tg-totd-art-btn {
            height: 320px;
          }
        }
      `}</style>
      <motion.div
        ref={bannerRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ scale: cardScale, y: cardY }}
        className="tg-totd-banner group/banner transition-colors duration-300"
      >
        {/* Subtle cursor-following emerald lab spotlight (Dark mode only) */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden
            style={{ background: spotlightBg }}
            className="pointer-events-none absolute inset-0 z-10 hidden opacity-0 transition-opacity duration-500 dark:block dark:group-hover/banner:opacity-100"
          />
        )}

        {/* Ambient backdrop glow matching Style 01 dark studio (Dark mode only) */}
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 top-1/2 hidden h-80 w-80 -translate-y-1/2 rounded-full bg-emerald-500/12 blur-[100px] dark:block"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-20 hidden h-72 w-72 rounded-full bg-emerald-400/10 blur-[90px] dark:block"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 hidden bg-grid-pattern-sm opacity-[0.14] dark:block"
        />

        {/* Desktop Full-Bleed Seamlessly Blended 3D Isometric Artwork (Dark Mode) */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[60%] overflow-hidden dark:lg:block"
        >
            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
              style={{
                rotateX: prefersReducedMotion ? 0 : smoothRotX,
                rotateY: prefersReducedMotion ? 0 : smoothRotY,
                x: prefersReducedMotion ? 0 : smoothShiftX,
                y: prefersReducedMotion ? 0 : smoothShiftY,
                transformPerspective: 1100,
              }}
              className="relative h-full w-full"
            >
              {/* Underlying soft emerald core pulse */}
              {!prefersReducedMotion && (
                <motion.div
                  animate={{ opacity: [0.35, 0.72, 0.35], scale: [0.95, 1.05, 0.95] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-400/22 blur-[75px]"
                />
              )}

              <img
                src="/images/discount-workbench.jpg"
                alt=""
                loading="eager"
                className="h-full w-full object-contain object-right"
                style={{
                  maskImage:
                    "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 12%, black 26%, black 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 12%, black 26%, black 100%)",
                }}
              />

              {/* Subtle animated sparkles hovering above the isometric workbench */}
              {!prefersReducedMotion && (
                <>
                  <motion.span
                    animate={{ opacity: [0.25, 0.95, 0.25], y: [0, -10, 0] }}
                    transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute left-[29%] top-[36%] h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_10px_#6ee7b7]"
                  />
                  <motion.span
                    animate={{ opacity: [0.2, 0.85, 0.2], y: [0, -8, 0] }}
                    transition={{ duration: 4.2, delay: 1, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute left-[63%] top-[56%] h-1.5 w-1.5 rounded-full bg-teal-200 shadow-[0_0_10px_#5eead4]"
                  />
                  <motion.span
                    animate={{ opacity: [0.15, 0.8, 0.15], y: [0, -7, 0] }}
                    transition={{ duration: 3.8, delay: 0.5, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute left-[48%] top-[22%] h-1 w-1 rounded-full bg-emerald-200 shadow-[0_0_8px_#a7f3d0]"
                  />
                </>
              )}
            </motion.div>

            {/* Left-edge seamless color melt into exact #081B15 artwork base */}
            <div className="absolute inset-y-0 left-0 w-36 bg-gradient-to-r from-[#081B15] via-[#081B15]/55 to-transparent" />
            <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#081B15]/60 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#081B15]/70 to-transparent" />
          </div>

        {/* Content Grid */}
        <div className="relative z-20 grid grid-cols-1 gap-8 p-6 sm:p-8 lg:min-h-[410px] lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-12 lg:py-10 xl:min-h-[440px]">
          {/* Left: Style 01 Badge + Headline + Subtitle + Pill Buttons */}
          <div className="lg:col-span-5 xl:col-span-5">
            <div className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-500/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-amber-800 dark:border-amber-400/25 dark:bg-amber-400/10 dark:text-amber-300">
              <Zap className="h-3.5 w-3.5 fill-amber-500 text-amber-500 dark:fill-amber-300 dark:text-amber-300" />
              Featured Tool
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px] lg:leading-[1.1] dark:text-white">
              {tool.name}
            </h2>

            <p className="mt-3.5 max-w-md text-sm leading-relaxed text-slate-600 sm:text-[15.5px] dark:text-emerald-50/75">
              {description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openTool(tool.id)}
                className="group relative inline-flex h-11 items-center gap-2 overflow-hidden rounded-full bg-emerald-600 px-6 text-sm font-semibold text-white shadow-[0_8px_24px_-6px_rgba(5,150,105,0.55)] transition-all hover:bg-emerald-500 hover:shadow-[0_10px_28px_-6px_rgba(52,211,153,0.6)] active:scale-95 dark:bg-emerald-300 dark:text-[#05211c] dark:hover:bg-emerald-200"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                />
                <span className="relative">Launch Tool</span>
                <ArrowRight className="relative h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              {cat && (
                <button
                  type="button"
                  onClick={() => openCategory(cat.id)}
                  className="inline-flex h-11 items-center rounded-full border border-emerald-200/80 bg-white/75 px-5 text-sm font-medium text-emerald-800 backdrop-blur-sm transition-colors hover:border-emerald-300 hover:bg-emerald-50 dark:border-emerald-400/25 dark:bg-white/[0.04] dark:text-emerald-100/90 dark:hover:border-emerald-400/45 dark:hover:bg-white/[0.08]"
                >
                  {cat.name}
                </button>
              )}
            </div>

            <p className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300/80">
              <Check className="h-3.5 w-3.5 shrink-0" />
              <span>100% Client-Side · Instant Calculations</span>
            </p>
          </div>

          {/* Right: Seamless Floating 3D Workbench (Light mode transparent cutout with ZERO box/border/shadow/rounding) */}
          <div className="lg:col-span-7 xl:col-span-7">
            <motion.button
              type="button"
              onClick={() => openTool(tool.id)}
              aria-label={`Launch ${tool.name}`}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.015 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              className="tg-totd-art-btn group/art focus-visible:outline-emerald-600"
            >
              <img
                src="/images/discount-workbench-light.png?v=2"
                alt="3D isometric discount calculator workbench showing receipts, percentage savings ring, and sale tags"
                loading="eager"
                className="mx-auto w-full max-w-[660px] object-contain transition-transform duration-500 group-hover/art:scale-[1.02] dark:hidden"
              />
              <img
                src="/images/discount-workbench.jpg"
                alt="3D isometric discount calculator workbench showing receipts, percentage savings ring, and sale tags"
                loading="eager"
                className="hidden aspect-[5/3] w-full object-cover object-center transition-transform duration-500 group-hover/art:scale-[1.03] dark:block lg:dark:hidden"
              />
            </motion.button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
