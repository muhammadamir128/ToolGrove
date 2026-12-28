"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { useStore } from "@/lib/store";
import { categories, totalToolCount } from "@/lib/tools-data";
import { LogoMark } from "@/components/common/Logo";

export function CTASection() {
  const { openCategory } = useStore();

  return (
    <section className="relative overflow-hidden py-16 sm:py-20">
      <div className="mx-auto w-full max-w-[1720px] px-4 sm:px-6 lg:px-8 xl:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-600 via-teal-600 to-emerald-700 px-6 py-12 shadow-2xl sm:px-12 sm:py-16"
        >
          {/* Decorative elements */}
          <div className="absolute inset-0 bg-grid-pattern opacity-10" />
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-teal-300/20 blur-3xl" />
          <div className="absolute right-8 top-8 animate-float-slow">
            <LogoMark mono className="h-12 w-12 text-white/20" />
          </div>
          <div className="absolute bottom-8 left-8 animate-float-medium">
            <Sparkles className="h-10 w-10 text-white/20" />
          </div>

          <div className="relative mx-auto max-w-3xl text-center">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm"
            >
              <LogoMark mono className="h-11 w-11 text-white" />
            </motion.div>

            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to get started?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-emerald-50 sm:text-lg">
              Explore our complete collection of {categories.length} categories and {totalToolCount} tools.
              No signup required — just pick a tool and start using it instantly.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                onClick={() => openCategory("calculators")}
                className="group flex w-full items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-bold text-emerald-700 shadow-xl transition-all hover:shadow-2xl hover:scale-105 active:scale-95 sm:w-auto"
              >
                Explore All Tools
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => openCategory("developer-tools")}
                className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-white/30 bg-white/10 px-8 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white/20 sm:w-auto"
              >
                Browse Developer Tools
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-emerald-50">
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                {totalToolCount} Tools
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                15 Categories
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                100% Free
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                No Signup
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
