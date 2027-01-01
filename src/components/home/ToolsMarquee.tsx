"use client";

import {
  useState,
  useEffect,
  useMemo,
  useRef,
  useCallback,
  type PointerEvent as ReactPointerEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";
import {
  RotateCcw,
  RotateCw,
  ArrowLeftRight,
  Wrench,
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
  Image as ImageIcon,
  ShieldCheck,
  BarChart3,
  Braces,
  Binary,
  Palette,
  Link2,
  Percent,
  TrendingUp,
  FunctionSquare,
  Scale,
  Cake,
  Ruler,
  CreditCard,
  Banknote,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { getCategoryById, getPopularTools, type Tool } from "@/lib/tools-data";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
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
  Braces,
  Binary,
  Palette,
  Link2,
  Percent,
  TrendingUp,
  FunctionSquare,
  Scale,
  Cake,
  Ruler,
  CreditCard,
  Banknote,
};

const ACCENT_HEX: Record<string, string> = {
  emerald: "#34d399",
  rose: "#fb7185",
  violet: "#a78bfa",
  sky: "#38bdf8",
  amber: "#fbbf24",
  indigo: "#818cf8",
  teal: "#2dd4bf",
  pink: "#f472b6",
  blue: "#60a5fa",
  purple: "#c084fc",
  orange: "#fb923c",
  cyan: "#22d3ee",
  red: "#f87171",
  green: "#4ade80",
  fuchsia: "#e879f9",
  slate: "#94a3b8",
};

const TOTAL_TOOLS = 12;
const STEP_DEG = 360 / TOTAL_TOOLS; // Exact 30° spacing around full 360° circle

// Fixed 1200x412 stage coordinates (all 7 cards lifted cleanly ABOVE the glowing rim so all 6 colored wires stay visible!)
const CX = 600;
const DECK_CY = 256;
const ORBIT_BASE_Y = 200;
const RIM_RX = 328;
const RIM_RY = 86;

// Exact horseshoe dome spacing (zero overlap with center card, crisp uniform gaps):
//   θ = 0°   -> x = 0,    y = -114 (docked cleanly above pedestal beam)
//   θ = ±30° -> x = ±184, y = -98  (44px+ clean gap from center card!)
//   θ = ±60° -> x = ±314, y = -64  (32px+ clean gap from inner card!)
//   θ = ±90° -> x = ±430, y = -22  (32px+ clean gap from mid card!)
function orbitX(thetaDeg: number): number {
  const clamped = Math.max(-125, Math.min(125, thetaDeg));
  const t = clamped / 90;
  const rad = (thetaDeg * Math.PI) / 180;
  return (0.76 * t + 0.24 * Math.sin(rad)) * 432;
}

function orbitY(thetaDeg: number): number {
  const rad = (thetaDeg * Math.PI) / 180;
  return -Math.cos(rad) * 114;
}

// Inward perspective curve wrapping around the circular orbital deck
function orbitRotateY(thetaDeg: number): number {
  return Math.max(-44, Math.min(44, -thetaDeg * 0.48));
}

// Subtle vertical tangent skew so card top/bottom edges follow the downward curve of the horseshoe rim
function orbitSkewY(thetaDeg: number): number {
  return Math.max(-9, Math.min(9, (thetaDeg / 90) * 9));
}

// Precompute the 6 connector trace paths from glowing rim straight up to each card's bottom-center edge
const CONNECTOR_SLOTS = [-3, -2, -1, 1, 2, 3].map((slotSteps) => {
  const angle = slotSteps * STEP_DEG;
  const rad = (angle * Math.PI) / 180;
  // Rim anchor on glowing ellipse (upper back half)
  const rimX = CX + Math.sin(rad) * RIM_RX;
  const rimY = DECK_CY - Math.cos(rad) * RIM_RY;
  // Target tucked slightly inside bottom-center of the card at that slot (never a stray floating dot!)
  const cardX = CX + orbitX(angle);
  const cardBottomY = ORBIT_BASE_Y + orbitY(angle) + 38;
  const kneeY = rimY - 12;
  return {
    slotSteps,
    angle,
    rimX: rimX.toFixed(1),
    rimY: rimY.toFixed(1),
    path: `M ${rimX.toFixed(1)} ${rimY.toFixed(1)} L ${rimX.toFixed(1)} ${kneeY.toFixed(1)} L ${cardX.toFixed(1)} ${kneeY.toFixed(1)} L ${cardX.toFixed(1)} ${cardBottomY.toFixed(1)}`,
  };
});

// Fine precision degree tick marks tightly wrapping the glowing emerald rim
const FLOOR_TICKS = Array.from({ length: 90 }, (_, i) => {
  const deg = i * 4;
  const rad = (deg * Math.PI) / 180;
  const major = deg % 20 === 0;
  const rx1 = RIM_RX;
  const ry1 = RIM_RY;
  const rx2 = major ? RIM_RX + 15 : RIM_RX + 8;
  const ry2 = major ? RIM_RY + 5 : RIM_RY + 2.5;
  return {
    deg,
    major,
    x1: (CX + Math.cos(rad) * rx1).toFixed(1),
    y1: (DECK_CY + Math.sin(rad) * ry1).toFixed(1),
    x2: (CX + Math.cos(rad) * rx2).toFixed(1),
    y2: (DECK_CY + Math.sin(rad) * ry2).toFixed(1),
  };
});

const KNOB_RIDGES = Array.from({ length: 18 }, (_, i) => i * 20);

function wrapAngleDeg(deg: number): number {
  let a = deg % 360;
  if (a > 180) a -= 360;
  if (a < -180) a += 360;
  return a;
}

function getToolIcon(tool: Tool) {
  const cat = getCategoryById(tool.categoryId);
  return ICON_MAP[tool.iconName] ?? (cat ? ICON_MAP[cat.iconName] : undefined) ?? Wrench;
}

function getToolTraceColor(tool: Tool): string {
  const cat = getCategoryById(tool.categoryId);
  return ACCENT_HEX[cat?.accent ?? "emerald"] ?? "#34d399";
}

interface OrbitalCardProps {
  tool: Tool;
  icon: React.ComponentType<{ className?: string }>;
  index: number;
  smoothAngle: MotionValue<number>;
  isActive: boolean;
  maxVisibleAngle: number;
  onSelect: (index: number) => void;
  onLaunch: (toolId: string) => void;
}

function OrbitalCard({
  tool,
  icon: Icon,
  index,
  smoothAngle,
  isActive,
  maxVisibleAngle,
  onSelect,
  onLaunch,
}: OrbitalCardProps) {
  const cat = getCategoryById(tool.categoryId);
  const accentColor = getToolTraceColor(tool);

  const x = useTransform(smoothAngle, (a) => orbitX(wrapAngleDeg(index * STEP_DEG + a)));
  const y = useTransform(smoothAngle, (a) => orbitY(wrapAngleDeg(index * STEP_DEG + a)));
  const rotateY = useTransform(smoothAngle, (a) =>
    orbitRotateY(wrapAngleDeg(index * STEP_DEG + a))
  );
  const skewY = useTransform(smoothAngle, (a) => orbitSkewY(wrapAngleDeg(index * STEP_DEG + a)));
  const scale = useTransform(smoothAngle, (a) => {
    const abs = Math.abs(wrapAngleDeg(index * STEP_DEG + a));
    if (abs <= 30) return 1 - (abs / 30) * 0.08;
    return Math.max(0.8, 0.92 - ((abs - 30) / 70) * 0.1);
  });
  const opacity = useTransform(smoothAngle, (a) => {
    const abs = Math.abs(wrapAngleDeg(index * STEP_DEG + a));
    if (abs > maxVisibleAngle + 14) return 0;
    if (abs > maxVisibleAngle) return 1 - (abs - maxVisibleAngle) / 14;
    return Math.max(0.84, 1 - (abs / 110) * 0.16);
  });
  const zIndex = useTransform(smoothAngle, (a) => {
    const abs = Math.abs(wrapAngleDeg(index * STEP_DEG + a));
    return Math.round(40 - abs * 0.3);
  });
  const pointerEvents = useTransform(smoothAngle, (a) => {
    const abs = Math.abs(wrapAngleDeg(index * STEP_DEG + a));
    return abs <= maxVisibleAngle + 4 ? "auto" : "none";
  });

  const cardW = isActive ? 166 : 122;
  const cardH = isActive ? 158 : 110;

  return (
    <motion.div
      style={{
        position: "absolute",
        left: CX,
        top: ORBIT_BASE_Y,
        marginLeft: -cardW / 2,
        marginTop: -cardH / 2,
        width: cardW,
        height: cardH,
        transformPerspective: 820,
        x,
        y,
        rotateY,
        skewY,
        scale,
        opacity,
        zIndex,
        pointerEvents,
      }}
    >
      <button
        type="button"
        data-no-drag="true"
        onClick={() => (isActive ? onLaunch(tool.id) : onSelect(index))}
        aria-label={isActive ? `Launch ${tool.name}` : `Rotate dial to ${tool.name}`}
        className={cn(
          "group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border text-left backdrop-blur-xl transition-colors duration-300",
          isActive
            ? "border-emerald-400/90 bg-gradient-to-b from-white/96 via-white/92 to-emerald-100/88 p-3 shadow-[0_0_38px_-4px_rgba(52,211,153,0.72),0_18px_34px_-12px_rgba(0,0,0,0.45)] dark:border-emerald-300/90 dark:from-[#0f2f2b]/96 dark:via-[#0b2322]/94 dark:to-[#134e43]/86 dark:shadow-[0_0_44px_-4px_rgba(52,211,153,0.75),0_20px_38px_-12px_rgba(0,0,0,0.85)]"
            : "border-slate-300/85 bg-white/92 p-2.5 shadow-[0_12px_22px_-12px_rgba(15,23,42,0.28)] hover:border-emerald-400/75 dark:border-white/[0.16] dark:bg-gradient-to-b dark:from-[#162d34]/95 dark:to-[#0c1c22]/96 dark:shadow-[0_14px_26px_-12px_rgba(0,0,0,0.82)] dark:hover:border-emerald-400/65"
        )}
      >
        {/* Top glass highlight */}
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-x-0 top-0 h-px",
            isActive
              ? "bg-gradient-to-r from-transparent via-emerald-200 to-transparent"
              : "bg-gradient-to-r from-transparent via-white/30 to-transparent"
          )}
        />

        {/* Bottom holographic tint on active card */}
        {isActive ? (
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-emerald-400/32 to-transparent"
          />
        ) : (
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] opacity-75"
            style={{
              background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`,
            }}
          />
        )}

        {/* Icon tile */}
        <div
          className={cn(
            "flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-md transition-transform duration-300 group-hover:scale-105",
            cat?.color ?? "from-emerald-500 to-teal-600",
            isActive ? "mb-2 h-8 w-8" : "mb-1.5 h-7 w-7"
          )}
        >
          <Icon className={isActive ? "h-4 w-4" : "h-3.5 w-3.5"} />
        </div>

        {/* Title */}
        <div
          className={cn(
            "line-clamp-2 font-bold leading-snug tracking-tight",
            isActive
              ? "text-[12.5px] text-slate-900 dark:text-white"
              : "text-[11px] text-slate-800 dark:text-slate-100"
          )}
        >
          {tool.name}
        </div>

        {isActive ? (
          <div className="relative z-10 mt-auto space-y-1.5 pt-1.5">
            <div className="flex flex-col gap-1 rounded-lg border border-slate-200/75 bg-slate-100/80 px-2 py-1.5 dark:border-white/[0.1] dark:bg-black/35">
              <span className="h-1.5 w-4/5 rounded-full bg-emerald-400/60" />
              <span className="h-1.5 w-1/2 rounded-full bg-slate-400/35 dark:bg-white/25" />
            </div>
            <div className="flex items-center justify-between rounded-lg border border-emerald-500/45 bg-emerald-500/20 px-2 py-1 text-[10px] font-semibold text-emerald-900 transition-colors group-hover:bg-emerald-500 group-hover:text-white dark:border-emerald-300/45 dark:bg-emerald-500/22 dark:text-emerald-100 dark:group-hover:bg-emerald-400 dark:group-hover:text-[#041411]">
              <span className="truncate">{cat?.name ?? "Launch"}</span>
              <ArrowLeftRight className="h-3 w-3 shrink-0" />
            </div>
          </div>
        ) : (
          <div className="mt-auto truncate text-[9px] font-medium text-slate-500 dark:text-slate-400">
            {cat?.name ?? "Utility"}
          </div>
        )}
      </button>
    </motion.div>
  );
}

export function ToolsMarquee() {
  const { openTool } = useStore();
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [stageWidth, setStageWidth] = useState(1200);
  const [knobAngle, setKnobAngle] = useState(0);

  const stageRef = useRef<HTMLDivElement>(null);
  const dragLastX = useRef<number | null>(null);
  const didDragRef = useRef(false);
  const targetAngleRef = useRef(0);

  const rawAngle = useMotionValue(0);
  const smoothAngle = useSpring(rawAngle, {
    stiffness: prefersReducedMotion ? 500 : 95,
    damping: prefersReducedMotion ? 50 : 19,
    mass: 0.95,
  });

  const tools = useMemo(() => {
    const allPopular = getPopularTools();
    const seen = new Set<string>();
    const diverse: Tool[] = [];
    for (const tool of allPopular) {
      if (!seen.has(tool.categoryId)) {
        seen.add(tool.categoryId);
        diverse.push(tool);
        if (diverse.length === TOTAL_TOOLS) break;
      }
    }
    return diverse.length === TOTAL_TOOLS
      ? diverse
      : [...diverse, ...allPopular.filter((t) => !diverse.includes(t))].slice(0, TOTAL_TOOLS);
  }, []);

  const total = tools.length;

  useEffect(() => {
    return smoothAngle.on("change", (v) => setKnobAngle(-v));
  }, [smoothAngle]);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const update = () => setStageWidth(el.clientWidth || 1200);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const rotateBySteps = useCallback(
    (deltaSteps: number) => {
      if (!total) return;
      targetAngleRef.current -= deltaSteps * STEP_DEG;
      rawAngle.set(targetAngleRef.current);
      const nextIdx = ((Math.round(-targetAngleRef.current / STEP_DEG) % total) + total) % total;
      setActiveIndex(nextIdx);
    },
    [rawAngle, total]
  );

  const rotateToIndex = useCallback(
    (targetIdx: number) => {
      if (!total) return;
      const desiredOffset = wrapAngleDeg(targetIdx * STEP_DEG + targetAngleRef.current);
      if (Math.abs(desiredOffset) < 1) return;
      targetAngleRef.current -= desiredOffset;
      rawAngle.set(targetAngleRef.current);
      setActiveIndex(targetIdx);
    },
    [rawAngle, total]
  );

  useEffect(() => {
    if (prefersReducedMotion || isPaused || isDragging || total <= 1) return;
    const timer = window.setInterval(() => rotateBySteps(1), 4400);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPaused, isDragging, total, rotateBySteps]);

  const handlePointerDown = (e: ReactPointerEvent<HTMLElement>) => {
    if ((e.target as HTMLElement).closest("button[data-no-drag='true']")) return;
    dragLastX.current = e.clientX;
    didDragRef.current = false;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLElement>) => {
    if (!isDragging || dragLastX.current === null) return;
    const dx = e.clientX - dragLastX.current;
    dragLastX.current = e.clientX;
    if (Math.abs(dx) > 1.5) didDragRef.current = true;
    targetAngleRef.current += dx * 0.28;
    rawAngle.set(targetAngleRef.current);
  };

  const handlePointerEnd = () => {
    if (!isDragging) return;
    dragLastX.current = null;
    setIsDragging(false);
    const snappedStep = Math.round(-targetAngleRef.current / STEP_DEG);
    targetAngleRef.current = -snappedStep * STEP_DEG;
    rawAngle.set(targetAngleRef.current);
    setActiveIndex(((snappedStep % total) + total) % total);
  };

  const handleKeyDown = (e: ReactKeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      rotateBySteps(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      rotateBySteps(1);
    } else if (e.key === "Enter" && tools[activeIndex]) {
      openTool(tools[activeIndex].id);
    }
  };

  if (!total) return null;

  const sceneScale = Math.min(1.06, Math.max(0.56, stageWidth / 1160));
  const maxVisibleAngle = stageWidth < 560 ? 38 : stageWidth < 860 ? 68 : 96;

  return (
    <section
      aria-label="Radial orbital tools dial"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="tg-od-section relative w-full overflow-x-clip border-b border-[#c1d1c8] bg-gradient-to-b from-[#dbe5df] via-[#e5ede8] to-[#dde6e1] outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/40 dark:border-white/[0.06] dark:from-[#030c0e] dark:via-[#061417] dark:to-[#030b0d]"
    >
      <style>{`
        .tg-od-ped-shadow { fill: #234740; opacity: 0.34; }
        .dark .tg-od-ped-shadow { fill: #031011; opacity: 0.92; }
        .tg-od-ped-top { fill: #1d4a42; }
        .dark .tg-od-ped-top { fill: #0b2827; }
        .tg-od-knob-shadow { fill: #11211c; opacity: 0.24; }
        .dark .tg-od-knob-shadow { fill: #000000; opacity: 0.62; }
      `}</style>
      {/* Subtle Ambient Emerald Spotlight + Fine Grid */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-[48%] h-[340px] w-[780px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/[0.09] blur-[110px] dark:bg-emerald-400/[0.12]" />
        <div
          className="absolute inset-0 opacity-[0.25] dark:opacity-[0.15]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(16,185,129,0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,185,129,0.09) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
            maskImage: "radial-gradient(ellipse 80% 72% at 50% 50%, black 28%, transparent 100%)",
          }}
        />
      </div>

      {/* Responsive Container */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        className={cn(
          "relative mx-auto flex w-full max-w-[1320px] select-none items-center justify-center overflow-x-clip px-2 py-4 sm:py-5",
          isDragging ? "cursor-grabbing" : "cursor-grab"
        )}
        style={{ height: `${Math.round(426 * sceneScale)}px` }}
      >
        <div
          className="relative isolate h-[412px] w-[1200px] shrink-0 origin-center"
          style={{ transform: `scale(${sceneScale})` }}
        >
          {/* LAYER 1 (z-10): Orbital Deck Floor, Glowing Rim, Dynamic Wires, Pedestal & Volumetric Beam */}
          <svg
            viewBox="0 0 1200 412"
            width="1200"
            height="412"
            aria-hidden
            className="pointer-events-none absolute inset-0 z-10 h-full w-full overflow-visible"
          >
            <defs>
              <radialGradient id="od-deck" cx="50%" cy="48%" r="50%">
                <stop offset="0%" stopColor="#12423f" stopOpacity="0.54" />
                <stop offset="56%" stopColor="#071f20" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#020b0c" stopOpacity="0" />
              </radialGradient>

              <radialGradient id="od-ped-aura" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#a7f3d0" stopOpacity="0.62" />
                <stop offset="48%" stopColor="#10b981" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#064e3b" stopOpacity="0" />
              </radialGradient>

              <linearGradient id="od-beam" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#a7f3d0" stopOpacity="0.66" />
                <stop offset="35%" stopColor="#34d399" stopOpacity="0.32" />
                <stop offset="78%" stopColor="#10b981" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0.02" />
              </linearGradient>

              <radialGradient id="od-pad" cx="50%" cy="44%" r="52%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
                <stop offset="42%" stopColor="#6ee7b7" stopOpacity="0.98" />
                <stop offset="80%" stopColor="#10b981" stopOpacity="0.94" />
                <stop offset="100%" stopColor="#047857" stopOpacity="0.96" />
              </radialGradient>

              <linearGradient id="od-ped-body" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#061617" />
                <stop offset="22%" stopColor="#183f3e" />
                <stop offset="50%" stopColor="#2e6763" />
                <stop offset="78%" stopColor="#163938" />
                <stop offset="100%" stopColor="#051314" />
              </linearGradient>

              <linearGradient id="od-rim" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.22" />
                <stop offset="20%" stopColor="#6ee7b7" stopOpacity="0.82" />
                <stop offset="50%" stopColor="#a7f3d0" stopOpacity="0.96" />
                <stop offset="80%" stopColor="#6ee7b7" stopOpacity="0.82" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0.22" />
              </linearGradient>

              <filter id="od-glow" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="3.4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Circular dark glass orbital deck */}
            <ellipse
              cx={CX}
              cy={DECK_CY + 2}
              rx="392"
              ry="104"
              fill="url(#od-deck)"
              className="opacity-28 dark:opacity-100"
            />
            <ellipse
              cx={CX}
              cy={DECK_CY + 2}
              rx="382"
              ry="101"
              fill="none"
              stroke="#34d399"
              strokeOpacity="0.16"
              strokeWidth="1"
            />

            {/* Precision degree tick ring */}
            <g className="text-emerald-700/35 dark:text-emerald-300/45">
              {FLOOR_TICKS.map((t) => (
                <line
                  key={t.deg}
                  x1={t.x1}
                  y1={t.y1}
                  x2={t.x2}
                  y2={t.y2}
                  stroke="currentColor"
                  strokeWidth={t.major ? 1.5 : 0.85}
                />
              ))}
            </g>

            {/* Main glowing emerald orbital rim */}
            <ellipse
              cx={CX}
              cy={DECK_CY}
              rx={RIM_RX}
              ry={RIM_RY}
              fill="none"
              stroke="url(#od-rim)"
              strokeWidth="2.6"
              filter="url(#od-glow)"
            />

            {/* Inner recessed tracks */}
            <ellipse
              cx={CX}
              cy={DECK_CY}
              rx="278"
              ry="73"
              fill="none"
              stroke="#34d399"
              strokeOpacity="0.22"
              strokeWidth="1"
            />
            <ellipse
              cx={CX}
              cy={DECK_CY}
              rx="214"
              ry="56"
              fill="none"
              stroke="#34d399"
              strokeOpacity="0.16"
              strokeWidth="1"
            />

            {/* Sweeping curved arrow arcs on the inner floor */}
            <g stroke="#99f6e4" strokeWidth="1.4" fill="none" strokeLinecap="round" opacity="0.6">
              <path d="M 340 236 A 266 72 0 0 0 404 312" />
              <polyline points="395,304 406,313 392,316" />
              <path d="M 860 236 A 266 72 0 0 1 796 312" />
              <polyline points="805,304 794,313 808,316" />
            </g>

            {/* Animated energy pulse gliding along the rim */}
            {!prefersReducedMotion && (
              <motion.ellipse
                cx={CX}
                cy={DECK_CY}
                rx={RIM_RX}
                ry={RIM_RY}
                fill="none"
                stroke="#a7f3d0"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeDasharray="130 1300"
                filter="url(#od-glow)"
                animate={{ strokeDashoffset: [0, -1430] }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                opacity="0.78"
              />
            )}

            {/* Dynamic color-matched circuit wires rising cleanly from rim up to each card's bottom edge */}
            {CONNECTOR_SLOTS.filter((s) => Math.abs(s.angle) <= maxVisibleAngle).map((slot) => {
              const slotTool = tools[(activeIndex + slot.slotSteps + total) % total];
              const wireColor = slotTool ? getToolTraceColor(slotTool) : "#34d399";
              return (
                <g key={slot.slotSteps}>
                  <path
                    d={slot.path}
                    fill="none"
                    stroke={wireColor}
                    strokeWidth="2"
                    strokeOpacity="0.88"
                    strokeLinejoin="round"
                    filter="url(#od-glow)"
                  />
                  <circle cx={slot.rimX} cy={slot.rimY} r="3.6" fill={wireColor} />
                </g>
              );
            })}

            {/* Light ray linking rotary knob straight back to pedestal */}
            <line
              x1={CX}
              y1="252"
              x2={CX}
              y2="286"
              stroke="#a7f3d0"
              strokeOpacity="0.55"
              strokeWidth="1.2"
            />
            <circle cx={CX} cy="272" r="2.4" fill="#6ee7b7" filter="url(#od-glow)" />

            {/* Pedestal Ambient Glow */}
            <ellipse cx={CX} cy="226" rx="140" ry="40" fill="url(#od-ped-aura)" />

            {/* 3D Cylindrical Docking Pedestal */}
            <g>
              <ellipse cx={CX} cy="240" rx="86" ry="25" className="tg-od-ped-shadow" />
              <ellipse
                cx={CX}
                cy="240"
                rx="86"
                ry="25"
                fill="none"
                stroke="#34d399"
                strokeOpacity="0.5"
                strokeWidth="1.4"
              />
              <path
                d="M 524 216 L 524 236 A 76 22 0 0 0 676 236 L 676 216 Z"
                fill="url(#od-ped-body)"
                stroke="#6ee7b7"
                strokeOpacity="0.35"
                strokeWidth="1"
              />
              {/* Front glowing LED pill on cylinder rim */}
              <rect
                x={CX - 10}
                y="248"
                width="20"
                height="4"
                rx="2"
                fill="#a7f3d0"
                filter="url(#od-glow)"
              />
              <ellipse
                cx={CX}
                cy="216"
                rx="76"
                ry="22"
                className="tg-od-ped-top"
                stroke="#6ee7b7"
                strokeOpacity="0.78"
                strokeWidth="1.5"
              />
              {/* Luminous top energy pad */}
              <ellipse
                cx={CX}
                cy="214"
                rx="62"
                ry="18"
                fill="url(#od-pad)"
                filter="url(#od-glow)"
              />
              {!prefersReducedMotion && (
                <motion.ellipse
                  cx={CX}
                  cy="214"
                  rx="62"
                  ry="18"
                  fill="none"
                  stroke="#a7f3d0"
                  strokeWidth="1.5"
                  initial={{ opacity: 0.65 }}
                  animate={{ opacity: [0.65, 0, 0.65], rx: [62, 84, 62], ry: [18, 25, 18] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: "easeOut" }}
                />
              )}
              <ellipse cx={CX} cy="212" rx="38" ry="10" fill="#ffffff" opacity="0.78" />
            </g>

            {/* Volumetric Holographic Beam rising up to docked center card */}
            <motion.polygon
              points="518,144 682,144 660,214 540,214"
              fill="url(#od-beam)"
              animate={prefersReducedMotion ? undefined : { opacity: [0.76, 1, 0.76] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
            <line
              x1="540"
              y1="214"
              x2="518"
              y2="144"
              stroke="#6ee7b7"
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
            <line
              x1="660"
              y1="214"
              x2="682"
              y2="144"
              stroke="#6ee7b7"
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
          </svg>

          {/* LAYER 2 (z-20): Flat stacking context with per-card perspective */}
          <div className="pointer-events-none absolute inset-0 z-20">
            {tools.map((tool, index) => (
              <OrbitalCard
                key={tool.id}
                tool={tool}
                icon={getToolIcon(tool)}
                index={index}
                smoothAngle={smoothAngle}
                isActive={index === activeIndex}
                maxVisibleAngle={maxVisibleAngle}
                onSelect={rotateToIndex}
                onLaunch={openTool}
              />
            ))}
          </div>

          {/* LAYER 3 (z-30): Interactive 3D Knurled Rotary Knob (inside deck ring) */}
          <div className="absolute left-1/2 top-[270px] z-30 flex -translate-x-1/2 items-center gap-3">
            {/* Prev rounded-square glass button */}
            <button
              type="button"
              data-no-drag="true"
              onClick={() => rotateBySteps(-1)}
              aria-label="Rotate dial counter-clockwise"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300/90 bg-white/92 text-slate-600 shadow-md backdrop-blur-md transition-all hover:border-emerald-500/75 hover:text-emerald-600 active:scale-95 dark:border-white/[0.18] dark:bg-[#0c2124]/92 dark:text-slate-200 dark:hover:border-emerald-400/75 dark:hover:text-emerald-300"
            >
              <RotateCcw className="h-4 w-4" />
            </button>

            {/* Knob + tight curved direction arrows */}
            <div className="relative mx-2 flex items-center justify-center">
              <svg
                viewBox="0 0 116 64"
                width="116"
                height="64"
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 overflow-visible"
              >
                <g
                  fill="none"
                  stroke="#a7f3d0"
                  strokeOpacity="0.65"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                >
                  <path d="M 14 14 A 24 22 0 0 0 14 48" />
                  <polyline points="10,43 14,49 18,43" />
                  <path d="M 102 14 A 24 22 0 0 1 102 48" />
                  <polyline points="98,43 102,49 106,43" />
                </g>
              </svg>

              <button
                type="button"
                onClick={() => {
                  if (didDragRef.current) {
                    didDragRef.current = false;
                    return;
                  }
                  rotateBySteps(1);
                }}
                aria-label="Rotate orbital dial"
                title="Drag left or right to orbit tools"
                className="relative h-[54px] w-[82px] cursor-grab focus-visible:outline-emerald-400 active:cursor-grabbing"
              >
                <svg viewBox="0 0 96 64" width="82" height="54" className="overflow-visible">
                  <defs>
                    <linearGradient id="od-knob-side" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#132225" />
                      <stop offset="28%" stopColor="#496467" />
                      <stop offset="50%" stopColor="#7a989b" />
                      <stop offset="72%" stopColor="#3c5457" />
                      <stop offset="100%" stopColor="#0f1d20" />
                    </linearGradient>
                    <radialGradient id="od-knob-top" cx="44%" cy="34%" r="62%">
                      <stop offset="0%" stopColor="#94b0b2" />
                      <stop offset="56%" stopColor="#314649" />
                      <stop offset="100%" stopColor="#101f22" />
                    </radialGradient>
                  </defs>

                  <ellipse cx="48" cy="49" rx="41" ry="13" className="tg-od-knob-shadow" />
                  <path
                    d="M 12 24 L 12 43 A 36 14 0 0 0 84 43 L 84 24 Z"
                    fill="url(#od-knob-side)"
                    stroke="#94a3b8"
                    strokeOpacity="0.3"
                    strokeWidth="0.8"
                  />

                  <g opacity="0.58">
                    {KNOB_RIDGES.map((baseDeg) => {
                      const wrapped = (((baseDeg + knobAngle) % 360) + 360) % 360;
                      const phase = wrapped * (Math.PI / 180);
                      const sin = Math.sin(phase);
                      if (sin < -0.1) return null;
                      const x = 48 + Math.cos(phase) * 35;
                      const yOff = Math.sin(phase) * 13.5;
                      return (
                        <line
                          key={baseDeg}
                          x1={x.toFixed(1)}
                          y1={(24 + yOff).toFixed(1)}
                          x2={x.toFixed(1)}
                          y2={(43 + yOff).toFixed(1)}
                          stroke="#e2f7f2"
                          strokeOpacity={(0.12 + sin * 0.45).toFixed(2)}
                          strokeWidth="1.2"
                        />
                      );
                    })}
                  </g>

                  <ellipse
                    cx="48"
                    cy="24"
                    rx="36"
                    ry="14"
                    fill="url(#od-knob-top)"
                    stroke="#a7f3d0"
                    strokeOpacity="0.45"
                    strokeWidth="1.1"
                  />
                  <ellipse
                    cx="48"
                    cy="23"
                    rx="27"
                    ry="9.5"
                    fill="none"
                    stroke="#ffffff"
                    strokeOpacity="0.2"
                    strokeWidth="0.9"
                  />

                  {(() => {
                    const rad = ((knobAngle - 90) * Math.PI) / 180;
                    const mx = 48 + Math.cos(rad) * 20;
                    const my = 23 + Math.sin(rad) * 7;
                    return (
                      <circle
                        cx={mx.toFixed(1)}
                        cy={my.toFixed(1)}
                        r="3"
                        fill="#6ee7b7"
                        style={{ filter: "drop-shadow(0 0 4px rgba(52,211,153,0.95))" }}
                      />
                    );
                  })()}
                </svg>
              </button>
            </div>

            {/* Next rounded-square glass button */}
            <button
              type="button"
              data-no-drag="true"
              onClick={() => rotateBySteps(1)}
              aria-label="Rotate dial clockwise"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300/90 bg-white/92 text-slate-600 shadow-md backdrop-blur-md transition-all hover:border-emerald-500/75 hover:text-emerald-600 active:scale-95 dark:border-white/[0.18] dark:bg-[#0c2124]/92 dark:text-slate-200 dark:hover:border-emerald-400/75 dark:hover:text-emerald-300"
            >
              <RotateCw className="h-4 w-4" />
            </button>
          </div>

          {/* Clean Caption positioned BELOW the outer glowing ring so the ring arc stays unbroken */}
          <p className="pointer-events-none absolute left-1/2 top-[362px] z-30 -translate-x-1/2 whitespace-nowrap font-mono text-[11px] font-medium tracking-[0.04em] text-slate-600 dark:text-slate-300">
            Rotate Dial to Swap Tools
          </p>
        </div>
      </div>
    </section>
  );
}
