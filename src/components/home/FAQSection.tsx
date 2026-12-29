"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  HelpCircle,
  Lightbulb,
  MessageSquare,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "Are all ToolsGrove tools really free?",
    answer:
      "Yes! Every single tool on ToolsGrove is 100% free to use. There are no hidden fees, no premium tiers, and no signup required. We believe essential utilities should be accessible to everyone.",
  },
  {
    question: "Do I need to create an account to use the tools?",
    answer:
      "No account needed. Simply visit any tool page and start using it immediately. Your favorites and recently-used tools are saved locally in your browser, so you don't even need an account for personalization.",
  },
  {
    question: "Are my files and data secure?",
    answer:
      "Tools process your input in your browser, so the text and files you put into them are not uploaded. Only what you choose to submit is stored on our servers: your account, synced favorites, reviews, contact messages and tool requests.",
  },
  {
    question: "Can I use these tools on mobile?",
    answer:
      "Absolutely. ToolsGrove is fully responsive and works on all modern browsers across desktop, tablet, and mobile devices. The interface adapts to your screen size for optimal usability.",
  },
  {
    question: "How often are new tools added?",
    answer:
      "The catalogue grows as new tools are finished and tested. Requests from visitors help decide what comes next.",
  },
  {
    question: "Can I use these tools offline?",
    answer:
      "ToolsGrove requires an internet connection to load initially, but once a tool page is loaded, most tools work entirely in your browser without needing a connection.",
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { openContact, openRequestToolModal } = useStore();

  return (
    <section
      id="faq-section"
      className="relative overflow-hidden bg-gradient-to-b from-emerald-50/35 to-white py-14 dark:from-[#060d12] dark:to-[#071018] sm:py-18"
    >
      <div className="mx-auto w-full max-w-[1720px] px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Header */}
        <div className="mb-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-300"
          >
            <HelpCircle className="h-3.5 w-3.5" />
            FAQ
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl"
          >
            Frequently Asked Questions
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.14 }}
            className="mx-auto mt-2.5 max-w-xl text-sm text-slate-600 dark:text-slate-400 sm:text-base"
          >
            Everything you need to know about ToolsGrove
          </motion.p>
        </div>

        {/* Balanced 2-column layout */}
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* FAQ accordion */}
          <div className="space-y-3 lg:col-span-8">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <motion.div
                  key={faq.question}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.28, delay: idx * 0.04 }}
                  className={cn(
                    "overflow-hidden rounded-xl border bg-white transition-all dark:bg-[#0d1822]",
                    isOpen
                      ? "border-emerald-400/80 shadow-[0_8px_24px_-12px_rgba(16,185,129,0.22)] dark:border-emerald-500/45"
                      : "border-slate-200/90 hover:border-slate-300 dark:border-white/[0.08] dark:hover:border-white/[0.15]"
                  )}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-sm font-semibold text-slate-900 sm:text-[15px] dark:text-white">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 dark:text-slate-500",
                        isOpen && "rotate-180 text-emerald-600 dark:text-emerald-400"
                      )}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-slate-100 px-5 pb-4 pt-3 text-sm leading-relaxed text-slate-600 dark:border-white/[0.06] dark:text-slate-400">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          {/* Stacked sidebar cards */}
          <div className="space-y-4 lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-white/[0.08] dark:bg-[#0d1822]"
            >
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/12 dark:text-emerald-400">
                <MessageSquare className="h-4 w-4" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Still have questions?
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-[13px] dark:text-slate-400">
                Get in touch with our team and we&apos;ll help you out.
              </p>
              <Button
                type="button"
                onClick={openContact}
                className="mt-4 h-9 rounded-lg bg-emerald-600 px-4 text-xs font-semibold text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
              >
                Contact Support
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-white/[0.08] dark:bg-[#0d1822]"
            >
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-500/12 dark:text-amber-400">
                <Lightbulb className="h-4 w-4" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Request a Tool
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-[13px] dark:text-slate-400">
                Missing a tool? Tell us what you need and we&apos;ll build it.
              </p>
              <Button
                type="button"
                onClick={openRequestToolModal}
                className="group mt-4 h-9 gap-1.5 rounded-lg bg-emerald-600 px-4 text-xs font-semibold text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
              >
                Suggest a Tool
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
