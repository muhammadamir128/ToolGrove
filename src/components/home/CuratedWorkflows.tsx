"use client";

import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Calculator, FileText, Terminal } from "lucide-react";
import { useStore } from "@/lib/store";
import { allTools } from "@/lib/tools-data";

interface WorkflowBundle {
  id: string;
  title: string;
  description: string;
  categoryId: string;
  icon: React.ComponentType<{ className?: string }>;
  toolSpecs: Array<{ label: string; toolType: string; categoryId: string }>;
}

const BUNDLES: WorkflowBundle[] = [
  {
    id: "pdf-suite",
    title: "PDF Power Suite",
    description: "Merge, split, rotate, watermark, and convert images into clean PDFs locally.",
    categoryId: "pdf-tools",
    icon: FileText,
    toolSpecs: [
      { label: "PDF Merger", toolType: "pdf-merger", categoryId: "pdf-tools" },
      { label: "PDF Splitter", toolType: "pdf-splitter", categoryId: "pdf-tools" },
      { label: "PDF Rotator", toolType: "pdf-rotator", categoryId: "pdf-tools" },
      { label: "PDF Watermark", toolType: "pdf-watermark", categoryId: "pdf-tools" },
      { label: "Image to PDF", toolType: "image-to-pdf", categoryId: "pdf-tools" },
    ],
  },
  {
    id: "dev-kit",
    title: "Developer Daily Kit",
    description: "Format, encode, hash, decode tokens, and debug regex without leaving the tab.",
    categoryId: "developer-tools",
    icon: Terminal,
    toolSpecs: [
      { label: "JSON Formatter", toolType: "json-formatter", categoryId: "developer-tools" },
      { label: "Base64 Converter", toolType: "base64-converter", categoryId: "converters" },
      { label: "MD5 Hash", toolType: "hash-generator", categoryId: "developer-tools" },
      { label: "JWT Decoder", toolType: "jwt-decoder", categoryId: "developer-tools" },
      { label: "Regex Tester", toolType: "regex-tester", categoryId: "developer-tools" },
    ],
  },
  {
    id: "finance-pack",
    title: "Finance & EMI Pack",
    description: "Calculate monthly loan EMIs, compound growth, discounts, and percentages fast.",
    categoryId: "calculators",
    icon: Calculator,
    toolSpecs: [
      { label: "EMI Calculator", toolType: "emi-calculator", categoryId: "calculators" },
      { label: "Compound Interest", toolType: "compound-interest", categoryId: "calculators" },
      { label: "Percentage Calc", toolType: "percentage-calculator", categoryId: "calculators" },
      { label: "Discount Calc", toolType: "discount-calculator", categoryId: "calculators" },
    ],
  },
];

export function CuratedWorkflows() {
  const { openTool, openCategory } = useStore();
  const prefersReducedMotion = useReducedMotion();

  const resolvedBundles = useMemo(
    () =>
      BUNDLES.map((bundle) => ({
        ...bundle,
        tools: bundle.toolSpecs.flatMap((spec) => {
          const found =
            allTools.find(
              (t) => t.toolType === spec.toolType && t.categoryId === spec.categoryId
            ) ?? allTools.find((t) => t.toolType === spec.toolType);
          return found ? [{ label: spec.label, id: found.id }] : [];
        }),
      })),
    []
  );

  return (
    <section className="tg-wf-section relative mx-auto w-full px-4 py-12 sm:px-6 lg:px-8">
      <style>{`
        .tg-wf-section {
          max-width: 1180px;
        }
        .tg-wf-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 18px;
        }
        @media (min-width: 768px) {
          .tg-wf-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }
        .tg-wf-card {
          display: flex;
          flex-direction: column;
          border-radius: 20px;
          padding: 22px;
          background: rgba(255,255,255,0.94);
          border: 1px solid rgba(203,213,225,0.88);
          box-shadow: 0 12px 32px -20px rgba(15,23,42,0.16);
          transition: border-color 0.22s, box-shadow 0.22s;
        }
        .tg-wf-card:hover {
          border-color: rgba(16,185,129,0.52);
          box-shadow: 0 18px 38px -20px rgba(16,185,129,0.24);
        }
        .dark .tg-wf-card {
          background: linear-gradient(180deg, rgba(11,25,22,0.92) 0%, rgba(7,15,17,0.96) 100%);
          border: 1px solid rgba(110,231,183,0.14);
          box-shadow: 0 20px 44px -22px rgba(0,0,0,0.86), inset 0 1px 0 rgba(236,253,245,0.06);
        }
        .dark .tg-wf-card:hover {
          border-color: rgba(52,211,153,0.45);
          box-shadow: 0 22px 48px -20px rgba(0,0,0,0.88), 0 0 28px -12px rgba(16,185,129,0.38);
        }
        .tg-wf-chip {
          border-radius: 8px;
          padding: 4px 10px;
          font-size: 11px;
          font-weight: 600;
          color: #065f46;
          background: rgba(16,185,129,0.08);
          border: 1px solid rgba(16,185,129,0.25);
          transition: background 0.18s, border-color 0.18s;
        }
        .tg-wf-chip:hover {
          background: rgba(16,185,129,0.16);
          border-color: rgba(16,185,129,0.5);
        }
        .dark .tg-wf-chip {
          color: #d1fae5;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(110,231,183,0.18);
        }
        .dark .tg-wf-chip:hover {
          background: rgba(16,185,129,0.16);
          border-color: rgba(110,231,183,0.48);
          color: #ecfdf5;
        }
        .tg-wf-pill {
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
        .dark .tg-wf-pill {
          color: #6ee7b7;
          background: rgba(16, 185, 129, 0.12);
          border: 1px solid rgba(52, 211, 153, 0.28);
        }
        .tg-wf-foot {
          margin-top: auto;
          padding-top: 20px;
        }
        .dark .tg-wf-btn {
          box-shadow: 0 0 20px -6px rgba(52,211,153,0.65);
        }
      `}</style>

      <div className="mb-7 text-center">
        <span className="tg-wf-pill">
          Workflows &amp; Bundles
        </span>
        <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          Curated Tool Workflows
        </h2>
        <p className="mx-auto mt-1.5 max-w-lg text-sm text-slate-600 dark:text-slate-300/75">
          Chain multiple tools together for your daily tasks with one-click multi-tool sets.
        </p>
      </div>

      <div className="tg-wf-grid">
        {resolvedBundles.map((bundle, idx) => {
          const Icon = bundle.icon;
          return (
            <motion.div
              key={bundle.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              className="tg-wf-card"
            >
              <div className="mb-4 flex items-center justify-between gap-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-300/60 bg-emerald-50 text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-500/14 dark:text-emerald-300">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-slate-600 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-slate-300">
                  {bundle.tools.length} Tools
                </span>
              </div>

              <h3 className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
                {bundle.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {bundle.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {bundle.tools.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => openTool(t.id)}
                    className="tg-wf-chip"
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <div className="tg-wf-foot">
                <button
                  type="button"
                  onClick={() => openCategory(bundle.categoryId)}
                  className="tg-wf-btn group inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-600 text-xs font-bold text-white transition-all hover:bg-emerald-500 active:scale-[0.985] dark:bg-emerald-400 dark:text-[#04211a] dark:hover:bg-emerald-300"
                >
                  <span>Launch Workflow</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
