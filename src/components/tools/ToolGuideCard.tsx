"use client";

import { Lock } from "lucide-react";
import type { Tool } from "@/lib/tools-data";

interface ReferenceRow {
  code: string;
  symbol: string;
  label: string;
}

interface GuideConfig {
  steps: string[];
  refTitle: string;
  rows: ReferenceRow[];
}

const URL_GUIDE: GuideConfig = {
  steps: [
    "Paste your plain or percent-encoded URL text into the input box.",
    "Click Encode URL or Decode URL to convert instantly.",
    "Use the quick actions above or export toolbar below to copy, download, or print results.",
  ],
  refTitle: "Common URL Encoded Characters",
  rows: [
    { code: "%20", symbol: "\u00A0", label: "[Space]" },
    { code: "%2F", symbol: "/", label: "[Slash]" },
    { code: "%3F", symbol: "?", label: "[Question]" },
    { code: "%26", symbol: "&", label: "[Ampersand]" },
    { code: "%3D", symbol: "=", label: "[Equals]" },
    { code: "%3A", symbol: ":", label: "[Colon]" },
  ],
};

const CATEGORY_GUIDES: Record<string, GuideConfig> = {
  calculators: {
    steps: [
      "Enter your values in the labeled input fields above.",
      "Results recalculate automatically as you type or update options.",
      "Copy, download, or print the output using the Export & Actions bar.",
    ],
    refTitle: "Quick Tips",
    rows: [
      { code: "Tip 1", symbol: "•", label: "Use decimals or whole numbers freely" },
      { code: "Tip 2", symbol: "•", label: "Double-check units before exporting" },
      { code: "Tip 3", symbol: "•", label: "All math executes locally in your browser" },
    ],
  },
  "pdf-tools": {
    steps: [
      "Select or drag your PDF/image files into the tool area above.",
      "Configure page ranges, rotation, margins, or output options.",
      "Process and download the resulting PDF directly to your device.",
    ],
    refTitle: "PDF Privacy Checklist",
    rows: [
      { code: "Local", symbol: "•", label: "Files are never uploaded to any server" },
      { code: "Quality", symbol: "•", label: "Vector text & metadata stay intact" },
      { code: "Limits", symbol: "•", label: "Best performance under 50 MB per file" },
    ],
  },
  converters: {
    steps: [
      "Choose your source and target format or conversion mode.",
      "Paste data or upload a file in the input panel above.",
      "Copy or download the converted result instantly.",
    ],
    refTitle: "Conversion Tips",
    rows: [
      { code: "UTF-8", symbol: "•", label: "Standard encoding supported everywhere" },
      { code: "Clean", symbol: "•", label: "Validate structured data before converting" },
      { code: "Fast", symbol: "•", label: "Instant local browser transformation" },
    ],
  },
  "developer-tools": {
    steps: [
      "Paste your code, JSON, regex pattern, or token above.",
      "Adjust formatting, flags, or encoding options as needed.",
      "Copy the validated output or export it directly from the toolbar.",
    ],
    refTitle: "Developer Notes",
    rows: [
      { code: "Keys", symbol: "•", label: "Press Ctrl/Cmd + K to switch tools fast" },
      { code: "Safe", symbol: "•", label: "Secrets & tokens stay inside your browser" },
      { code: "Share", symbol: "•", label: "Save frequent utilities to Favorites" },
    ],
  },
  "security-tools": {
    steps: [
      "Enter the text, password, or hash input above.",
      "Choose your preferred mode, algorithm, or strength setting.",
      "Copy the output or clear your input when finished.",
    ],
    refTitle: "Security Best Practices",
    rows: [
      { code: "Local", symbol: "•", label: "Inputs never leave your device" },
      { code: "SHA256", symbol: "•", label: "Prefer SHA-256/512 over MD5 for integrity" },
      { code: "Length", symbol: "•", label: "Use 16+ unique characters for passwords" },
    ],
  },
  "image-tools": {
    steps: [
      "Upload a PNG, JPG, or WebP image from your device.",
      "Adjust compression quality, dimensions, rotation, or filters.",
      "Preview the result and download your optimized image.",
    ],
    refTitle: "Format Guide",
    rows: [
      { code: "WebP", symbol: "•", label: "Smallest web size with sharp quality" },
      { code: "PNG", symbol: "•", label: "Best for transparency & crisp UI assets" },
      { code: "JPEG", symbol: "•", label: "Ideal for photographs at 70–85% quality" },
    ],
  },
  "text-tools": {
    steps: [
      "Type or paste your text directly into the editor above.",
      "Pick a transformation or inspect live word/character counts.",
      "Copy or download the cleaned text in one click.",
    ],
    refTitle: "Formatting Shortcuts",
    rows: [
      { code: "Clean", symbol: "•", label: "Strip extra whitespace & duplicate lines" },
      { code: "Export", symbol: "•", label: "Download plain TXT or JSON results" },
      { code: "Local", symbol: "•", label: "Works offline once the page is loaded" },
    ],
  },
};

const DEFAULT_GUIDE: GuideConfig = {
  steps: [
    "Enter your input values or paste your text into the tool above.",
    "The output updates instantaneously right in your browser.",
    "Use the Export & Actions toolbar to copy, download, or print your result.",
  ],
  refTitle: "Why ToolsGrove",
  rows: [
    { code: "Free", symbol: "•", label: "No account or subscription required" },
    { code: "Private", symbol: "•", label: "Client-side local processing" },
    { code: "Fast", symbol: "•", label: "Zero uploads, instant output" },
  ],
};

export function ToolGuideCard({ tool }: { tool: Tool }) {
  const guide =
    tool.toolType === "url-encoder"
      ? URL_GUIDE
      : CATEGORY_GUIDES[tool.categoryId] ?? DEFAULT_GUIDE;

  return (
    <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_2px_12px_-4px_rgba(15,23,42,0.06)] sm:p-6 dark:border-white/[0.08] dark:bg-[#0e1b22]">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            How to use {tool.name}
          </h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300/85">
            {guide.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <p className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200/70 bg-amber-50/60 px-3 py-2 text-xs text-amber-800 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-300">
            <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <span>
              <strong>100% Client-Side:</strong> Processing happens locally in your browser — your data never leaves your device.
            </span>
          </p>
        </div>

        <div className="md:border-l md:border-slate-100 md:pl-6 dark:md:border-white/[0.07]">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            {guide.refTitle}
          </h3>
          <ul className="mt-3 space-y-2.5 text-sm">
            {guide.rows.map((row) => (
              <li
                key={row.code}
                className="grid grid-cols-[64px_18px_1fr] items-center gap-2 text-xs sm:text-sm"
              >
                <code className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                  {row.code}
                </code>
                <span className="text-center font-semibold text-slate-400">
                  {tool.toolType === "url-encoder" ? `→ ${row.symbol}` : row.symbol}
                </span>
                <span className="text-slate-600 dark:text-slate-300">{row.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
