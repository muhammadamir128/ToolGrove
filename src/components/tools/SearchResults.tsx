"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { Search, ArrowLeft, X } from "lucide-react";
import { useStore } from "@/lib/store";
import { searchTools, categories } from "@/lib/tools-data";
import { ToolCard } from "@/components/tools/ToolCard";

export function SearchResults() {
  const { searchQuery, goHome, setSearchQuery, openCategory } = useStore();

  const results = useMemo(() => searchTools(searchQuery), [searchQuery]);

  // Group by category for better UX
  const grouped = useMemo(() => {
    const map = new Map<string, typeof results>();
    results.forEach((tool) => {
      const arr = map.get(tool.categoryId) || [];
      arr.push(tool);
      map.set(tool.categoryId, arr);
    });
    return Array.from(map.entries()).slice(0, 4);
  }, [results]);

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
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400">
              <Search className="h-6 w-6" />
            </div>
            <div className="flex-1">
              <h1 className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                Search results for &ldquo;{searchQuery}&rdquo;
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {results.length} tools found
              </p>
            </div>
            <button
              onClick={() => { setSearchQuery(""); goHome(); }}
              className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <X className="h-4 w-4" />
              Clear
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1720px] px-4 py-8 sm:px-6 lg:px-8 xl:px-12">
        {results.length > 0 ? (
          <>
            {grouped.map(([catId, tools]) => {
              const cat = categories.find((c) => c.id === catId);
              if (!cat) return null;
              return (
                <div key={catId} className="mb-10">
                  <div className="mb-4 flex items-center justify-between">
                    <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
                      <span className={`inline-block h-3 w-3 rounded-full bg-gradient-to-br ${cat.color}`} />
                      {cat.name}
                      <span className="text-sm font-normal text-slate-400">({tools.length})</span>
                    </h2>
                    <button
                      onClick={() => openCategory(catId)}
                      className="text-sm font-medium text-emerald-600 hover:underline dark:text-emerald-400"
                    >
                      View all →
                    </button>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5">
                    {tools.slice(0, 4).map((tool, idx) => (
                      <ToolCard key={tool.id} tool={tool} index={idx} />
                    ))}
                  </div>
                </div>
              );
            })}
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-slate-100 dark:bg-slate-800">
              <Search className="h-10 w-10 text-slate-400" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
              No tools found
            </h3>
            <p className="mt-1 max-w-md text-sm text-slate-500 dark:text-slate-400">
              We couldn&apos;t find any tools matching &ldquo;{searchQuery}&rdquo;. Try a different search term.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
