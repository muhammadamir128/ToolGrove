"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X, Search, Home, Star, History, BarChart3, BookOpen, GitCompare,
  Sun, Keyboard, CornerDownLeft, ChevronDown,
} from "lucide-react";

const shortcuts = [
  { keys: ["⌘/Ctrl", "K"], description: "Open command palette / search", icon: Search, category: "Navigation" },
  { keys: ["?"], description: "Toggle this keyboard shortcuts help", icon: Keyboard, category: "Navigation" },
  { keys: ["Esc"], description: "Close dialogs / overlays", icon: X, category: "Navigation" },
  { keys: ["⌘/Ctrl", "D"], description: "Bookmark this page (browser)", icon: Star, category: "Browser" },
  { keys: ["G", "H"], description: "Go to Home", icon: Home, category: "Navigation" },
  { keys: ["G", "F"], description: "View Favorites", icon: Star, category: "Navigation" },
  { keys: ["G", "R"], description: "View Recently Used", icon: History, category: "Navigation" },
  { keys: ["G", "S"], description: "View Statistics", icon: BarChart3, category: "Navigation" },
  { keys: ["G", "B"], description: "Read the Blog", icon: BookOpen, category: "Navigation" },
  { keys: ["G", "C"], description: "Compare Tools", icon: GitCompare, category: "Navigation" },
  { keys: ["T"], description: "Toggle dark/light theme", icon: Sun, category: "Appearance" },
  { keys: ["↑", "↓"], description: "Navigate results in command palette", icon: ChevronDown, category: "Command Palette" },
  { keys: ["↵"], description: "Select highlighted result", icon: CornerDownLeft, category: "Command Palette" },
];

const categories = ["Navigation", "Command Palette", "Appearance", "Browser"];

export function KeyboardShortcuts() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      // Don't trigger when typing in inputs
      const target = e.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT" ||
        target.isContentEditable
      ) {
        return;
      }
      if (e.key === "?" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          onClick={() => setOpen(false)}
        >
          <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-lg">
                  <Keyboard className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">Keyboard Shortcuts</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Navigate ToolsGrove faster</p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="max-h-[60vh] overflow-y-auto scrollbar-thin p-6">
              {categories.map((cat) => {
                const catShortcuts = shortcuts.filter((s) => s.category === cat);
                if (catShortcuts.length === 0) return null;
                return (
                  <div key={cat} className="mb-6 last:mb-0">
                    <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      {cat}
                    </h3>
                    <div className="space-y-2">
                      {catShortcuts.map((s, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between gap-4 rounded-lg px-3 py-2 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50"
                        >
                          <div className="flex items-center gap-3">
                            <s.icon className="h-4 w-4 text-slate-400" />
                            <span className="text-sm text-slate-700 dark:text-slate-300">{s.description}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            {s.keys.map((key, i) => (
                              <span key={i} className="flex items-center gap-1">
                                {i > 0 && <span className="text-xs text-slate-400">+</span>}
                                <kbd className="inline-flex min-w-7 items-center justify-center rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-semibold text-slate-600 shadow-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                                  {key}
                                </kbd>
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Footer */}
            <div className="border-t border-slate-100 px-6 py-3 dark:border-slate-800">
              <p className="text-center text-xs text-slate-400">
                Press <kbd className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-semibold dark:border-slate-700 dark:bg-slate-800">?</kbd> anytime to open this help
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
