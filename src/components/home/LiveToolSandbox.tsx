"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeftRight,
  ArrowRight,
  Check,
  Copy,
  RefreshCw,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { useStore } from "@/lib/store";
import { allTools } from "@/lib/tools-data";
import { cn } from "@/lib/utils";

type SandboxTab = "json" | "password" | "unit" | "base64";

const INITIAL_JSON = `{
  "user": "guest",
  "id": 1042,
  "status": "online",
  "active": true
}`;

const UNIT_GROUPS: Record<
  "length" | "weight" | "temperature",
  { label: string; units: string[] }
> = {
  length: { label: "Length", units: ["m", "km", "cm", "mi", "ft", "in"] },
  weight: { label: "Weight", units: ["kg", "g", "lb", "oz"] },
  temperature: { label: "Temp", units: ["C", "F", "K"] },
};

const LENGTH_TO_M: Record<string, number> = {
  m: 1,
  km: 1000,
  cm: 0.01,
  mi: 1609.344,
  ft: 0.3048,
  in: 0.0254,
};

const WEIGHT_TO_KG: Record<string, number> = {
  kg: 1,
  g: 0.001,
  lb: 0.45359237,
  oz: 0.0283495231,
};

function convertUnit(
  value: number,
  from: string,
  to: string,
  group: "length" | "weight" | "temperature"
): number {
  if (!Number.isFinite(value)) return 0;
  if (from === to) return value;
  if (group === "length") {
    return (value * LENGTH_TO_M[from]) / LENGTH_TO_M[to];
  }
  if (group === "weight") {
    return (value * WEIGHT_TO_KG[from]) / WEIGHT_TO_KG[to];
  }
  const celsius =
    from === "C" ? value : from === "F" ? ((value - 32) * 5) / 9 : value - 273.15;
  return to === "C" ? celsius : to === "F" ? (celsius * 9) / 5 + 32 : celsius + 273.15;
}

function generateSecurePassword(
  length: number,
  opts: { upper: boolean; lower: boolean; numbers: boolean; symbols: boolean }
): string {
  const pools: string[] = [];
  if (opts.upper) pools.push("ABCDEFGHJKLMNPQRSTUVWXYZ");
  if (opts.lower) pools.push("abcdefghijkmnopqrstuvwxyz");
  if (opts.numbers) pools.push("23456789");
  if (opts.symbols) pools.push("!@#$%&*?-_+=");
  const chars = pools.length > 0 ? pools.join("") : "abcdefghijkmnopqrstuvwxyz23456789";
  const arr = new Uint32Array(length);
  crypto.getRandomValues(arr);
  return Array.from(arr, (n) => chars[n % chars.length]).join("");
}

function encodeBase64Utf8(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin);
}

