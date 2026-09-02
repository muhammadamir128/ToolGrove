"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown, HelpCircle, MessageCircleQuestion, Mail,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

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
    question: "Is my data safe? Do you store my information?",
    answer:
      "Your privacy is our top priority. All tool processing happens locally in your browser. We never upload, store, or transmit your data to our servers. What you type stays on your device.",
  },
  {
    question: "Do the tools work on mobile devices?",
    answer:
      "Absolutely. ToolsGrove is fully responsive and works on all modern browsers across desktop, tablet, and mobile devices. The interface adapts to your screen size for optimal usability.",
  },
  {
    question: "Can I use these tools offline?",
    answer:
      "ToolsGrove requires an internet connection to load initially, but once a tool page is loaded, most tools work entirely in your browser without needing a connection. Image tools, calculators, and text processors all run client-side.",
  },
  {
    question: "How often are new tools added?",
    answer:
      "We add new tools regularly. Check the 'New Tools' section on our homepage to see the latest additions. We also update existing tools based on user feedback and feature requests.",
  },
  {
    question: "Can I suggest a new tool or feature?",
    answer:
      "We'd love to hear from you! Use the Contact form in the footer or email us directly. We prioritize user-requested tools and implement the most popular suggestions.",
  },
  {
    question: "Do you offer an API for developers?",
    answer:
      "We're working on a developer API that will allow programmatic access to our tools. Sign up for our newsletter below to be notified when it launches. In the meantime, all tools are free to use via the website.",
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      toast.success("Thanks for subscribing! We'll keep you updated.");
      setEmail("");
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50/40 to-white py-16 dark:from-emerald-950/10 dark:to-slate-950 sm:py-20">
      <div className="mx-auto w-full max-w-[1720px] px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Header */}
        <div className="mb-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-400"
          >
            <HelpCircle className="h-3.5 w-3.5" />
            FAQ
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl"
          >
            Frequently Asked Questions
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-3 max-w-2xl text-slate-600 dark:text-slate-400"
          >
            Everything you need to know about ToolsGrove
          </motion.p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* FAQ accordion */}
          <div className="lg:col-span-2">
            <div className="space-y-3">
              {faqs.map((faq, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className={cn(
                    "overflow-hidden rounded-xl border bg-white transition-all dark:bg-slate-900",
                    openIndex === idx
                      ? "border-emerald-300 shadow-card dark:border-emerald-700"
                      : "border-slate-200 dark:border-slate-800"
                  )}
                >
                  <button
                    onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 p-4 text-left"
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={cn(
                          "flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg transition-colors",
                          openIndex === idx
                            ? "bg-gradient-to-br from-emerald-500 to-teal-500 text-white"
                            : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                        )}
                      >
                        <MessageCircleQuestion className="h-4 w-4" />
                      </span>
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {faq.question}
                      </span>
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 flex-shrink-0 text-slate-400 transition-transform duration-300",
                        openIndex === idx && "rotate-180 text-emerald-500"
                      )}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {openIndex === idx && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <p className="px-4 pb-4 pl-16 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Newsletter signup */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <div className="sticky top-28 overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-600 p-6 text-white shadow-xl">
              <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-white/10 blur-3xl" />
              <div className="relative">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
                  <Mail className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-xl font-bold">Stay Updated</h3>
                <p className="mb-4 text-sm text-emerald-50">
                  Get notified about new tools, features, and tips. No spam, unsubscribe anytime.
                </p>
                <form onSubmit={handleSubmit} className="space-y-3">
                  <Input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="border-white/30 bg-white/10 text-white placeholder:text-emerald-100 focus:border-white focus:ring-white/30"
                  />
                  <Button
                    type="submit"
                    className="w-full bg-white text-emerald-700 hover:bg-emerald-50 hover:text-emerald-800"
                  >
                    Subscribe
                  </Button>
                </form>
                <p className="mt-3 text-xs text-emerald-100">
                  Join 50,000+ developers, designers, and creators
                </p>
              </div>
            </div>

            {/* Contact card */}
            <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <h3 className="mb-1 font-bold text-slate-900 dark:text-white">
                Still have questions?
              </h3>
              <p className="mb-3 text-sm text-slate-600 dark:text-slate-400">
                Our team is here to help you.
              </p>
              <Button
                variant="outline"
                className="w-full border-emerald-200 text-emerald-700 hover:bg-emerald-50 dark:border-emerald-800 dark:text-emerald-400 dark:hover:bg-emerald-950/50"
                onClick={() => toast.info("Contact form coming soon!")}
              >
                Contact Support
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
