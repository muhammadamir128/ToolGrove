"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cookie, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const CONSENT_KEY = "toolsgrove-cookie-consent";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Show the notice once
    try {
      const consent = localStorage.getItem(CONSENT_KEY);
      if (!consent) {
        // Show after a short delay
        const timer = setTimeout(() => setVisible(true), 1500);
        return () => clearTimeout(timer);
      }
    } catch {
      // localStorage not available
    }
  }, []);

  // Nothing here is optional or used for tracking, so this is a notice rather than a choice.
  const dismiss = () => {
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify({ seen: true, date: new Date().toISOString() }));
    } catch {
      // ignore
    }
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2"
        >
          <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl dark:border-slate-700 dark:bg-slate-900 sm:p-5">
            {/* Accent bar */}
            <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-emerald-500 to-teal-500" />

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              {/* Icon */}
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-md">
                <Cookie className="h-5 w-5" />
              </div>

              {/* Text */}
              <div className="flex-1">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Your data stays with you
                </h3>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                  Favorites and history are saved in your browser. A cookie is set only when you sign in. No tracking or analytics.
                </p>
              </div>

              <Button size="sm" onClick={dismiss} className="flex-shrink-0 gap-1.5 bg-emerald-600 hover:bg-emerald-700">
                <Check className="h-3.5 w-3.5" />
                Got it
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
