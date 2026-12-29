"use client";

import { ArrowLeft, Cookie, FileText, Info, Lock, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { navigate } from "@/lib/routes";
import { useStore } from "@/lib/store";
import { categories, totalToolCount } from "@/lib/tools-data";

interface PageSection {
  title: string;
  body: string[];
  bullets?: string[];
}

function InfoPageLayout({
  badge,
  title,
  subtitle,
  updated,
  icon: Icon,
  sections,
  footerNote,
}: {
  badge: string;
  title: string;
  subtitle: string;
  updated?: string;
  icon: React.ComponentType<{ className?: string }>;
  sections: PageSection[];
  footerNote?: React.ReactNode;
}) {
  const { goHome } = useStore();

  return (
    <div className="min-h-[70vh] bg-slate-50/70 pb-16 dark:bg-[#071016]">
      <section className="relative -mt-[84px] overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-emerald-50/80 via-emerald-50/25 to-slate-50/70 pt-[84px] dark:border-white/[0.07] dark:from-[#081d18] dark:via-[#071618] dark:to-[#071016]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_48%_75%_at_12%_65%,rgb(16_185_129/0.12),transparent_70%)] dark:bg-[radial-gradient(ellipse_48%_80%_at_12%_65%,rgb(16_185_129/0.16),transparent_70%)]"
        />
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid-pattern-sm opacity-45 dark:opacity-25" />
        <div className="relative mx-auto w-full max-w-5xl px-4 pb-8 pt-6 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={goHome}
            className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-emerald-700 dark:text-slate-400 dark:hover:text-emerald-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </button>

          <div className="flex items-start gap-4">
            <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border border-emerald-200 bg-emerald-100/90 text-emerald-700 shadow-sm sm:h-14 sm:w-14 dark:border-emerald-500/25 dark:bg-emerald-500/15 dark:text-emerald-400">
              <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
            </div>
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-300">
                {badge}
              </span>
              <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                {title}
              </h1>
              <p className="mt-1.5 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-400">
                {subtitle}
              </p>
              {updated && (
                <p className="mt-2 text-xs font-medium text-slate-500 dark:text-slate-500">
                  Last updated: {updated}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-5xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="space-y-5">
          {sections.map((section) => (
            <section
              key={section.title}
              className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-white/[0.08] dark:bg-[#0d1822]"
            >
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">{section.title}</h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {section.body.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
                {section.bullets && (
                  <ul className="ml-5 list-disc space-y-1.5 pt-1">
                    {section.bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
        </div>

        {footerNote && <div className="mt-8">{footerNote}</div>}
      </div>
    </div>
  );
}

export function AboutView() {
  const { openContact, openRequestToolModal } = useStore();

  return (
    <InfoPageLayout
      badge="About ToolsGrove"
      title="Simple, private online tools for everyone"
      subtitle={`ToolsGrove brings ${totalToolCount} everyday utilities across ${categories.length} categories into one fast, browser-based workspace.`}
      icon={Info}
      sections={[
        {
          title: "Our Mission",
          body: [
            "Most utility websites bury simple tools under pop-ups, paywalls, and forced sign-ups. ToolsGrove exists to provide clean, dependable tools that open instantly and respect your privacy.",
          ],
        },
        {
          title: "Built Around Privacy & Speed",
          body: [
            "Every calculator, PDF utility, converter, image processor, and developer tool runs directly inside your browser whenever possible.",
          ],
          bullets: [
            "Client-side processing — files and text you enter into tools stay on your device.",
            "No mandatory account — open any tool and use it right away.",
            "Clean, responsive interface tuned for desktop, tablet, and mobile screens.",
            "Optional free account solely to sync your favorite tools across devices.",
          ],
        },
        {
          title: "What We Offer",
          body: [
            `Our catalogue spans ${categories.length} focused categories including Calculators, PDF Tools, Converters, Text Utilities, Web & SEO, Developer Tools, Finance, Health & Fitness, Education, Generators, Date & Time, Image Tools, Security & Crypto, Data & Analysis, and Miscellaneous utilities.`,
          ],
        },
      ]}
      footerNote={
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-emerald-200/80 bg-emerald-50/70 p-6 sm:flex-row sm:items-center dark:border-emerald-500/25 dark:bg-emerald-950/25">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Have an idea for a tool?
              </h3>
              <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">
                Tell us what would save you time and we&apos;ll consider adding it next.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button onClick={() => navigate("/tools")} className="rounded-xl bg-emerald-600 text-white hover:bg-emerald-700">
              <Zap className="h-4 w-4" />
              Browse Tools
            </Button>
            <Button variant="outline" onClick={openRequestToolModal} className="rounded-xl">
              Request a Tool
            </Button>
            <Button variant="outline" onClick={openContact} className="rounded-xl">
              Contact Us
            </Button>
          </div>
        </div>
      }
    />
  );
}

export function PrivacyView() {
  return (
    <InfoPageLayout
      badge="Legal"
      title="Privacy Policy"
      subtitle="Clear, plain-English details about what stays on your device and what is stored when you interact with optional server features."
      updated="December 2026"
      icon={ShieldCheck}
      sections={[
        {
          title: "1. Client-Side Tool Processing",
          body: [
            "ToolsGrove utilities run directly inside your web browser. Text, numbers, PDFs, images, code, and files entered into tools are processed locally and are not uploaded to our servers.",
          ],
        },
        {
          title: "2. Information You Voluntarily Submit",
          body: ["We only store data when you explicitly choose to use an account or form feature:"],
          bullets: [
            "Optional Account: your display name, email address, securely hashed password (PBKDF2-SHA512), and synced favorite tool IDs.",
            "Reviews: the display name, star rating, and comment you submit on a tool page.",
            "Contact & Tool Requests: the details you enter in the contact form or tool request form.",
            "Newsletter: your email address if you subscribe to updates (you can unsubscribe at any time).",
          ],
        },
        {
          title: "3. Browser Storage & Cookies",
          body: [
            "Favorites and recently used tools are stored locally in your browser's localStorage when signed out. A single HttpOnly, SameSite=Lax signed session cookie (tg_session) is set only when you sign in to an account.",
          ],
        },
        {
          title: "4. Security & Data Deletion",
          body: [
            "Passwords are never stored in plain text. You may permanently delete your account and synced favorites at any time from your Account page.",
          ],
        },
        {
          title: "5. Third-Party Advertising & Analytics",
          body: [
            "ToolsGrove does not sell your personal information and avoids invasive cross-site tracking. If you have privacy questions, please reach out through our Contact page.",
          ],
        },
      ]}
      footerNote={
        <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-600 dark:border-white/[0.08] dark:bg-[#0d1822] dark:text-slate-300">
          <Lock className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          <span>Questions about your data?</span>
          <button
            type="button"
            onClick={() => navigate("/contact")}
            className="font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
          >
            Contact us →
          </button>
        </div>
      }
    />
  );
}

export function TermsView() {
  return (
    <InfoPageLayout
      badge="Legal"
      title="Terms of Service"
      subtitle="Simple ground rules for using ToolsGrove and our free online utilities."
      updated="December 2026"
      icon={FileText}
      sections={[
        {
          title: "1. Free Use License",
          body: [
            "ToolsGrove tools are free for personal, educational, and commercial use. You may use outputs generated by our calculators, converters, generators, and utilities without attribution.",
          ],
        },
        {
          title: "2. Acceptable Use",
          body: ["When using optional community features (accounts, reviews, contact forms, or APIs), you agree not to:"],
          bullets: [
            "Submit spam, malicious payloads, or unlawful content.",
            "Attempt to disrupt, scrape aggressively, or bypass rate limits and authentication controls.",
            "Impersonate another person or submit deceptive reviews.",
          ],
        },
        {
          title: "3. Accuracy & Disclaimer",
          body: [
            "Tools are provided 'as is' without warranties of any kind. Always independently verify critical financial, medical, legal, cryptographic, or production outputs before relying on them.",
          ],
        },
        {
          title: "4. Account Responsibility",
          body: [
            "If you create an account, you are responsible for keeping your password confidential. We reserve the right to remove accounts or reviews that violate these terms.",
          ],
        },
        {
          title: "5. Updates to These Terms",
          body: [
            "We may update these terms periodically as ToolsGrove grows. Continued use of the site after updates constitutes acceptance of the revised terms.",
          ],
        },
      ]}
    />
  );
}

export function CookiesView() {
  return (
    <InfoPageLayout
      badge="Legal"
      title="Cookie Policy"
      subtitle="ToolsGrove keeps cookies and browser storage strictly minimal and transparent."
      updated="December 2026"
      icon={Cookie}
      sections={[
        {
          title: "1. Strictly Necessary Session Cookie",
          body: [
            "When you sign in to an optional ToolsGrove account, we set a single signed HttpOnly cookie named tg_session. It keeps you authenticated for up to 7 days and is deleted when you sign out.",
          ],
        },
        {
          title: "2. Local Browser Storage",
          body: ["To improve usability without requiring an account, your browser stores:"],
          bullets: [
            "toolsgrove-state — your local favorite tools and recently used tool list.",
            "toolsgrove-cookie-consent — remembers that you dismissed the privacy notice.",
            "theme — remembers your light or dark appearance preference.",
          ],
        },
        {
          title: "3. Managing or Clearing Storage",
          body: [
            "You can clear cookies and local storage at any time via your browser settings. Clearing them will sign you out and reset locally saved preferences without affecting the tools themselves.",
          ],
        },
      ]}
    />
  );
}
