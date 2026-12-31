"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Home, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { categoryPath } from "@/lib/routes";
import { categories } from "@/lib/tools-data";

const PILL_ACCENTS: Record<string, { darkBg: string; darkBorder: string; darkText: string; lightBg: string; lightBorder: string; lightText: string }> = {
  emerald: {
    darkBg: "rgba(16,185,129,0.14)",
    darkBorder: "rgba(52,211,153,0.42)",
    darkText: "#6ee7b7",
    lightBg: "rgba(236,253,245,0.95)",
    lightBorder: "rgba(16,185,129,0.38)",
    lightText: "#047857",
  },
  rose: {
    darkBg: "rgba(244,63,94,0.14)",
    darkBorder: "rgba(251,113,133,0.42)",
    darkText: "#fda4af",
    lightBg: "rgba(255,241,242,0.95)",
    lightBorder: "rgba(244,63,94,0.35)",
    lightText: "#be123c",
  },
  teal: {
    darkBg: "rgba(20,184,166,0.14)",
    darkBorder: "rgba(45,212,191,0.42)",
    darkText: "#5eead4",
    lightBg: "rgba(240,253,250,0.95)",
    lightBorder: "rgba(20,184,166,0.38)",
    lightText: "#0f766e",
  },
  sky: {
    darkBg: "rgba(14,165,233,0.14)",
    darkBorder: "rgba(56,189,248,0.42)",
    darkText: "#7dd3fc",
    lightBg: "rgba(240,249,255,0.95)",
    lightBorder: "rgba(14,165,233,0.35)",
    lightText: "#0369a1",
  },
  amber: {
    darkBg: "rgba(245,158,11,0.14)",
    darkBorder: "rgba(251,191,36,0.4)",
    darkText: "#fcd34d",
    lightBg: "rgba(255,251,235,0.95)",
    lightBorder: "rgba(245,158,11,0.38)",
    lightText: "#b45309",
  },
  indigo: {
    darkBg: "rgba(99,102,241,0.16)",
    darkBorder: "rgba(129,140,248,0.42)",
    darkText: "#c7d2fe",
    lightBg: "rgba(238,242,255,0.95)",
    lightBorder: "rgba(99,102,241,0.35)",
    lightText: "#4338ca",
  },
  orange: {
    darkBg: "rgba(249,115,22,0.14)",
    darkBorder: "rgba(251,146,60,0.42)",
    darkText: "#fdba74",
    lightBg: "rgba(255,247,237,0.95)",
    lightBorder: "rgba(249,115,22,0.35)",
    lightText: "#c2410c",
  },
  cyan: {
    darkBg: "rgba(6,182,212,0.14)",
    darkBorder: "rgba(34,211,238,0.42)",
    darkText: "#67e8f9",
    lightBg: "rgba(236,254,255,0.95)",
    lightBorder: "rgba(6,182,212,0.35)",
    lightText: "#0e7490",
  },
};

