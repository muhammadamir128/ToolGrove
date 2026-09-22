"use client";

import { motion, AnimatePresence } from "framer-motion";
import { LogOut, X, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";
import { toast } from "sonner";

export function SignOutModal() {
  const { signOutModalOpen, closeSignOutModal, logout, user } = useStore();

  if (!signOutModalOpen || !user) return null;

  const handleConfirmLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      // non-blocking
    }
    logout();
    closeSignOutModal();
    toast.success("You have been signed out successfully.");
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.18 }}
          className="relative w-full max-w-sm overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900 text-center"
        >
          {/* Subtle background glow */}
          <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-rose-500/10 blur-2xl pointer-events-none" />

          {/* Close button */}
          <button
            onClick={closeSignOutModal}
            className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Icon */}
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 border border-rose-100 dark:bg-rose-950/50 dark:border-rose-900/50 text-rose-600 dark:text-rose-400 shadow-md shadow-rose-500/10">
            <LogOut className="h-7 w-7" />
          </div>

          {/* Title and Description */}
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            Sign Out of ToolsGrove?
          </h3>
          <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
            Are you sure you want to end your current session? You can sign back in at any time.
          </p>

          {/* Current User Card */}
          <div className="my-4 flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/80 p-2.5 text-left dark:border-slate-800 dark:bg-slate-800/50">
            <img
              src={user.avatar}
              alt={user.name}
              className="h-10 w-10 rounded-xl bg-white object-cover dark:bg-slate-900 shadow-xs shrink-0"
            />
            <div className="flex flex-col min-w-0 flex-1">
              <span className="text-xs font-bold text-slate-900 dark:text-white truncate">
                {user.name}
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                {user.email}
              </span>
            </div>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 shrink-0">
              {user.role}
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2.5 mt-5">
            <Button
              type="button"
              variant="outline"
              onClick={closeSignOutModal}
              className="flex-1 rounded-xl text-xs font-semibold py-2.5 h-10 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleConfirmLogout}
              className="flex-1 rounded-xl text-xs font-bold py-2.5 h-10 bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white shadow-md shadow-rose-500/20"
            >
              <LogOut className="h-3.5 w-3.5 mr-1.5" />
              Sign Out
            </Button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
