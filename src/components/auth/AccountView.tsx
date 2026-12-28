"use client";

import { useEffect } from "react";
import { ArrowRight, Heart, History, LogOut, ShieldCheck } from "lucide-react";
import { ToolCard } from "@/components/tools/ToolCard";
import { Button } from "@/components/ui/button";
import { navigate } from "@/lib/routes";
import { useStore } from "@/lib/store";
import { getCategoryById, getToolById } from "@/lib/tools-data";

const CONTAINER = "mx-auto w-full max-w-[1720px] px-4 sm:px-6 lg:px-8 xl:px-12";
const PANEL = "rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900";

export function AccountView() {
  const { user, authReady, favorites, recentTools, openTool, openAdmin, openSignOut, goHome } = useStore();

  useEffect(() => {
    if (authReady && !user) navigate("/login?next=/account", { replace: true });
  }, [authReady, user]);

  if (!user) {
    return (
      <div role="status" className="flex min-h-[60vh] items-center justify-center">
        <span className="h-8 w-8 animate-spin rounded-full border-2 border-emerald-600/30 border-t-emerald-600" />
        <span className="sr-only">Loading your account</span>
      </div>
    );
  }

  const saved = favorites.flatMap((id) => getToolById(id) ?? []);
  const recent = recentTools.flatMap((id) => getToolById(id) ?? []);
  const isAdmin = user.role === "ADMIN";

  const details = [
    { label: "Name", value: user.name },
    { label: "Email", value: user.email },
    { label: "Account type", value: isAdmin ? "Administrator" : "Member" },
    ...(!isAdmin && user.createdAt
      ? [{ label: "Member since", value: new Date(user.createdAt).toLocaleDateString(undefined, { dateStyle: "long" }) }]
      : []),
  ];

  return (
    <div className="min-h-[70vh] bg-slate-50/70 pb-16 dark:bg-slate-950">
      <div className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className={`${CONTAINER} flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between`}>
          <div className="flex min-w-0 items-center gap-4">
            <img src={user.avatar} alt="" className="h-16 w-16 shrink-0 rounded-2xl bg-emerald-50 p-1 dark:bg-slate-950" />
            <div className="min-w-0">
              <h1 className="truncate text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">{user.name}</h1>
              <p className="truncate text-sm text-slate-600 dark:text-slate-400">{user.email}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {isAdmin && (
              <Button onClick={openAdmin} className="h-10 rounded-xl bg-emerald-700 text-white hover:bg-emerald-800">
                <ShieldCheck className="h-4 w-4" />
                Admin panel
              </Button>
            )}
            <Button variant="outline" onClick={openSignOut} className="h-10 rounded-xl">
              <LogOut className="h-4 w-4" />
              Sign out
            </Button>
          </div>
        </div>
      </div>

      <div className={`${CONTAINER} grid gap-8 pt-8 lg:grid-cols-[minmax(0,1fr)_360px]`}>
        <section aria-labelledby="saved-tools">
          <h2 id="saved-tools" className="mb-4 flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
            <Heart className="h-5 w-5 text-rose-500" />
            Favorite tools
            <span className="text-sm font-medium text-slate-500">{saved.length}</span>
          </h2>
          {saved.length ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-3 min-[1760px]:grid-cols-4">
              {saved.map((tool, index) => (
                <ToolCard key={tool.id} tool={tool} index={index} />
              ))}
            </div>
          ) : (
            <div className={`${PANEL} flex flex-col items-center px-6 py-16 text-center`}>
              <Heart className="h-10 w-10 text-slate-300 dark:text-slate-700" />
              <p className="mt-4 text-base font-semibold text-slate-900 dark:text-white">No favorites yet</p>
              <p className="mt-1 max-w-sm text-sm text-slate-600 dark:text-slate-400">
                Select the heart on any tool and it will be saved here.
              </p>
              <Button onClick={goHome} className="mt-5 rounded-xl bg-emerald-700 text-white hover:bg-emerald-800">
                Browse tools
              </Button>
            </div>
          )}
        </section>

        <div className="space-y-8">
          <section aria-labelledby="account-details" className={`${PANEL} p-6`}>
            <h2 id="account-details" className="text-lg font-bold text-slate-900 dark:text-white">Account details</h2>
            <dl className="mt-2 divide-y divide-slate-100 dark:divide-slate-800">
              {details.map(({ label, value }) => (
                <div key={label} className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="shrink-0 text-sm text-slate-500 dark:text-slate-400">{label}</dt>
                  <dd className="min-w-0 break-words text-right text-sm font-medium text-slate-900 dark:text-white">{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="recent-tools" className={`${PANEL} p-6`}>
            <h2 id="recent-tools" className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
              <History className="h-5 w-5 text-emerald-600" />
              Recently used
            </h2>
            {recent.length ? (
              <ul className="mt-3 space-y-1">
                {recent.map((tool) => (
                  <li key={tool.id}>
                    <button
                      type="button"
                      onClick={() => openTool(tool.id)}
                      className="group flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-emerald-50 dark:hover:bg-slate-800"
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-semibold text-slate-900 dark:text-white">{tool.name}</span>
                        <span className="block text-xs text-slate-500 dark:text-slate-400">{getCategoryById(tool.categoryId)?.name}</span>
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-emerald-600" />
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">Tools you open will be listed here.</p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
