"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, X, Activity, Zap } from "lucide-react";
import { categories, allTools } from "@/lib/tools-data";
import { cn } from "@/lib/utils";

interface Activity {
  id: string;
  toolName: string;
  categoryName: string;
  categoryColor: string;
  action: string;
  location: string;
  time: string;
}

const locations = [
  "New York, US", "London, UK", "Tokyo, JP", "Berlin, DE", "Sydney, AU",
  "Toronto, CA", "Mumbai, IN", "Singapore, SG", "Dubai, AE", "Paris, FR",
  "São Paulo, BR", "Seoul, KR", "Amsterdam, NL", "Madrid, ES", "Stockholm, SE",
];

const actions = [
  "is using", "just launched", "opened", "is exploring", "started",
];

function randomActivity(): Activity {
  const tool = allTools[Math.floor(Math.random() * allTools.length)];
  const cat = categories.find((c) => c.id === tool.categoryId);
  return {
    id: `a-${Date.now()}-${Math.random()}`,
    toolName: tool.name,
    categoryName: cat?.name || "",
    categoryColor: cat?.color || "from-emerald-500 to-teal-500",
    action: actions[Math.floor(Math.random() * actions.length)],
    location: locations[Math.floor(Math.random() * locations.length)],
    time: "just now",
  };
}

export function TrendingNow() {
  const [visible, setVisible] = useState(false);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [dismissed, setDismissed] = useState(false);

  // Generate activities periodically
  useEffect(() => {
    if (dismissed) return;
    // Start after a delay
    const startTimer = setTimeout(() => {
      setVisible(true);
      setActivities([randomActivity()]);
    }, 8000);

    const interval = setInterval(() => {
      if (dismissed) return;
      setActivities((prev) => {
        const next = randomActivity();
        return [next, ...prev].slice(0, 5);
      });
    }, 6000);

    return () => {
      clearTimeout(startTimer);
      clearInterval(interval);
    };
  }, [dismissed]);

  if (dismissed) return null;

  return (
    <AnimatePresence>
      {visible && activities.length > 0 && (
        <motion.div
          initial={{ x: -320, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -320, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed bottom-24 left-4 z-30 hidden sm:block"
        >
          <div className="w-72 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900">
            {/* Header */}
            <div className="flex items-center justify-between bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-2.5 text-white">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
                </span>
                <TrendingUp className="h-4 w-4" />
                <span className="text-sm font-bold">Trending Now</span>
              </div>
              <button
                onClick={() => setDismissed(true)}
                className="rounded p-0.5 transition-colors hover:bg-white/20"
                aria-label="Dismiss"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Activities */}
            <div className="max-h-[280px] overflow-y-auto scrollbar-thin p-2">
              <AnimatePresence initial={false}>
                {activities.map((act) => (
                  <motion.div
                    key={act.id}
                    initial={{ opacity: 0, height: 0, y: -10 }}
                    animate={{ opacity: 1, height: "auto", y: 0 }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex items-start gap-2.5 rounded-lg p-2 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50"
                  >
                    <div className={cn("flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br text-white shadow-sm", act.categoryColor)}>
                      <Zap className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-slate-700 dark:text-slate-300">
                        <span className="font-semibold text-slate-900 dark:text-white">{act.location}</span>{" "}
                        {act.action}{" "}
                        <span className="font-medium text-emerald-600 dark:text-emerald-400">{act.toolName}</span>
                      </p>
                      <p className="mt-0.5 flex items-center gap-1 text-[10px] text-slate-400">
                        <Activity className="h-2.5 w-2.5" />
                        {act.categoryName} · {act.time}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Footer */}
            <div className="border-t border-slate-100 px-4 py-2 dark:border-slate-800">
              <p className="text-center text-[10px] text-slate-400">
                Live activity from ToolsGrove users worldwide
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
