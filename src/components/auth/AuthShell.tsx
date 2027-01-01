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
    <div className="mb-4">
      <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
        {title}
      </h1>
      <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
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
    <div className="tg-auth-shell">
      <style>{`
        .tg-auth-shell {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          width: 100%;
          max-width: 100%;
          min-height: 100dvh;
          overflow-x: hidden;
          background: #e4ece7;
        }
        .dark .tg-auth-shell {
          background: #081217;
        }
        .tg-auth-aside {
          display: none;
          position: relative;
          min-width: 0;
          height: 100dvh;
          position: sticky;
          top: 0;
          flex-direction: column;
          justify-content: space-between;
          gap: clamp(16px, 3vh, 32px);
          overflow: hidden;
          padding: clamp(20px, 3.8vh, 44px) clamp(24px, 3.5vw, 56px);
          background: linear-gradient(135deg, #06211a 0%, #041713 55%, #06201a 100%);
          color: #ffffff;
        }
        .tg-auth-right {
          display: flex;
          flex-direction: column;
          min-width: 0;
          width: 100%;
          min-height: 100dvh;
          overflow-x: hidden;
          background: #e4ece7;
        }
        .dark .tg-auth-right {
          background: #081217;
        }
        .tg-auth-topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          width: 100%;
          flex-shrink: 0;
          padding: clamp(12px, 2vh, 20px) clamp(16px, 2.6vw, 32px);
        }
        .tg-auth-mobile-brand {
          display: flex;
          min-width: 0;
        }
        .tg-auth-main {
          display: flex;
          flex: 1;
          align-items: center;
          justify-content: center;
          min-width: 0;
          width: 100%;
          padding: 0 clamp(16px, 3vw, 36px) clamp(20px, 3.2vh, 36px);
        }
        .tg-auth-card {
          width: 100%;
          max-width: 420px;
          min-width: 0;
        }
        .tg-auth-hero-title {
          font-size: clamp(1.85rem, 3.2vw, 3.1rem);
          line-height: 1.08;
        }
        .tg-auth-benefits {
          margin-top: clamp(18px, 3vh, 36px);
          display: flex;
          flex-direction: column;
          gap: clamp(12px, 2.1vh, 20px);
        }
        @media (min-width: 768px) {
          .tg-auth-shell {
            grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
          }
          .tg-auth-aside {
            display: flex;
          }
          .tg-auth-mobile-brand {
            display: none;
          }
          .tg-auth-topbar {
            justify-content: flex-end;
          }
        }
        @media (min-width: 1280px) {
          .tg-auth-shell {
            grid-template-columns: minmax(0, 1.08fr) minmax(0, 1fr);
          }
        }
      `}</style>

      {/* Left Brand Panel */}
      <aside className="tg-auth-aside">
        <AuthPanelBackdrop />

        <div className="relative">
          <Brand inverted />
        </div>

        <div className="relative w-full max-w-lg">
          <h2 className="tg-auth-hero-title font-extrabold tracking-tight">
            Your <span className="text-emerald-400">tools</span>, right where you left them.
          </h2>

          <ul className="tg-auth-benefits">
            {BENEFITS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex items-start gap-3.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-500/10 text-emerald-400 shadow-inner">
                  <Icon className="h-[17px] w-[17px]" />
                </span>
                <span className="min-w-0 pt-0.5">
                  <span className="block text-sm font-semibold text-white">{title}</span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-emerald-100/70 sm:text-[13px]">
                    {text}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-100/90 backdrop-blur-sm">
            <Zap className="h-3.5 w-3.5 shrink-0 fill-amber-300 text-amber-300" />
            <span>All {totalToolCount} tools are free and work without an account.</span>
          </p>
        </div>
      </aside>

      {/* Right Form Column */}
      <div className="tg-auth-right">
        <div className="tg-auth-topbar">
          <div className="tg-auth-mobile-brand">
            <Brand />
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={goHome}
              className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-emerald-700 dark:text-slate-400 dark:hover:bg-white/[0.06] dark:hover:text-emerald-400"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" />
              <span>Back to home</span>
            </button>
            <ThemeToggle className="shrink-0" />
          </div>
        </div>

        <main id="main-content" className="tg-auth-main">
          <div className="tg-auth-card">{children}</div>
        </main>
      </div>
    </div>
  );
}
