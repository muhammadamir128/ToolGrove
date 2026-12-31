"use client";

import { Fragment } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Cpu, Download, FolderSearch } from "lucide-react";
import { totalToolCount } from "@/lib/tools-data";

export function PrivacyPipeline() {
  const prefersReducedMotion = useReducedMotion();

  const steps = [
    {
      num: "01",
      title: `Choose from ${totalToolCount} Tools`,
      desc: "Select any calculator, converter, PDF, or developer utility from our clean directory.",
      icon: FolderSearch,
      highlight: false,
    },
    {
      num: "02",
      title: "100% Local Browser Compute",
      desc: "Execution happens entirely inside your browser sandbox via JavaScript & WebAssembly. Zero server uploads.",
      icon: Cpu,
      highlight: true,
    },
    {
      num: "03",
      title: "Instant Copy or Download",
      desc: "Instantly download generated files or copy results to your clipboard with zero delay or storage.",
      icon: Download,
      highlight: false,
    },
  ];

  return (
    <section className="tg-pp-section relative mx-auto w-full px-4 py-12 sm:px-6 lg:px-8">
      <style>{`
        .tg-pp-section {
          max-width: 1180px;
        }
        .tg-pp-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 12px;
          align-items: stretch;
        }
        @media (min-width: 900px) {
          .tg-pp-grid {
            grid-template-columns: minmax(0, 1fr) 56px minmax(0, 1.08fr) 56px minmax(0, 1fr);
            gap: 0;
          }
        }
        .tg-pp-card {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          border-radius: 20px;
          padding: 26px 22px;
          background: rgba(255,255,255,0.92);
          border: 1px solid rgba(203,213,225,0.88);
          box-shadow: 0 14px 32px -20px rgba(15,23,42,0.16);
        }
        .dark .tg-pp-card {
          background: linear-gradient(180deg, rgba(11,24,22,0.88) 0%, rgba(7,15,17,0.96) 100%);
          border: 1px solid rgba(110,231,183,0.14);
          box-shadow: 0 20px 46px -22px rgba(0,0,0,0.86);
        }
        .tg-pp-card-active {
          border-color: rgba(16,185,129,0.62);
          background: linear-gradient(180deg, #ecfdf5 0%, #ffffff 100%);
          box-shadow: 0 20px 42px -20px rgba(16,185,129,0.32);
        }
        .dark .tg-pp-card-active {
          background: linear-gradient(180deg, rgba(14,56,45,0.68) 0%, rgba(8,22,19,0.96) 100%);
          border: 1px solid rgba(52,211,153,0.62);
          box-shadow: 0 24px 52px -20px rgba(0,0,0,0.88), 0 0 36px -12px rgba(16,185,129,0.52), inset 0 1px 0 rgba(236,253,245,0.16);
        }
        .tg-pp-pill {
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
        .dark .tg-pp-pill {
          color: #6ee7b7;
          background: rgba(16, 185, 129, 0.12);
          border: 1px solid rgba(52, 211, 153, 0.28);
        }
        .tg-pp-conn-wrap {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          height: 36px;
        }
        .tg-pp-conn-h {
          display: none;
          align-items: center;
          width: 100%;
          position: relative;
        }
        .tg-pp-conn-v {
          display: flex;
          flex-direction: column;
          align-items: center;
          height: 100%;
          width: 12px;
        }
        @media (min-width: 900px) {
          .tg-pp-conn-wrap {
            height: auto;
          }
          .tg-pp-conn-h {
            display: flex;
          }
          .tg-pp-conn-v {
            display: none;
          }
        }
        .tg-pp-icon {
          display: flex;
          height: 68px;
          width: 68px;
          align-items: center;
          justify-content: center;
          border-radius: 18px;
          background: linear-gradient(145deg, #ecfdf5 0%, #a7f3d0 100%);
          border: 1px solid rgba(16,185,129,0.38);
          color: #047857;
          box-shadow: 0 12px 26px -10px rgba(16,185,129,0.42);
        }
        .dark .tg-pp-icon {
          background: linear-gradient(145deg, rgba(52,211,153,0.28) 0%, rgba(6,78,59,0.52) 100%);
          border: 1px solid rgba(110,231,183,0.42);
          color: #a7f3d0;
          box-shadow: 0 0 28px -6px rgba(52,211,153,0.62), inset 0 1px 0 rgba(236,253,245,0.28);
        }
      `}</style>

      <div className="mb-7 text-center">
        <span className="tg-pp-pill">
          How It Works
        </span>
        <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          Zero-Upload Privacy Pipeline
        </h2>
        <p className="mx-auto mt-1.5 max-w-lg text-sm text-slate-600 dark:text-slate-300/75">
          Your data never leaves your device. 100% private, local browser execution.
        </p>
      </div>

      <div className="tg-pp-grid">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          return (
            <Fragment key={step.num}>
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, delay: idx * 0.1 }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className={`tg-pp-card ${step.highlight ? "tg-pp-card-active" : ""}`}
              >
                <span className="absolute left-4 top-3.5 font-mono text-xs font-extrabold text-emerald-600/80 dark:text-emerald-400/80">
                  {step.num}
                </span>

                <motion.span
                  animate={
                    prefersReducedMotion ? undefined : { y: [0, step.highlight ? -6 : -4, 0] }
                  }
                  transition={{
                    duration: 3.8 + idx * 0.4,
                    delay: idx * 0.25,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="tg-pp-icon mt-2"
                >
                  <Icon className="h-8 w-8" />
                </motion.span>

                <h3 className="mt-5 text-base font-extrabold tracking-tight text-slate-900 dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-xs text-xs leading-relaxed text-slate-600 dark:text-slate-300/78">
                  {step.desc}
                </p>

                {step.highlight && (
                  <span className="mt-4 inline-flex items-center gap-1 rounded-full border border-emerald-400/50 bg-emerald-500/15 px-3 py-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                    <Check className="h-3 w-3" />
                    100% Client-Side
                  </span>
                )}
              </motion.div>

              {idx < steps.length - 1 && (
                <div aria-hidden className="tg-pp-conn-wrap">
                  <div className="tg-pp-conn-h">
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.7)] dark:bg-emerald-400 dark:shadow-[0_0_10px_rgba(52,211,153,0.9)]" />
                    <div className="relative h-[2px] flex-1 overflow-hidden bg-emerald-500/45">
                      {!prefersReducedMotion && (
                        <motion.span
                          animate={{ x: ["-100%", "200%"] }}
                          transition={{
                            duration: 2.1,
                            delay: idx * 0.65,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                          className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-emerald-200 to-transparent"
                        />
                      )}
                    </div>
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.7)] dark:bg-emerald-400 dark:shadow-[0_0_10px_rgba(52,211,153,0.9)]" />
                  </div>
                  <div className="tg-pp-conn-v">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                    <span className="w-[2px] flex-1 bg-emerald-500/45" />
                    <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                  </div>
                </div>
              )}
            </Fragment>
          );
        })}
      </div>
    </section>
  );
}
