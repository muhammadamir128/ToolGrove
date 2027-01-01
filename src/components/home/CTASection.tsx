"use client";

import { motion } from "framer-motion";
import { ArrowRight, Rocket, Wrench } from "lucide-react";
import { navigate } from "@/lib/routes";
import { useStore } from "@/lib/store";
import { totalToolCount } from "@/lib/tools-data";

export function CTASection() {
  const { openAuth, openAccount, user } = useStore();

  return (
    <section className="relative overflow-hidden py-12 sm:py-16">
      <div className="mx-auto w-full max-w-[1720px] px-4 sm:px-6 lg:px-8 xl:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-800 px-6 py-10 shadow-[0_18px_46px_-18px_rgba(11,102,75,0.42)] dark:from-emerald-500 dark:via-emerald-600 dark:to-teal-700 dark:shadow-[0_18px_46px_-18px_rgba(16,185,129,0.5)] sm:px-12 sm:py-12"
        >
          {/* Decorative glow & corner line icons */}
          <div
            aria-hidden
            className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-white/15 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-teal-300/20 blur-3xl"
          />
          <Wrench
            aria-hidden
            className="pointer-events-none absolute -bottom-3 left-6 hidden h-20 w-20 -rotate-12 text-white/[0.12] sm:block"
          />
          <Rocket
            aria-hidden
            className="pointer-events-none absolute right-6 top-4 hidden h-20 w-20 rotate-12 text-white/[0.12] sm:block"
          />

          <div className="relative mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl md:text-4xl">
              Ready to get started?
            </h2>
            <p className="mx-auto mt-2.5 text-sm text-emerald-50/95 sm:text-base">
              Explore over {totalToolCount} free online tools designed to save you time.
            </p>

            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => navigate("/tools")}
                className="group inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-bold text-emerald-700 shadow-lg transition-all hover:bg-emerald-50 hover:shadow-xl active:scale-95 sm:w-auto"
              >
                Explore All Tools
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
              <button
                type="button"
                onClick={() => (user ? openAccount() : openAuth("register"))}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-white/35 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20 active:scale-95 sm:w-auto"
              >
                {user ? "My Account" : "Create Account"}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
