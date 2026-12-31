"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FileCode2,
  Plus,
  Sparkles,
  Wrench,
} from "lucide-react";
import { blogArticles } from "@/lib/blog-data";
import { navigate } from "@/lib/routes";
import { useStore } from "@/lib/store";

const ROADMAP_ITEMS = [
  {
    status: "Shipped",
    title: "All-Tools Aurora Catalog & 20/page Pagination",
    tone: "emerald",
    icon: CheckCircle2,
  },
  {
    status: "In Progress",
    title: "JSON Diff & Batch PDF Optimization Suite",
    tone: "amber",
    icon: Wrench,
  },
  {
    status: "Planned",
    title: "SVG Optimizer & Offline PWA Workspace",
    tone: "sky",
    icon: Sparkles,
  },
];

export function GuidesAndRoadmap() {
  const { openBlog, openRequestToolModal } = useStore();
  const prefersReducedMotion = useReducedMotion();

  const leadGuide = blogArticles[0];
  const secondaryGuides = blogArticles.slice(1, 3);

  return (
    <section className="tg-gr-section relative mx-auto w-full px-4 py-12 sm:px-6 lg:px-8">
      <style>{`
        .tg-gr-section {
          max-width: 1180px;
        }
        .tg-gr-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 18px;
        }
        @media (min-width: 900px) {
          .tg-gr-grid {
            grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
          }
        }
        .tg-gr-panel {
          display: flex;
          flex-direction: column;
          border-radius: 20px;
          padding: 22px;
          background: rgba(255,255,255,0.94);
          border: 1px solid rgba(203,213,225,0.88);
          box-shadow: 0 12px 32px -20px rgba(15,23,42,0.16);
        }
        .dark .tg-gr-panel {
          background: linear-gradient(180deg, rgba(11,24,22,0.92) 0%, rgba(7,15,17,0.96) 100%);
          border: 1px solid rgba(110,231,183,0.14);
          box-shadow: 0 20px 46px -22px rgba(0,0,0,0.86), inset 0 1px 0 rgba(236,253,245,0.06);
        }
        .tg-gr-subcard {
          border-radius: 14px;
          padding: 14px;
          background: #f8fafc;
          border: 1px solid rgba(203,213,225,0.8);
          transition: border-color 0.2s, transform 0.2s;
        }
        .tg-gr-subcard:hover {
          border-color: rgba(16,185,129,0.52);
          transform: translateY(-2px);
        }
        .dark .tg-gr-subcard {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(110,231,183,0.14);
        }
        .dark .tg-gr-subcard:hover {
          border-color: rgba(52,211,153,0.45);
          background: rgba(16,185,129,0.08);
        }
        .tg-gr-sec-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 12px;
        }
        @media (min-width: 600px) {
          .tg-gr-sec-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        .tg-gr-pill {
          display: inline-flex;
          align-items: center;
          border-radius: 9999px;
          padding: 4px 12px;
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
          font-size: 10.5px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #047857;
          background: #ecfdf5;
          border: 1px solid rgba(52, 211, 153, 0.55);
        }
        .dark .tg-gr-pill {
          color: #6ee7b7;
          background: rgba(16, 185, 129, 0.12);
          border: 1px solid rgba(52, 211, 153, 0.28);
        }
        .tg-gr-roadmap-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          border-radius: 12px;
          padding: 10px 14px;
          background: #f8fafc;
          border: 1px solid rgba(203, 213, 225, 0.8);
        }
        .dark .tg-gr-roadmap-item {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(110, 231, 183, 0.12);
        }
        .dark .tg-gr-cta {
          box-shadow: 0 0 22px -4px rgba(52,211,153,0.7), inset 0 1px 0 rgba(236,253,245,0.4);
        }
      `}</style>

      <div className="mb-7 text-center">
        <span className="tg-gr-pill">
          What&apos;s New
        </span>
        <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          Latest Guides &amp; Live Roadmap
        </h2>
        <p className="mx-auto mt-1.5 max-w-lg text-sm text-slate-600 dark:text-slate-300/75">
          Explore practical user tutorials and see what the community is building next.
        </p>
      </div>

      <div className="tg-gr-grid">
        {/* LEFT: Featured Browser Guides */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.42 }}
          className="tg-gr-panel"
        >
          <div className="mb-4 flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Featured Browser Guides
            </h3>
            <button
              type="button"
              onClick={() => navigate("/blog")}
              className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:underline dark:text-emerald-300"
            >
              View all guides
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {leadGuide && (
            <button
              type="button"
              onClick={() => openBlog(leadGuide.id)}
              className="tg-gr-subcard group flex items-center gap-4 text-left"
            >
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-emerald-400/35 bg-gradient-to-br from-emerald-500/20 to-teal-900/40 text-emerald-700 dark:text-emerald-300">
                <FileCode2 className="h-7 w-7" />
              </span>
              <div className="min-w-0 flex-1">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                  {leadGuide.category}
                </span>
                <p className="mt-0.5 text-sm font-bold leading-snug text-slate-900 group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-300">
                  {leadGuide.title}
                </p>
                <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                  <Clock className="h-3 w-3" />
                  {leadGuide.readTime} min read
                </p>
              </div>
            </button>
          )}

          <div className="tg-gr-sec-grid mt-3">
            {secondaryGuides.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => openBlog(g.id)}
                className="tg-gr-subcard group flex flex-col justify-between text-left"
              >
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                    {g.category}
                  </span>
                  <p className="mt-1 text-xs font-bold leading-snug text-slate-900 group-hover:text-emerald-700 sm:text-[13px] dark:text-white dark:group-hover:text-emerald-300">
                    {g.title}
                  </p>
                </div>
                <p className="mt-2 inline-flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                  <Clock className="h-3 w-3" />
                  {g.readTime} min read
                </p>
              </button>
            ))}
          </div>
        </motion.div>

        {/* RIGHT: Live Roadmap Pulse */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.42, delay: 0.08 }}
          className="tg-gr-panel"
        >
          <div className="mb-4 flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Live Roadmap Pulse
            </h3>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold text-emerald-700 dark:text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
              Active Build
            </span>
          </div>

          <div className="space-y-2.5">
            {ROADMAP_ITEMS.map((item) => {
              const Icon = item.icon;
              const colorClass =
                item.tone === "emerald"
                  ? "text-emerald-600 dark:text-emerald-300"
                  : item.tone === "amber"
                    ? "text-amber-600 dark:text-amber-300"
                    : "text-sky-600 dark:text-sky-300";
              return (
                <div
                  key={item.title}
                  className="tg-gr-roadmap-item"
                >
                  <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${colorClass}`} />
                  <div className="min-w-0">
                    <span className={`text-[11px] font-bold uppercase tracking-wider ${colorClass}`}>
                      {item.status}:
                    </span>{" "}
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
                      {item.title}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-auto pt-5 text-center">
            <p className="mb-2.5 text-xs font-medium text-slate-500 dark:text-slate-400">
              Missing a utility you use often?
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={openRequestToolModal}
                className="tg-gr-cta inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 text-xs font-bold text-white transition-all hover:bg-emerald-500 active:scale-[0.985] dark:bg-emerald-400 dark:text-[#04211a] dark:hover:bg-emerald-300"
              >
                <Plus className="h-4 w-4" />
                Request a Tool
              </button>
              <button
                type="button"
                onClick={() => navigate("/stats")}
                className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 transition-colors hover:border-emerald-400 hover:text-emerald-700 dark:border-white/[0.12] dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-emerald-400/50 dark:hover:text-emerald-200"
              >
                Stats ↗
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
