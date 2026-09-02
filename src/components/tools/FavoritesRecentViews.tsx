"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Heart, History, Trash2, Search } from "lucide-react";
import { useStore } from "@/lib/store";
import { getToolById } from "@/lib/tools-data";
import { ToolCard } from "@/components/tools/ToolCard";
import { Button } from "@/components/ui/button";

export function FavoritesView() {
  const { favorites, goHome, clearRecent } = useStore();
  const tools = favorites.map(getToolById).filter(Boolean);

  return (
    <div className="min-h-[60vh] bg-gradient-to-b from-rose-50/30 to-white dark:from-rose-950/10 dark:to-slate-950">
      <div className="border-b border-slate-200 bg-white/80 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/80">
        <div className="mx-auto w-full max-w-[1720px] px-4 py-6 sm:px-6 lg:px-8 xl:px-12">
          <button
            onClick={goHome}
            className="mb-3 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-emerald-600 dark:text-slate-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </button>
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-pink-500 text-white shadow-lg">
              <Heart className="h-6 w-6 fill-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                Your Favorites
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {tools.length} saved {tools.length === 1 ? "tool" : "tools"}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1720px] px-4 py-8 sm:px-6 lg:px-8 xl:px-12">
        {tools.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5">
            {tools.map((tool, idx) => (
              tool && <ToolCard key={tool.id} tool={tool} index={idx} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="relative">
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-rose-100 dark:bg-rose-950/30">
                <Heart className="h-10 w-10 text-rose-400" />
              </div>
            </div>
            <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
              No favorites yet
            </h3>
            <p className="mt-1 max-w-md text-sm text-slate-500 dark:text-slate-400">
              Click the heart icon on any tool to save it here for quick access.
            </p>
            <Button onClick={goHome} className="mt-4 bg-emerald-600 hover:bg-emerald-700">
              Browse Tools
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

export function RecentView() {
  const { recentTools, goHome, clearRecent } = useStore();
  const tools = recentTools.map(getToolById).filter(Boolean);

  return (
    <div className="min-h-[60vh] bg-gradient-to-b from-emerald-50/30 to-white dark:from-emerald-950/10 dark:to-slate-950">
      <div className="border-b border-slate-200 bg-white/80 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/80">
        <div className="mx-auto w-full max-w-[1720px] px-4 py-6 sm:px-6 lg:px-8 xl:px-12">
          <button
            onClick={goHome}
            className="mb-3 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-emerald-600 dark:text-slate-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </button>
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-lg">
                <History className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                  Recently Used
                </h1>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {tools.length} recent {tools.length === 1 ? "tool" : "tools"}
                </p>
              </div>
            </div>
            {tools.length > 0 && (
              <Button variant="outline" size="sm" onClick={clearRecent} className="gap-1.5">
                <Trash2 className="h-4 w-4" />
                Clear
              </Button>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1720px] px-4 py-8 sm:px-6 lg:px-8 xl:px-12">
        {tools.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5">
            {tools.map((tool, idx) => (
              tool && <ToolCard key={tool.id} tool={tool} index={idx} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-emerald-100 dark:bg-emerald-950/30">
              <History className="h-10 w-10 text-emerald-400" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
              No recent tools
            </h3>
            <p className="mt-1 max-w-md text-sm text-slate-500 dark:text-slate-400">
              Tools you use will appear here for quick access next time.
            </p>
            <Button onClick={goHome} className="mt-4 bg-emerald-600 hover:bg-emerald-700">
              Browse Tools
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
