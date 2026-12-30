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
import {
  ArrowRight,
  BarChart3,
  Calculator,
  Clock,
  Code2,
  DollarSign,
  FileText,
  Flame,
  Globe,
  GraduationCap,
  HeartPulse,
  Image as ImageIcon,
  Repeat,
  ShieldCheck,
  Sparkles,
  Tag,
  Type,
  Wrench,
  Zap,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { allTools, getCategoryById } from "@/lib/tools-data";
import { cn } from "@/lib/utils";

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
  Tag,
  Wrench,
  Flame,
};

// Deterministic selection based on day of year so it's stable per day
function getDayOfYear(): number {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - start.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

export function ToolOfTheDay() {
  const { openTool } = useStore();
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
    return allTools[getDayOfYear() % allTools.length];
  }, []);

  const cat = getCategoryById(tool.categoryId);
  const Icon = iconMap[tool.iconName] || (cat ? iconMap[cat.iconName] : Wrench) || Wrench;
  const isDiscount = tool.toolType === "discount-calculator";
  const isCalorie = tool.toolType === "calorie-calculator";

  const description = isDiscount
    ? "Calculate markdowns, sale prices, and instant savings in seconds."
    : isCalorie
      ? "Calculate daily calorie needs based on age, gender, weight, height, and activity level — instant local results."
      : `${tool.description}. Fast, private, browser-based processing with zero sign-up required.`;

  return (
    <section
      ref={sectionRef}
      className="relative mx-auto w-full max-w-[1720px] px-4 py-10 sm:px-6 lg:px-8 xl:px-12"
    >
      <motion.div
        ref={bannerRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ scale: cardScale, y: cardY }}
        className={cn(
          "group/banner relative overflow-hidden rounded-3xl border shadow-[0_12px_40px_-16px_rgba(16,185,129,0.22)] transition-colors duration-300",
          "border-emerald-200/80 bg-gradient-to-br from-emerald-50 via-teal-50/65 to-emerald-100/65",
          "dark:border-emerald-500/20 dark:bg-[#081B15] dark:bg-none dark:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.75)] dark:hover:border-emerald-400/35"
        )}
      >
        {/* Subtle cursor-following emerald lab spotlight */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden
            style={{ background: spotlightBg }}
            className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover/banner:opacity-100"
          />
        )}

        {/* Ambient backdrop glow matching Style 01 dark studio */}
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-emerald-400/18 blur-[100px] dark:bg-emerald-500/12"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-20 h-72 w-72 rounded-full bg-teal-300/20 blur-[90px] dark:bg-emerald-400/10"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-grid-pattern-sm opacity-30 dark:opacity-[0.14]"
        />

        {/* Desktop Full-Bleed Seamlessly Blended 3D Isometric Artwork (Dark Mode) */}
        {isDiscount && (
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
        )}

        {/* Content Grid */}
        <div
          className={cn(
            "relative z-20 grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-12",
            isDiscount ? "lg:min-h-[410px] lg:py-10 xl:min-h-[440px]" : "lg:py-10"
          )}
        >
          {/* Left: Style 01 Badge + Headline + Subtitle + Pill Buttons */}
          <div className={cn(isDiscount ? "lg:col-span-5 xl:col-span-5" : "lg:col-span-7")}>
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
                <span className="inline-flex h-11 items-center rounded-full border border-emerald-200/80 bg-white/75 px-5 text-sm font-medium text-emerald-800 backdrop-blur-sm dark:border-emerald-400/25 dark:bg-white/[0.04] dark:text-emerald-100/90">
                  {cat.name}
                </span>
              )}
            </div>
          </div>

          {/* Right: Clickable 3D Isometric Workbench (Light mode + Mobile/Tablet artwork OR dark mode invisible hit target) */}
          {isDiscount ? (
            <div className="lg:col-span-7 xl:col-span-7">
              <motion.button
                type="button"
                onClick={() => openTool(tool.id)}
                aria-label={`Launch ${tool.name}`}
                whileHover={prefersReducedMotion ? undefined : { scale: 1.015 }}
                transition={{ type: "spring", stiffness: 260, damping: 24 }}
                className={cn(
                  "group/art relative block w-full overflow-hidden rounded-2xl text-left focus-visible:outline-emerald-400",
                  "border border-emerald-900/20 bg-[#081B15] shadow-[0_20px_50px_-18px_rgba(4,24,18,0.55)]",
                  "lg:dark:h-[300px] lg:dark:border-transparent lg:dark:bg-transparent lg:dark:shadow-none xl:dark:h-[320px]"
                )}
              >
                <img
                  src="/images/discount-workbench.jpg"
                  alt="3D isometric discount calculator workbench showing receipts, percentage savings ring, and sale tags"
                  loading="eager"
                  className="aspect-[5/3] w-full object-cover object-center transition-transform duration-500 group-hover/art:scale-[1.03] lg:dark:hidden"
                />
              </motion.button>
            </div>
          ) : (
            /* Fallback Sleek Glass Preview Card for other days of the year */
            <div className="lg:col-span-5">
              <motion.button
                type="button"
                onClick={() => openTool(tool.id)}
                initial={{ opacity: 0, x: 20, scale: 0.98 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.12 }}
                style={{
                  rotateX: prefersReducedMotion ? 0 : smoothRotX,
                  rotateY: prefersReducedMotion ? 0 : smoothRotY,
                  transformPerspective: 900,
                }}
                whileHover={{ y: -4 }}
                className="group/card relative block w-full rounded-2xl border border-white/80 bg-white/85 p-5 text-left shadow-[0_14px_38px_-14px_rgba(15,23,42,0.18)] backdrop-blur-md transition-all hover:border-emerald-300 dark:border-emerald-400/20 dark:bg-[#0d1f1d]/90 dark:shadow-[0_18px_40px_-14px_rgba(0,0,0,0.6)] dark:hover:border-emerald-400/45 sm:p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <div
                    className={cn(
                      "flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-md transition-transform duration-300 group-hover/card:scale-105",
                      cat?.color || "from-emerald-500 to-teal-500"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:border-emerald-500/25 dark:bg-emerald-500/15 dark:text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Client-Side
                  </span>
                </div>

                {isCalorie ? (
                  <>
                    <p className="mt-4 text-xs font-medium text-slate-500 dark:text-slate-400">
                      Age 25 · Weight 70 kg · Moderate Activity
                    </p>
                    <div className="mt-3 rounded-xl border border-emerald-200/70 bg-emerald-50/70 px-4 py-3.5 dark:border-emerald-500/20 dark:bg-[#112a30]">
                      <p className="text-xl font-extrabold tracking-tight tabular-nums text-slate-900 dark:text-white sm:text-2xl">
                        2,150 kcal / day
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        Sample maintenance estimate
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <p className="mt-4 text-sm font-bold text-slate-900 dark:text-white">
                      {tool.name}
                    </p>
                    <div className="mt-3 grid grid-cols-2 gap-2.5">
                      <div className="rounded-xl border border-emerald-200/70 bg-emerald-50/70 px-3 py-2.5 dark:border-emerald-500/20 dark:bg-[#112a30]">
                        <p className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                          Instant Result
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                          Runs locally
                        </p>
                      </div>
                      <div className="rounded-xl border border-emerald-200/70 bg-emerald-50/70 px-3 py-2.5 dark:border-emerald-500/20 dark:bg-[#112a30]">
                        <p className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                          Free Forever
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                          No sign-up
                        </p>
                      </div>
                    </div>
                  </>
                )}
              </motion.button>
            </div>
          )}
        </div>
      </motion.div>
    </section>
  );
}
