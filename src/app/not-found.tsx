"use client";

import { motion } from "framer-motion";
import { Home, Search, ArrowLeft, Compass } from "lucide-react";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { categories } from "@/lib/tools-data";
import { cn } from "@/lib/utils";

export default function NotFound() {
  const { goHome, openCategory, setSearchQuery, setView } = useStore();

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-emerald-50/50 to-white px-4 py-16 dark:from-emerald-950/20 dark:to-slate-950">
      {/* Decorative background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40" />
      <div className="absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-emerald-300/20 blur-3xl animate-blob" />
      <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-teal-300/20 blur-3xl animate-blob animation-delay-2000" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 mx-auto max-w-lg text-center"
      >
        {/* 404 illustration */}
        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
          className="mb-6 inline-flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-emerald-500 to-teal-600 shadow-2xl"
        >
          <Compass className="h-12 w-12 text-white animate-spin-slow" />
        </motion.div>

        <h1 className="text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-8xl">
          4<span className="text-gradient-green">0</span>4
        </h1>

        <h2 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">
          Page Not Found
        </h2>

        <p className="mx-auto mt-3 max-w-md text-slate-600 dark:text-slate-400">
          Oops! The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Don&apos;t worry, let&apos;s get you back on track.
        </p>

        {/* Action buttons */}
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            onClick={goHome}
            className="w-full gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:shadow-emerald-500/40 sm:w-auto"
          >
            <Home className="h-4 w-4" />
            Back to Home
          </Button>
          <Button
            onClick={() => {
              setView("search");
              setTimeout(() => {
                const input = document.querySelector<HTMLInputElement>('input[placeholder*="1000"]');
                input?.focus();
              }, 200);
            }}
            variant="outline"
            className="w-full gap-2 sm:w-auto"
          >
            <Search className="h-4 w-4" />
            Search Tools
          </Button>
        </div>

        {/* Quick category links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-10"
        >
          <p className="mb-3 text-sm font-medium text-slate-500 dark:text-slate-400">
            Or browse a category:
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.slice(0, 8).map((cat) => (
              <button
                key={cat.id}
                onClick={() => openCategory(cat.id)}
                className={cn(
                  "rounded-full bg-gradient-to-r px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition-transform hover:scale-105",
                  cat.color
                )}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