function decodeBase64Utf8(input: string): string {
  const bin = atob(input.trim());
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function findToolId(toolType: string, categoryId?: string): string | null {
  const found =
    (categoryId
      ? allTools.find((t) => t.toolType === toolType && t.categoryId === categoryId)
      : undefined) ?? allTools.find((t) => t.toolType === toolType);
  return found?.id ?? null;
}

export function LiveToolSandbox() {
  const { openTool } = useStore();
  const prefersReducedMotion = useReducedMotion();
  const [tab, setTab] = useState<SandboxTab>("json");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // JSON Formatter state
  const [jsonInput, setJsonInput] = useState(INITIAL_JSON);
  const jsonResult = useMemo(() => {
    if (!jsonInput.trim()) return { ok: true, output: "", error: "" };
    try {
      const parsed = JSON.parse(jsonInput);
      return { ok: true, output: JSON.stringify(parsed, null, 2), error: "" };
    } catch (err) {
      return {
        ok: false,
        output: "",
        error: err instanceof Error ? err.message : "Invalid JSON syntax",
      };
    }
  }, [jsonInput]);

  // Password Gen state (SSR-safe: populated inside useEffect)
  const [pwLength, setPwLength] = useState(16);
  const [pwOpts, setPwOpts] = useState({
    upper: true,
    lower: true,
    numbers: true,
    symbols: true,
  });
  const [password, setPassword] = useState("");

  const regenPassword = useCallback(
    (len = pwLength, opts = pwOpts) => {
      if (typeof window !== "undefined") {
        setPassword(generateSecurePassword(len, opts));
      }
    },
    [pwLength, pwOpts]
  );

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      regenPassword();
    });
    return () => cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const pwStrength = useMemo(() => {
    const activeSets = Object.values(pwOpts).filter(Boolean).length;
    const score = Math.min(100, pwLength * 3 + activeSets * 12);
    if (score >= 80) return { label: "Very Strong", pct: score, color: "#34d399" };
    if (score >= 60) return { label: "Strong", pct: score, color: "#10b981" };
    return { label: "Moderate", pct: score, color: "#f59e0b" };
  }, [pwLength, pwOpts]);

  // Unit Converter state
  const [unitGroup, setUnitGroup] = useState<"length" | "weight" | "temperature">("length");
  const [unitValue, setUnitValue] = useState("10");
  const [unitFrom, setUnitFrom] = useState("km");
  const [unitTo, setUnitTo] = useState("mi");

  const unitConverted = useMemo(() => {
    const num = parseFloat(unitValue);
    if (!Number.isFinite(num)) return "—";
    const out = convertUnit(num, unitFrom, unitTo, unitGroup);
    return Number(out.toFixed(4)).toLocaleString("en-US", { maximumFractionDigits: 4 });
  }, [unitValue, unitFrom, unitTo, unitGroup]);

  // Base64 state
  const [b64Mode, setB64Mode] = useState<"encode" | "decode">("encode");
  const [b64Input, setB64Input] = useState("ToolsGrove — 100% Client-Side!");
  const b64Result = useMemo(() => {
    if (!b64Input) return { ok: true, output: "", error: "" };
    try {
      const out =
        b64Mode === "encode" ? encodeBase64Utf8(b64Input) : decodeBase64Utf8(b64Input);
      return { ok: true, output: out, error: "" };
    } catch {
      return { ok: false, output: "", error: "Invalid Base64 string" };
    }
  }, [b64Input, b64Mode]);

  const handleCopy = async (text: string, key: string) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      toast.success("Copied to clipboard!");
      setTimeout(() => setCopiedKey(null), 1500);
    } catch {
      toast.error("Copy failed — select and copy manually.");
    }
  };

  const fullToolId = useMemo(() => {
    if (tab === "json") return findToolId("json-formatter", "developer-tools");
    if (tab === "password") return findToolId("password-generator", "security-tools");
    if (tab === "unit") return findToolId("unit-converter", "calculators");
    return findToolId("base64-converter", "converters");
  }, [tab]);

  const tabs: Array<{ id: SandboxTab; label: string }> = [
    { id: "json", label: "JSON Formatter" },
    { id: "password", label: "Password Gen" },
    { id: "unit", label: "Unit Converter" },
    { id: "base64", label: "Base64 Encoder" },
  ];

  const jsonLines = Math.max(5, jsonInput.split("\n").length);

  return (
    <section className="tg-sbx-section relative mx-auto w-full px-4 py-12 sm:px-6 lg:px-8">
      <style>{`
        .tg-sbx-section {
          max-width: 1180px;
        }
        .tg-sbx-shell {
          border-radius: 22px;
          padding: 20px;
          background: rgba(255,255,255,0.94);
          border: 1px solid rgba(16,185,129,0.22);
          box-shadow: 0 20px 48px -24px rgba(6,95,70,0.2);
        }
        .dark .tg-sbx-shell {
          background: linear-gradient(180deg, rgba(10,24,22,0.92) 0%, rgba(6,15,17,0.96) 100%);
          border: 1px solid rgba(110,231,183,0.16);
          box-shadow: 0 26px 60px -26px rgba(0,0,0,0.88), inset 0 1px 0 rgba(236,253,245,0.07);
        }
        .tg-sbx-pill {
          display: inline-flex;
          align-items: center;
          border-radius: 9999px;
          padding: 4px 12px;
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
          font-size: 10.5px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #047857;
          background: #ecfdf5;
          border: 1px solid rgba(52, 211, 153, 0.55);
        }
        .dark .tg-sbx-pill {
          color: #6ee7b7;
          background: rgba(16, 185, 129, 0.12);
          border: 1px solid rgba(52, 211, 153, 0.28);
        }
        .tg-sbx-unit-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 12px;
          align-items: center;
        }
        @media (min-width: 768px) {
          .tg-sbx-unit-grid {
            grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
          }
        }
        .tg-sbx-split {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 16px;
        }
        @media (min-width: 820px) {
          .tg-sbx-pill {
          display: inline-flex;
          align-items: center;
          border-radius: 9999px;
          padding: 4px 12px;
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
          font-size: 10.5px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #047857;
          background: #ecfdf5;
          border: 1px solid rgba(52, 211, 153, 0.55);
        }
        .dark .tg-sbx-pill {
          color: #6ee7b7;
          background: rgba(16, 185, 129, 0.12);
          border: 1px solid rgba(52, 211, 153, 0.28);
        }
        .tg-sbx-unit-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 12px;
          align-items: center;
        }
        @media (min-width: 768px) {
          .tg-sbx-unit-grid {
            grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
          }
        }
        .tg-sbx-split {
            grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
          }
        }
        .tg-sbx-pane {
          border-radius: 14px;
          background: #f8fafc;
          border: 1px solid rgba(203,213,225,0.85);
          overflow: hidden;
        }
        .dark .tg-sbx-pane {
          background: #061011;
          border: 1px solid rgba(110,231,183,0.12);
        }
        .tg-sbx-cta {
          box-shadow: 0 8px 20px -6px rgba(16,185,129,0.55);
        }
        .dark .tg-sbx-cta {
          box-shadow: 0 0 22px -4px rgba(52,211,153,0.68), inset 0 1px 0 rgba(236,253,245,0.42);
        }
      `}</style>

      {/* Section Header */}
      <div className="mb-7 text-center">
        <span className="tg-sbx-pill">
          Live Sandbox
        </span>
        <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          Try a Tool Instantly
        </h2>
        <p className="mx-auto mt-1.5 max-w-lg text-sm text-slate-600 dark:text-slate-300/75">
          Test-drive our client-side utilities right from the homepage in real-time.
        </p>

        {/* Interactive Mode Tabs */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          {tabs.map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={cn(
                  "relative rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors",
                  active
                    ? "border-transparent text-white dark:text-[#04211a]"
                    : "border-slate-200 bg-white text-slate-600 hover:border-emerald-400/50 hover:text-emerald-700 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-slate-300 dark:hover:text-white"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="tg-sbx-active-tab"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 380, damping: 32 }
                    }
                    className="pointer-events-none absolute inset-0 rounded-full bg-emerald-600 shadow-[0_0_18px_-4px_rgba(16,185,129,0.7)] dark:bg-emerald-400"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Workbench */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45 }}
        className="tg-sbx-shell"
      >
        {tab === "json" && (
          <div className="tg-sbx-split">
            <div className="tg-sbx-pane flex flex-col">
              <div className="flex items-center justify-between border-b border-slate-200/80 px-3.5 py-2 dark:border-white/[0.07]">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">Input</span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleCopy(jsonInput, "json-in")}
                    className="inline-flex h-7 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 text-[11px] font-medium text-slate-600 hover:border-emerald-400 hover:text-emerald-700 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-slate-300"
                  >
                    {copiedKey === "json-in" ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    Copy
                  </button>
                  <button
                    type="button"
                    onClick={() => setJsonInput("")}
                    className="inline-flex h-7 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 text-[11px] font-medium text-slate-600 hover:border-rose-400 hover:text-rose-600 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-slate-300"
                  >
                    <Trash2 className="h-3 w-3" />
                    Clear
                  </button>
                </div>
              </div>
              <div className="flex min-h-[168px] flex-1 font-mono text-xs leading-6">
                <div
                  aria-hidden
                  className="select-none border-r border-slate-200/70 bg-slate-100/70 px-2.5 py-3 text-right text-slate-400 dark:border-white/[0.06] dark:bg-white/[0.02] dark:text-slate-600"
                >
                  {Array.from({ length: jsonLines }, (_, i) => (
                    <div key={i}>{i + 1}</div>
                  ))}
                </div>
                <textarea
                  id="sandbox-json-input"
                  name="jsonInput"
                  value={jsonInput}
                  onChange={(e) => setJsonInput(e.target.value)}
                  spellCheck={false}
                  aria-label="Raw JSON input"
                  placeholder='{"key": "value"}'
                  className="w-full resize-none bg-transparent p-3 text-slate-800 outline-none dark:text-emerald-50"
                />
              </div>
            </div>

            <div className="tg-sbx-pane flex flex-col">
              <div className="flex items-center justify-between border-b border-slate-200/80 px-3.5 py-2 dark:border-white/[0.07]">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                  Formatted Output
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(jsonResult.output, "json-out")}
                  disabled={!jsonResult.output}
                  className="inline-flex h-7 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 text-[11px] font-medium text-slate-600 hover:border-emerald-400 hover:text-emerald-700 disabled:opacity-40 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-slate-300"
                >
                  {copiedKey === "json-out" ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  Copy
                </button>
              </div>
              <pre
                className={cn(
                  "min-h-[168px] flex-1 overflow-auto p-3 font-mono text-xs leading-6",
                  jsonResult.ok
                    ? "text-emerald-800 dark:text-emerald-200"
                    : "text-rose-600 dark:text-rose-300"
                )}
              >
                {jsonResult.ok ? jsonResult.output || "// Enter valid JSON on the left" : `Error: ${jsonResult.error}`}
              </pre>
            </div>
          </div>
        )}

        {tab === "password" && (
          <div className="space-y-4">
            <div className="tg-sbx-pane flex flex-wrap items-center gap-3 p-4">
              <code className="min-w-0 flex-1 break-all font-mono text-base font-bold text-slate-900 sm:text-lg dark:text-emerald-200">
                {password || "Generating..."}
              </code>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => regenPassword()}
                  className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:border-emerald-400 dark:border-white/[0.12] dark:bg-white/[0.05] dark:text-slate-200"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Regenerate
                </button>
                <button
                  type="button"
                  onClick={() => handleCopy(password, "pw")}
                  className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-emerald-600 px-3 text-xs font-bold text-white hover:bg-emerald-500 dark:bg-emerald-400 dark:text-[#04211a]"
                >
                  {copiedKey === "pw" ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  Copy
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-1 items-center gap-3">
                <label
                  htmlFor="sandbox-pw-len"
                  className="shrink-0 font-mono text-xs font-semibold text-slate-600 dark:text-slate-300"
                >
                  Length: {pwLength}
                </label>
                <input
                  id="sandbox-pw-len"
                  name="passwordLength"
                  type="range"
                  min={8}
                  max={40}
                  value={pwLength}
                  onChange={(e) => {
                    const next = Number(e.target.value);
                    setPwLength(next);
                    regenPassword(next, pwOpts);
                  }}
                  className="flex-1 accent-emerald-500"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    ["upper", "A-Z"],
                    ["lower", "a-z"],
                    ["numbers", "0-9"],
                    ["symbols", "!@#"],
                  ] as const
                ).map(([key, label]) => {
                  const on = pwOpts[key];
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        const next = { ...pwOpts, [key]: !on };
                        if (!Object.values(next).some(Boolean)) return;
                        setPwOpts(next);
                        regenPassword(pwLength, next);
                      }}
                      className={cn(
                        "rounded-lg border px-2.5 py-1 font-mono text-xs font-semibold transition-colors",
                        on
                          ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-700 dark:text-emerald-200"
                          : "border-slate-200 bg-transparent text-slate-500 dark:border-white/[0.1] dark:text-slate-400"
                      )}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <span className="h-2 w-16 overflow-hidden rounded-full bg-slate-200 dark:bg-white/[0.08]">
                  <span
                    className="block h-full rounded-full transition-all"
                    style={{ width: `${pwStrength.pct}%`, backgroundColor: pwStrength.color }}
                  />
                </span>
                <span className="font-mono text-[11px] font-semibold" style={{ color: pwStrength.color }}>
                  {pwStrength.label}
                </span>
              </div>
            </div>
          </div>
        )}

        {tab === "unit" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              {(["length", "weight", "temperature"] as const).map((grp) => (
                <button
                  key={grp}
                  type="button"
                  onClick={() => {
                    setUnitGroup(grp);
                    setUnitFrom(UNIT_GROUPS[grp].units[0]);
                    setUnitTo(UNIT_GROUPS[grp].units[1]);
                  }}
                  className={cn(
                    "rounded-lg border px-3 py-1 text-xs font-semibold transition-colors",
                    unitGroup === grp
                      ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-700 dark:text-emerald-200"
                      : "border-slate-200 text-slate-600 dark:border-white/[0.1] dark:text-slate-300"
                  )}
                >
                  {UNIT_GROUPS[grp].label}
                </button>
              ))}
            </div>

            <div className="tg-sbx-unit-grid">
              <div className="tg-sbx-pane flex items-center gap-2 p-2.5">
                <input
                  id="sandbox-unit-val"
                  name="unitValue"
                  type="number"
                  value={unitValue}
                  onChange={(e) => setUnitValue(e.target.value)}
                  aria-label="Value to convert"
                  className="min-w-0 flex-1 bg-transparent px-2 font-mono text-lg font-bold text-slate-900 outline-none dark:text-white"
                />
                <select
                  id="sandbox-unit-from"
                  name="unitFrom"
                  aria-label="From unit"
                  value={unitFrom}
                  onChange={(e) => setUnitFrom(e.target.value)}
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-mono text-xs font-bold text-slate-800 outline-none dark:border-white/[0.12] dark:bg-[#0a1616] dark:text-emerald-200"
                >
                  {UNIT_GROUPS[unitGroup].units.map((u) => (
                    <option key={u} value={u}>
                      {u}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                aria-label="Swap units"
                onClick={() => {
                  setUnitFrom(unitTo);
                  setUnitTo(unitFrom);
                }}
                className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-300/60 bg-emerald-50 text-emerald-700 transition-transform hover:scale-105 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-300"
              >
                <ArrowLeftRight className="h-4 w-4" />
              </button>

              <div className="tg-sbx-pane flex items-center gap-2 p-2.5">
                <div className="min-w-0 flex-1 truncate px-2 font-mono text-lg font-bold text-emerald-700 dark:text-emerald-300">
                  {unitConverted}
                </div>
                <select
                  id="sandbox-unit-to"
                  name="unitTo"
                  aria-label="To unit"
                  value={unitTo}
                  onChange={(e) => setUnitTo(e.target.value)}
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-mono text-xs font-bold text-slate-800 outline-none dark:border-white/[0.12] dark:bg-[#0a1616] dark:text-emerald-200"
                >
                  {UNIT_GROUPS[unitGroup].units.map((u) => (
                    <option key={u} value={u}>
                      {u}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}

        {tab === "base64" && (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              {(["encode", "decode"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    setB64Mode(m);
                    if (b64Result.ok && b64Result.output) {
                      setB64Input(b64Result.output);
                    }
                  }}
                  className={cn(
                    "rounded-lg border px-3 py-1 text-xs font-semibold capitalize transition-colors",
                    b64Mode === m
                      ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-700 dark:text-emerald-200"
                      : "border-slate-200 text-slate-600 dark:border-white/[0.1] dark:text-slate-300"
                  )}
                >
                  {m}
                </button>
              ))}
            </div>

            <div className="tg-sbx-split">
              <div className="tg-sbx-pane flex flex-col">
                <div className="border-b border-slate-200/80 px-3.5 py-2 text-xs font-bold text-slate-700 dark:border-white/[0.07] dark:text-slate-200">
                  {b64Mode === "encode" ? "Plain Text" : "Base64 Input"}
                </div>
                <textarea
                  id="sandbox-b64-input"
                  name="base64Input"
                  value={b64Input}
                  onChange={(e) => setB64Input(e.target.value)}
                  rows={4}
                  aria-label="Base64 input"
                  className="w-full resize-none bg-transparent p-3 font-mono text-xs text-slate-800 outline-none dark:text-emerald-50"
                />
              </div>

              <div className="tg-sbx-pane flex flex-col">
                <div className="flex items-center justify-between border-b border-slate-200/80 px-3.5 py-2 dark:border-white/[0.07]">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                    {b64Mode === "encode" ? "Base64 Output" : "Decoded Text"}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(b64Result.output, "b64")}
                    disabled={!b64Result.output}
                    className="inline-flex h-7 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 text-[11px] font-medium text-slate-600 hover:border-emerald-400 disabled:opacity-40 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-slate-300"
                  >
                    {copiedKey === "b64" ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    Copy
                  </button>
                </div>
                <pre
                  className={cn(
                    "min-h-[96px] flex-1 overflow-auto whitespace-pre-wrap break-all p-3 font-mono text-xs",
                    b64Result.ok
                      ? "text-emerald-800 dark:text-emerald-200"
                      : "text-rose-600 dark:text-rose-300"
                  )}
                >
                  {b64Result.ok ? b64Result.output : b64Result.error}
                </pre>
              </div>
            </div>
          </div>
        )}

        {/* Footer Status Strip & Open Full Tool Button */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/70 pt-3.5 dark:border-white/[0.07]">
          <p className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-emerald-200/85">
            <span
              aria-hidden
              className={cn(
                "h-2 w-2 rounded-full",
                tab === "json" && !jsonResult.ok
                  ? "bg-rose-500"
                  : tab === "base64" && !b64Result.ok
                    ? "bg-rose-500"
                    : "bg-emerald-500 shadow-[0_0_8px_rgba(52,211,153,0.9)]"
              )}
            />
            {tab === "json"
              ? jsonResult.ok
                ? "Valid JSON · Formatted locally (0ms)"
                : "Syntax issue · Fix JSON on the left"
              : tab === "password"
                ? "Generated via Web Crypto API · Zero uploads"
                : tab === "unit"
                  ? "Instant local math conversion · Zero server calls"
                  : b64Result.ok
                    ? "UTF-8 safe Base64 · Processed locally"
                    : "Invalid Base64 input"}
          </p>

          <button
            type="button"
            disabled={!fullToolId}
            onClick={() => fullToolId && openTool(fullToolId)}
            className="tg-sbx-cta group inline-flex h-9 items-center gap-1.5 rounded-xl bg-emerald-600 px-4 text-xs font-bold text-white transition-all hover:bg-emerald-500 active:scale-95 disabled:opacity-50 dark:bg-emerald-400 dark:text-[#04211a] dark:hover:bg-emerald-300"
          >
            <span>Open Full Tool</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </motion.div>
    </section>
  );
}
