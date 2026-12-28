"use client";

import type { ReactNode } from "react";
import { ArrowLeft, Heart, MonitorSmartphone, ShieldCheck, Zap } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import type { UserProfile } from "@/lib/store";
import { useStore } from "@/lib/store";
import { SITE_NAME } from "@/lib/site";
import { allTools, totalToolCount } from "@/lib/tools-data";
import { LogoMark, Wordmark } from "@/components/common/Logo";

const BENEFITS = [
  { icon: Heart, title: "Keep your favorites", text: "Save the tools you use most to your account." },
  { icon: MonitorSmartphone, title: "Same list everywhere", text: "Sign in on another device and they are there." },
  { icon: ShieldCheck, title: "Only what is needed", text: "One session cookie. No tracking or analytics." },
];

const SHOWCASE = allTools.filter((tool) => tool.popular).slice(0, 3);

function Brand({ inverted = false }: { inverted?: boolean }) {
  const { goHome } = useStore();
  return (
    <button type="button" onClick={goHome} className="flex w-fit items-center gap-2.5 rounded-lg">
      {/* The "dark" class gives the mark its silver trunk on the dark panel. */}
      <LogoMark className={inverted ? "dark h-10 w-10" : "h-10 w-10"} />
      <Wordmark className={inverted ? "text-xl text-white" : "text-xl"} />
    </button>
  );
}

/** The signed-in person, as shown on the sign-in and sign-out screens. */
export function UserSummary({ user }: { user: UserProfile }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900">
      <img src={user.avatar} alt="" className="h-12 w-12 shrink-0 rounded-lg bg-white dark:bg-slate-950" />
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">{user.name}</p>
        <p className="truncate text-sm text-slate-600 dark:text-slate-400">{user.email}</p>
      </div>
    </div>
  );
}

export function AuthHeading({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mb-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">{title}</h1>
      <p className="mt-2 text-base text-slate-600 dark:text-slate-400">{children}</p>
    </div>
  );
}

/** Full-screen two-column frame shared by sign in, register and sign out. */
export function AuthShell({ children }: { children: ReactNode }) {
  const { goHome } = useStore();

  return (
    <div className="grid min-h-dvh w-full bg-white dark:bg-slate-950 md:grid-cols-2 xl:grid-cols-[minmax(0,11fr)_minmax(0,9fr)]">
      <aside className="hidden h-dvh flex-col justify-between gap-8 overflow-hidden bg-emerald-950 p-8 text-white md:sticky md:top-0 md:flex lg:p-12 xl:px-16">
        <Brand inverted />

        <div className="w-full max-w-xl">
          <p className="text-3xl font-bold leading-tight tracking-tight lg:text-4xl xl:text-5xl xl:leading-[1.1]">
            Your tools, right where you left them.
          </p>
          <ul className="mt-8 space-y-5">
            {BENEFITS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-emerald-300">
                  <Icon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm font-semibold">{title}</span>
                  <span className="block text-sm text-emerald-100/80">{text}</span>
                </span>
              </li>
            ))}
          </ul>

          {/* A glimpse of a saved list; hidden on short screens so nothing is cut off. */}
          <div aria-hidden className="mt-10 hidden rounded-2xl border border-white/10 bg-white/5 p-2 [@media(min-height:780px)]:block">
            {SHOWCASE.map((tool) => (
              <div key={tool.id} className="flex items-center justify-between gap-4 rounded-xl px-4 py-3 odd:bg-white/5">
                <span className="truncate text-sm font-medium">{tool.name}</span>
                <Heart className="h-4 w-4 shrink-0 fill-emerald-400 text-emerald-400" />
              </div>
            ))}
          </div>
        </div>

        <p className="flex items-center gap-2 text-sm text-emerald-100/80">
          <Zap className="h-4 w-4 text-amber-300" />
          All {totalToolCount} tools are free and work without an account.
        </p>
      </aside>

      <div className="flex min-w-0 flex-col">
        <div className="flex items-center justify-between gap-3 px-4 py-4 sm:px-8">
          <div className="md:invisible">
            <Brand />
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={goHome}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-slate-600 transition-colors hover:bg-emerald-50 hover:text-emerald-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-emerald-400"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Back to home</span>
              <span className="sr-only sm:hidden">Back to home</span>
            </button>
            <ThemeToggle />
          </div>
        </div>

        <main id="main-content" className="flex flex-1 items-center justify-center px-4 pb-8 pt-2 sm:px-8">
          <div className="w-full max-w-[460px]">{children}</div>
        </main>
      </div>
    </div>
  );
}
