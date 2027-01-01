"use client";

import type { ReactNode } from "react";
import { ArrowLeft, Heart, MonitorSmartphone, ShieldCheck, Zap } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import type { UserProfile } from "@/lib/store";
import { useStore } from "@/lib/store";
import { totalToolCount } from "@/lib/tools-data";
import { LogoMark, Wordmark } from "@/components/common/Logo";

const BENEFITS = [
  {
    icon: Heart,
    title: "Keep your favorites",
    text: "Save the tools you use most to your account.",
  },
  {
    icon: MonitorSmartphone,
    title: "Same list everywhere",
    text: "Sign in on any device and your saved workspace is right there.",
  },
  {
    icon: ShieldCheck,
    title: "Only what is needed",
    text: "One secure session cookie. No tracking, no analytics.",
  },
];

function Brand({ inverted = false }: { inverted?: boolean }) {
  const { goHome } = useStore();
  return (
    <button
      type="button"
      onClick={goHome}
      className="flex w-fit items-center gap-2.5 rounded-xl text-left transition-transform hover:scale-[1.015]"
    >
      {/* The "dark" class gives the mark its silver trunk on the dark panel. */}
      <LogoMark className={inverted ? "dark h-10 w-10" : "h-10 w-10"} />
      <div className="flex flex-col leading-tight">
        <Wordmark className={inverted ? "text-xl text-white" : "text-xl"} />
        <span
          className={
            inverted
              ? "text-[11px] font-medium text-emerald-100/65"
              : "text-[11px] font-medium text-slate-500 dark:text-slate-400"
          }
        >
          {totalToolCount} Online Tools
        </span>
      </div>
    </button>
  );
}

/** The signed-in person, as shown on the sign-in and sign-out screens. */
export function UserSummary({ user }: { user: UserProfile }) {
  return (
    <div className="flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-white/[0.08] dark:bg-[#0e1b22]">
      <img
        src={user.avatar}
        alt=""
        className="h-12 w-12 shrink-0 rounded-xl bg-white object-cover shadow-xs dark:bg-slate-900"
      />
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">{user.name}</p>
        <p className="truncate text-xs text-slate-500 dark:text-slate-400">{user.email}</p>
      </div>
    </div>
  );
}

export function AuthHeading({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mb-6">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
        {title}
      </h1>
      <p className="mt-2 text-sm text-slate-600 sm:text-[15px] dark:text-slate-400">
        {children}
      </p>
    </div>
  );
}

/** Decorative emerald contour + perspective grid backdrop for the left auth panel. */
function AuthPanelBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Top-left emerald radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_18%_14%,rgb(16_185_129/0.24),transparent_70%)]" />
      {/* Subtle bottom emerald horizon glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_40%_at_50%_100%,rgb(16_185_129/0.14),transparent_72%)]" />
      {/* Organic contour lines in top-right */}
      <svg
        viewBox="0 0 600 480"
        fill="none"
        className="absolute -right-24 -top-12 h-[65%] w-[85%] text-emerald-400/18"
        stroke="currentColor"
        strokeWidth="1"
      >
        {[80, 125, 170, 215, 260, 305, 350, 395].map((r, i) => (
          <ellipse
            key={r}
            cx="470"
            cy="120"
            rx={r * 1.15}
            ry={r * 0.85}
            transform={`rotate(${-18 + i * 2} 470 120)`}
          />
        ))}
      </svg>
      {/* Subtle floor grid */}
      <div
        className="absolute inset-x-0 bottom-0 h-[36%] opacity-30 [mask-image:linear-gradient(to_top,black,transparent)]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(52,211,153,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(52,211,153,0.22) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
    </div>
  );
}

/** Full-screen two-column frame shared by sign in, register and sign out. */
export function AuthShell({ children }: { children: ReactNode }) {
  const { goHome } = useStore();

  return (
    <div className="grid min-h-dvh w-full bg-[#e4ece7] dark:bg-[#081217] md:grid-cols-2 xl:grid-cols-[minmax(0,11fr)_minmax(0,10fr)]">
      {/* Left Brand Panel */}
      <aside className="relative hidden h-dvh flex-col justify-between gap-8 overflow-hidden bg-gradient-to-br from-[#06211a] via-[#041713] to-[#06201a] p-8 text-white md:sticky md:top-0 md:flex lg:p-12 xl:px-16">
        <AuthPanelBackdrop />

        <div className="relative">
          <Brand inverted />
        </div>

        <div className="relative w-full max-w-lg">
          <h2 className="text-4xl font-extrabold leading-[1.08] tracking-tight lg:text-5xl xl:text-[3.25rem]">
            Your <span className="text-emerald-400">tools</span>, right where you left them.
          </h2>

          <ul className="mt-9 space-y-5">
            {BENEFITS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-500/10 text-emerald-400 shadow-inner">
                  <Icon className="h-[18px] w-[18px]" />
                </span>
                <span className="pt-0.5">
                  <span className="block text-sm font-semibold text-white">{title}</span>
                  <span className="mt-0.5 block text-sm leading-relaxed text-emerald-100/65">
                    {text}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-4 py-2 text-xs font-medium text-emerald-100/90 backdrop-blur-sm sm:text-sm">
            <Zap className="h-3.5 w-3.5 shrink-0 fill-amber-300 text-amber-300" />
            <span>All {totalToolCount} tools are free and work without an account.</span>
          </p>
        </div>
      </aside>

      {/* Right Form Column */}
      <div className="flex min-w-0 flex-col bg-[#e4ece7] dark:bg-[#081217]">
        <div className="flex items-center justify-between gap-3 px-4 py-4 sm:px-8">
          <div className="md:invisible">
            <Brand />
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={goHome}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-emerald-700 dark:text-slate-400 dark:hover:bg-white/[0.06] dark:hover:text-emerald-400"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Back to home</span>
              <span className="sr-only sm:hidden">Back to home</span>
            </button>
            <ThemeToggle />
          </div>
        </div>

        <main id="main-content" className="flex flex-1 items-center justify-center px-4 pb-10 pt-2 sm:px-8">
          <div className="w-full max-w-[440px]">{children}</div>
        </main>
      </div>
    </div>
  );
}
