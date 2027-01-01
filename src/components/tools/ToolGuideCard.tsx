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

const BASIC_CALC_GUIDE: GuideConfig = {
  steps: [
    "Tap the numeric keypad or type digits directly using your keyboard.",
    "Use +, −, ×, ÷, or % to build expressions, then press = or Enter.",
    "Switch to the History Drawer tab to view or restore past results.",
  ],
  refTitle: "Quick Tips",
  rows: [
    { code: "Keys", symbol: "•", label: "Keyboard: 0–9, +, −, *, /, Enter, Esc" },
    { code: "Drawer", symbol: "•", label: "Tap any saved entry to load its result" },
    { code: "Chain", symbol: "•", label: "Press an operator after = to keep calculating" },
    { code: "Local", symbol: "•", label: "All math executes privately in your browser" },
  ],
};

const SCIENTIFIC_CALC_GUIDE: GuideConfig = {
  steps: [
    "Toggle DEG or RAD mode above the display before running sin, cos, or tan.",
    "Tap the scientific keypad, Quick Constants, or type directly on your keyboard.",
    "Click any entry in History & Tape to restore its result, or export via Actions.",
  ],
  refTitle: "Quick Tips",
  rows: [
    { code: "Keys", symbol: "•", label: "Keyboard: 0–9, +, −, *, /, (, ), ^, Enter, Esc" },
    { code: "Memory", symbol: "•", label: "Use M+ to add, MR to recall, and MC to clear" },
    { code: "Tape", symbol: "•", label: "Click any History & Tape item to reuse its value" },
    { code: "Local", symbol: "•", label: "All math executes privately in your browser" },
  ],
};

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
    tool.toolType === "basic-calculator"
      ? BASIC_CALC_GUIDE
      : tool.toolType === "scientific-calculator"
        ? SCIENTIFIC_CALC_GUIDE
        : tool.toolType === "url-encoder"
          ? URL_GUIDE
          : CATEGORY_GUIDES[tool.categoryId] ?? DEFAULT_GUIDE;

  return (
    <div className="grid h-full grid-cols-1 gap-5 md:grid-cols-2">
      {/* Card 1: How to use */}
      <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_2px_12px_-4px_rgba(15,23,42,0.06)] sm:p-6 dark:border-white/[0.08] dark:bg-[#0a1616]">
        <h2 className="text-[15px] font-bold tracking-tight text-slate-900 dark:text-white">
          How to use {tool.name}
        </h2>
        <ol className="mt-4 space-y-3.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300/85">
          {guide.steps.map((step, i) => (
            <li key={step} className="flex items-start gap-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-50 font-mono text-[11px] font-bold text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-500/12 dark:text-emerald-300">
                {i + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
        <p className="mt-auto flex items-start gap-2 rounded-xl border border-emerald-200/70 bg-emerald-50/60 px-3 py-2 text-xs text-emerald-800 dark:border-emerald-500/20 dark:bg-emerald-500/8 dark:text-emerald-300/90" style={{ marginTop: "1.25rem" }}>
          <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          <span>
            <strong>100% Client-Side:</strong> Processing happens locally — your data never leaves your browser.
          </span>
        </p>
      </div>

      {/* Card 2: Quick Tips / Reference */}
      <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_2px_12px_-4px_rgba(15,23,42,0.06)] sm:p-6 dark:border-white/[0.08] dark:bg-[#0a1616]">
        <h3 className="text-[15px] font-bold tracking-tight text-slate-900 dark:text-white">
          {guide.refTitle}
        </h3>
        <ul className="mt-4 space-y-3.5 text-sm">
          {guide.rows.map((row) => (
            <li
              key={row.code}
              className="flex items-start gap-3 border-b border-slate-100 pb-3 last:border-b-0 last:pb-0 dark:border-white/[0.06]"
            >
              <code className="mt-0.5 shrink-0 rounded-md border border-emerald-500/25 bg-emerald-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-500/10 dark:text-emerald-300">
                {row.code}
              </code>
              <span className="text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300/85">
                {tool.toolType === "url-encoder" ? `${row.symbol} ${row.label}` : row.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
