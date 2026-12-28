"use client";

import { useId } from "react";
import { LOGO_LEAVES, LOGO_TRUNK, LOGO_VIEWBOX } from "@/lib/logo";
import { SITE_NAME } from "@/lib/site";
import { cn } from "@/lib/utils";

/** `mono` draws the whole mark in the current text colour, for coloured backgrounds. */
export function LogoMark({ className, mono = false }: { className?: string; mono?: boolean }) {
  // Each copy needs its own gradient ids: a hidden first copy would otherwise blank the rest.
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");

  return (
    <svg viewBox={LOGO_VIEWBOX} aria-hidden className={cn("shrink-0", className)}>
      {!mono && (
        <defs>
          <linearGradient id={`leaf${id}`} gradientUnits="userSpaceOnUse" x1="780" y1="140" x2="520" y2="500">
            <stop offset="0" stopColor="#4ade80" />
            <stop offset="0.5" stopColor="#10b981" />
            <stop offset="1" stopColor="#0f8a80" />
          </linearGradient>
          {/* Steel on light backgrounds, silver on dark ones. */}
          <linearGradient id={`trunk${id}`} gradientUnits="userSpaceOnUse" x1="648" y1="332" x2="648" y2="618">
            <stop offset="0" className="[stop-color:#475569] dark:[stop-color:#f1f5f9]" />
            <stop offset="1" className="[stop-color:#1e293b] dark:[stop-color:#94a3b8]" />
          </linearGradient>
        </defs>
      )}
      <path d={LOGO_LEAVES} fillRule="evenodd" fill={mono ? "currentColor" : `url(#leaf${id})`} />
      <path d={LOGO_TRUNK} fill={mono ? "currentColor" : `url(#trunk${id})`} />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("font-brand font-bold tracking-tight text-slate-900 dark:text-white", className)}>
      {SITE_NAME}
    </span>
  );
}
