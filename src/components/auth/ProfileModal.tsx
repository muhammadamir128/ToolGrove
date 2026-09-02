"use client";

import { motion } from "framer-motion";
import {
  X,
  User,
  Mail,
  ShieldCheck,
  Calendar,
  Heart,
  History,
  LogOut,
  Sparkles,
  TreePine,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";
import { toast } from "sonner";

export function ProfileModal() {
  const { user, profileModalOpen, closeProfileModal, logout, favorites, recentTools, openFavorites, openRecent } = useStore();

  if (!profileModalOpen || !user) return null;

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      // non-blocking
    }
    logout();
    toast.success("You have been signed out.");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ duration: 0.2 }}
        className="relative w-full max-w-md overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900 sm:p-8"
      >
        {/* Background glow */}
        <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={closeProfileModal}
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Avatar & Header */}
        <div className="text-center mb-6">
          <div className="relative mx-auto mb-3 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-emerald-500 to-teal-600 p-1 shadow-xl shadow-emerald-500/25">
            <img
              src={user.avatar}
              alt={user.name}
              className="h-full w-full rounded-2xl bg-white object-cover dark:bg-slate-950"
            />
            <span className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-white ring-4 ring-white dark:ring-slate-900">
              <CheckCircle2 className="h-3.5 w-3.5" />
            </span>
          </div>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {user.name}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">{user.email}</p>
          <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-0.5 text-xs font-bold text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-400">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
            {user.role} ACCOUNT
          </div>
        </div>

        {/* User Stats Overview */}
        <div className="mb-6 grid grid-cols-2 gap-3">
          <button
            onClick={() => {
              closeProfileModal();
              openFavorites();
            }}
            className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 transition-all hover:border-rose-300 hover:bg-rose-50/40 dark:border-slate-800 dark:bg-slate-800/50 dark:hover:border-rose-900/50"
          >
            <div className="flex items-center gap-1.5 text-rose-500 mb-1">
              <Heart className="h-4 w-4 fill-rose-500" />
              <span className="text-base font-bold text-slate-900 dark:text-white">{favorites.length}</span>
            </div>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">Favorite Tools</span>
          </button>

          <button
            onClick={() => {
              closeProfileModal();
              openRecent();
            }}
            className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 transition-all hover:border-emerald-300 hover:bg-emerald-50/40 dark:border-slate-800 dark:bg-slate-800/50 dark:hover:border-emerald-900/50"
          >
            <div className="flex items-center gap-1.5 text-emerald-600 mb-1">
              <History className="h-4 w-4" />
              <span className="text-base font-bold text-slate-900 dark:text-white">{recentTools.length}</span>
            </div>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">Recent Tools</span>
          </button>
        </div>

        {/* Actions */}
        <div className="space-y-2">
          {user.role === "ADMIN" && (
            <Button
              onClick={() => {
                closeProfileModal();
                useStore.getState().openAdmin();
              }}
              className="w-full justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 font-semibold text-white shadow-md hover:shadow-lg"
            >
              <ShieldCheck className="h-4 w-4" />
              Open Admin Control Panel
            </Button>
          )}

          <Button
            variant="outline"
            onClick={handleLogout}
            className="w-full justify-center gap-2 rounded-xl text-rose-600 border-rose-200 hover:bg-rose-50 hover:text-rose-700 dark:border-rose-900/40 dark:hover:bg-rose-950/40"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