export default function NotFound() {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const recoveryCategories = categories.slice(0, 8);

  return (
    <div className="tg-404-page relative flex min-h-screen w-full items-center justify-center overflow-hidden px-4 py-14 sm:px-6 lg:px-8">
      <style>{`
        .tg-404-page {
          background:
            radial-gradient(ellipse 68% 55% at 28% 50%, rgba(16,185,129,0.12) 0%, transparent 72%),
            #f3faf7;
        }
        .dark .tg-404-page {
          background:
            radial-gradient(ellipse 56% 58% at 28% 50%, rgba(16,185,129,0.16) 0%, rgba(11,22,16,0.92) 38%, #060f0c 74%),
            #060f0c;
        }
        .tg-404-wrap {
          width: 100%;
          max-width: 1040px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 36px;
          align-items: center;
          position: relative;
          z-index: 10;
        }
        @media (min-width: 900px) {
          .tg-404-wrap {
            grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
            gap: 56px;
          }
        }
        .tg-404-compass-frame {
          width: 100%;
          max-width: 340px;
          aspect-ratio: 1 / 1;
          margin: 0 auto;
          border-radius: 36px;
          background: #0c1712;
          border: 1px solid rgba(16,185,129,0.3);
          box-shadow: 0 24px 56px -22px rgba(6,95,70,0.42);
          overflow: hidden;
        }
        .dark .tg-404-compass-frame {
          max-width: 390px;
          border-radius: 0;
          background: transparent;
          border: none;
          box-shadow: none;
          overflow: visible;
        }
        .dark .tg-404-compass-img {
          mask-image: radial-gradient(ellipse 48% 48% at 50% 50%, #000 66%, rgba(0,0,0,0.82) 80%, rgba(0,0,0,0.24) 92%, transparent 100%);
          -webkit-mask-image: radial-gradient(ellipse 48% 48% at 50% 50%, #000 66%, rgba(0,0,0,0.82) 80%, rgba(0,0,0,0.24) 92%, transparent 100%);
        }
        .tg-404-num {
          font-size: 76px;
          line-height: 0.96;
          font-weight: 800;
          letter-spacing: -0.04em;
          background: linear-gradient(180deg, #10b981 0%, #047857 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        .dark .tg-404-num {
          background: linear-gradient(180deg, #a7f3d0 0%, #34d399 48%, #059669 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          filter: drop-shadow(0 8px 28px rgba(16,185,129,0.34));
        }
        @media (min-width: 640px) {
          .tg-404-num { font-size: 98px; }
        }
        .dark .tg-404-primary {
          box-shadow: 0 0 26px -3px rgba(52,211,153,0.72), inset 0 1px 0 rgba(236,253,245,0.45);
        }
        .tg-404-secondary {
          background: rgba(255,255,255,0.92);
          border: 1px solid rgba(148,163,184,0.38);
          color: #0f172a;
        }
        .tg-404-secondary:hover {
          border-color: rgba(16,185,129,0.5);
          background: #ecfdf5;
        }
        .dark .tg-404-secondary {
          background: linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(10,22,20,0.88) 100%);
          border: 1px solid rgba(110,231,183,0.18);
          color: #e2e8f0;
        }
        .dark .tg-404-secondary:hover {
          border-color: rgba(52,211,153,0.5);
          background: linear-gradient(180deg, rgba(16,185,129,0.14) 0%, rgba(7,17,15,0.95) 100%);
        }
        .tg-404-pill {
          transition: transform 0.18s ease, box-shadow 0.2s ease, border-color 0.2s ease;
        }
        .tg-404-pill:hover {
          transform: translateY(-2px);
        }
        ${Object.entries(PILL_ACCENTS)
          .map(
            ([k, p]) => `
        .tg-404-pill-${k} {
          background: ${p.lightBg};
          border-color: ${p.lightBorder};
          color: ${p.lightText};
        }
        .dark .tg-404-pill-${k} {
          background: ${p.darkBg};
          border-color: ${p.darkBorder};
          color: ${p.darkText};
        }`
          )
          .join("\n")}
      `}</style>

      {/* Subtle atmospheric architectural grid */}
      <div
        aria-hidden
        className="bg-grid-pattern-sm pointer-events-none absolute inset-0 opacity-25 dark:opacity-[0.08]"
      />

      <div className="tg-404-wrap">
        {/* LEFT: Floating 3D Emerald Glass Compass */}
        <div className="relative flex items-center justify-center">
          <motion.div
            aria-hidden
            animate={prefersReducedMotion ? undefined : { opacity: [0.5, 0.9, 0.5], scale: [0.95, 1.05, 0.95] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
            style={{
              background:
                "radial-gradient(circle, rgba(52,211,153,0.34) 0%, rgba(16,185,129,0.12) 48%, transparent 74%)",
            }}
            className="pointer-events-none absolute h-[320px] w-[320px] rounded-full blur-2xl"
          />

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9, y: 12 }}
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, scale: 1, y: [0, -8, 0], rotate: [-1.2, 1.2, -1.2] }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0.3 }
                : {
                    opacity: { duration: 0.5 },
                    scale: { duration: 0.5 },
                    y: { duration: 5.4, repeat: Infinity, ease: "easeInOut" },
                    rotate: { duration: 7.2, repeat: Infinity, ease: "easeInOut" },
                  }
            }
            className="tg-404-compass-frame relative z-10 flex items-center justify-center"
          >
            <img
              src="/images/compass-404-3d.jpg"
              alt="Floating 3D frosted emerald glass compass"
              loading="eager"
              draggable={false}
              className="tg-404-compass-img h-full w-full scale-[1.06] object-contain"
            />
          </motion.div>
        </div>

        {/* RIGHT: 404 Headline + Recovery Buttons + Category Bento Pills */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="text-center md:text-left"
        >
          <h1 className="tg-404-num font-mono">404</h1>

          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Page Not Found
          </h2>

          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-600 md:mx-0 sm:text-[15px] dark:text-slate-300/80">
            Oops! The page you&apos;re looking for doesn&apos;t exist or has been moved.
            Don&apos;t worry, let&apos;s get you back on track.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 md:justify-start">
            <button
              type="button"
              onClick={() => router.push("/")}
              className="tg-404-primary inline-flex h-11 items-center gap-2 rounded-xl bg-emerald-600 px-5 text-sm font-bold text-white transition-all hover:bg-emerald-500 active:scale-95 dark:bg-emerald-400 dark:text-[#04211a] dark:hover:bg-emerald-300"
            >
              <Home className="h-4 w-4" />
              Back to Home
            </button>

            <button
              type="button"
              onClick={() => router.push("/search")}
              className="tg-404-secondary inline-flex h-11 items-center gap-2 rounded-xl px-5 text-sm font-semibold transition-all active:scale-95"
            >
              <Search className="h-4 w-4" />
              Search Tools
            </button>
          </div>

          <div className="mt-9">
            <p className="mb-3 text-xs font-medium text-slate-500 dark:text-slate-400">
              Or browse a category:
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 md:justify-start">
              {recoveryCategories.map((cat) => {
                const key = cat.accent in PILL_ACCENTS ? cat.accent : "emerald";
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => router.push(categoryPath(cat.id))}
                    className={`tg-404-pill tg-404-pill-${key} rounded-lg border px-3 py-1.5 text-xs font-semibold`}
                  >
                    {cat.name}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
