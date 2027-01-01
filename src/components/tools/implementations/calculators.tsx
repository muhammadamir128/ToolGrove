"use client";

import { useState, useMemo, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Plus, X, RotateCcw, History, PlusCircle,
  Trash2, Droplet, Heart, Moon, BarChart3,
  Calculator as CalculatorIcon, Copy, Check, Download, Printer, Share2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select, SelectTrigger, SelectContent, SelectItem, SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import {
  CopyButton, DownloadButton, ToolField, ToolResult,
  ToolToolbar, ToolSection, InfoBanner, NumberInput,
} from "./shared";
import {
  BarChart, Bar, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";

const CARD = "rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900";

// Safe eval for calculator expressions
function safeEval(expr: string): number {
  try {
    const cleaned = expr
      .replace(/×/g, "*")
      .replace(/÷/g, "/")
      .replace(/−/g, "-")
      .replace(/π/g, String(Math.PI))
      .replace(/(?<![a-zA-Z])e(?![a-zA-Z])/g, String(Math.E))
      .replace(/√\(([^)]+)\)/g, "Math.sqrt($1)")
      .replace(/√([\d.]+)/g, "Math.sqrt($1)")
      .replace(/sin\(/g, "Math.sin(Math.PI/180*")
      .replace(/cos\(/g, "Math.cos(Math.PI/180*")
      .replace(/tan\(/g, "Math.tan(Math.PI/180*")
      .replace(/log\(/g, "Math.log10(")
      .replace(/ln\(/g, "Math.log(")
      .replace(/(\d+(?:\.\d+)?)\^(\d+(?:\.\d+)?)/g, "Math.pow($1,$2)")
      .replace(/(\d+(?:\.\d+)?)!/g, (m, n) => String(factorial(Number(n))));
    const result = new Function("return " + cleaned)();
    if (typeof result !== "number" || !isFinite(result)) return NaN;
    return result;
  } catch {
    return NaN;
  }
}

function factorial(n: number): number {
  if (n < 0 || !Number.isInteger(n)) return NaN;
  if (n > 170) return Infinity;
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}

function fmt(n: number, decimals = 2): string {
  if (!isFinite(n) || isNaN(n)) return "—";
  if (Math.abs(n) >= 1e9 || (Math.abs(n) > 0 && Math.abs(n) < 1e-4)) {
    return n.toExponential(4);
  }
  return n.toLocaleString(undefined, { maximumFractionDigits: decimals });
}

function fmtMoney(n: number, decimals = 2): string {
  if (!isFinite(n) || isNaN(n)) return "—";
  return n.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

/* =========================================================
   1. BASIC CALCULATOR
========================================================= */
interface HistoryEntry {
  id: number;
  time: string;
  expr: string;
  result: string;
  raw: string;
}

function BasicCalculator() {
  const [display, setDisplay] = useState("0");
  const [expression, setExpression] = useState("");
  const [lastExpr, setLastExpr] = useState("");
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [justEvaluated, setJustEvaluated] = useState(false);
  const [activeTab, setActiveTab] = useState<"calc" | "history">("calc");
  const [copied, setCopied] = useState(false);
  const [exporting, setExporting] = useState(false);

  const stripCommas = (val: string) => val.replace(/,/g, "");

  const inputDigit = (d: string) => {
    setDisplay((prev) => {
      const base = justEvaluated ? "0" : prev;
      if (d === ".") {
        if (stripCommas(base).includes(".")) return base;
        return base + ".";
      }
      if (base === "0" || base === "—") return d;
      if (base === "-0") return "-" + d;
      return base + d;
    });
    if (justEvaluated) setJustEvaluated(false);
  };

  const inputOperator = (op: string) => {
    const sym = op === "*" ? "×" : op === "/" ? "÷" : op === "-" ? "−" : op;
    const cleanDisplay = stripCommas(display);
    if (expression && !justEvaluated && display === "0") {
      setExpression(expression.replace(/[+−×÷]\s*$/, sym + " "));
      return;
    }
    const base = expression ? expression + cleanDisplay : cleanDisplay;
    setExpression(base + " " + sym + " ");
    setDisplay("0");
    setJustEvaluated(false);
  };

  const calculate = () => {
    const cleanDisplay = stripCommas(display);
    const full = (expression + cleanDisplay).trim();
    if (!full) return;
    const result = safeEval(full);
    if (isNaN(result)) {
      toast.error("Invalid expression");
      return;
    }
    const formatted = fmt(result, 8);
    const time = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    setHistory((h) =>
      [{ id: Date.now(), time, expr: full, result: formatted, raw: stripCommas(formatted) }, ...h].slice(0, 20)
    );
    setLastExpr(`${full} = ${formatted}`);
    setDisplay(formatted);
    setExpression("");
    setJustEvaluated(true);
  };

  const clearAll = () => {
    setDisplay("0");
    setExpression("");
    setLastExpr("");
    setJustEvaluated(false);
  };

  const backspace = () => {
    if (justEvaluated) {
      clearAll();
      return;
    }
    setDisplay((d) => {
      const next = d.slice(0, -1);
      return next === "" || next === "-" ? "0" : next;
    });
  };

  const percent = () => {
    const v = parseFloat(stripCommas(display));
    if (!isNaN(v)) {
      setDisplay(fmt(v / 100, 8));
      setJustEvaluated(true);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(stripCommas(display));
      setCopied(true);
      toast.success("Copied result to clipboard");
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Could not copy result");
    }
  };

  const handleExport = async () => {
    if (exporting) return;
    setExporting(true);
    try {
      const { PDFDocument, StandardFonts, rgb } = await import("pdf-lib");
      const safeAscii = (str: string) =>
        str
          .replace(/×/g, "x")
          .replace(/÷/g, "/")
          .replace(/−/g, "-")
          .replace(/—/g, "-")
          .replace(/[^\x20-\x7E]/g, "");

      const pdfDoc = await PDFDocument.create();
      const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
      const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

      const pageWidth = 595.28; // A4 width
      const pageHeight = 841.89; // A4 height
      const margin = 48;
      const contentWidth = pageWidth - margin * 2;

      const emerald = rgb(0.063, 0.725, 0.506); // #10b981
      const emeraldDark = rgb(0.024, 0.259, 0.208); // #064235
      const slate900 = rgb(0.059, 0.09, 0.165);
      const slate500 = rgb(0.392, 0.455, 0.545);
      const borderCol = rgb(0.86, 0.89, 0.91);
      const zebraCol = rgb(0.96, 0.98, 0.97);

      let page = pdfDoc.addPage([pageWidth, pageHeight]);

      // Top Header Banner
      page.drawRectangle({
        x: 0,
        y: pageHeight - 96,
        width: pageWidth,
        height: 96,
        color: emeraldDark,
      });
      page.drawRectangle({
        x: 0,
        y: pageHeight - 99,
        width: pageWidth,
        height: 3,
        color: emerald,
      });
      page.drawText("ToolsGrove", {
        x: margin,
        y: pageHeight - 44,
        size: 11,
        font: fontBold,
        color: emerald,
      });
      page.drawText("Basic Calculator Report", {
        x: margin,
        y: pageHeight - 70,
        size: 22,
        font: fontBold,
        color: rgb(1, 1, 1),
      });
      const generatedAt = safeAscii(new Date().toLocaleString());
      page.drawText(`Generated: ${generatedAt}`, {
        x: pageWidth - margin - font.widthOfTextAtSize(`Generated: ${generatedAt}`, 9),
        y: pageHeight - 66,
        size: 9,
        font,
        color: rgb(0.75, 0.92, 0.86),
      });

      let y = pageHeight - 132;

      // Current Result Highlight Box
      page.drawRectangle({
        x: margin,
        y: y - 56,
        width: contentWidth,
        height: 62,
        color: zebraCol,
        borderColor: emerald,
        borderWidth: 1,
      });
      page.drawText("CURRENT DISPLAY", {
        x: margin + 16,
        y: y - 16,
        size: 8.5,
        font: fontBold,
        color: emerald,
      });
      if (lastExpr) {
        page.drawText(safeAscii(lastExpr), {
          x: margin + 16,
          y: y - 34,
          size: 10,
          font,
          color: slate500,
        });
      }
      const displayStr = safeAscii(display);
      const dispSize = 22;
      page.drawText(displayStr, {
        x: pageWidth - margin - 16 - fontBold.widthOfTextAtSize(displayStr, dispSize),
        y: y - 38,
        size: dispSize,
        font: fontBold,
        color: slate900,
      });

      y -= 86;

      // History Table Header
      const drawTableHeader = () => {
        page.drawText(`CALCULATION HISTORY (${history.length})`, {
          x: margin,
          y,
          size: 10,
          font: fontBold,
          color: slate900,
        });
        y -= 20;
        page.drawRectangle({
          x: margin,
          y: y - 18,
          width: contentWidth,
          height: 24,
          color: emeraldDark,
        });
        page.drawText("TIME", {
          x: margin + 12,
          y: y - 10,
          size: 8.5,
          font: fontBold,
          color: rgb(1, 1, 1),
        });
        page.drawText("EXPRESSION", {
          x: margin + 96,
          y: y - 10,
          size: 8.5,
          font: fontBold,
          color: rgb(1, 1, 1),
        });
        const resHeader = "RESULT";
        page.drawText(resHeader, {
          x: pageWidth - margin - 12 - fontBold.widthOfTextAtSize(resHeader, 8.5),
          y: y - 10,
          size: 8.5,
          font: fontBold,
          color: rgb(1, 1, 1),
        });
        y -= 24;
      };

      drawTableHeader();

      if (history.length === 0) {
        page.drawText("No calculations logged in this session yet.", {
          x: margin + 12,
          y: y - 22,
          size: 10,
          font,
          color: slate500,
        });
      } else {
        for (let i = 0; i < history.length; i++) {
          const entry = history[i];
          if (y < 72) {
            page = pdfDoc.addPage([pageWidth, pageHeight]);
            y = pageHeight - 54;
            drawTableHeader();
          }
          if (i % 2 === 1) {
            page.drawRectangle({
              x: margin,
              y: y - 20,
              width: contentWidth,
              height: 24,
              color: zebraCol,
            });
          }
          page.drawLine({
            start: { x: margin, y: y - 20 },
            end: { x: pageWidth - margin, y: y - 20 },
            thickness: 0.5,
            color: borderCol,
          });
          page.drawText(safeAscii(entry.time), {
            x: margin + 12,
            y: y - 11,
            size: 9.5,
            font,
            color: slate500,
          });
          const exprText = safeAscii(entry.expr);
          const clippedExpr = exprText.length > 52 ? exprText.slice(0, 49) + "..." : exprText;
          page.drawText(clippedExpr, {
            x: margin + 96,
            y: y - 11,
            size: 10,
            font,
            color: slate900,
          });
          const resText = safeAscii(entry.result);
          page.drawText(resText, {
            x: pageWidth - margin - 12 - fontBold.widthOfTextAtSize(resText, 10),
            y: y - 11,
            size: 10,
            font: fontBold,
            color: emeraldDark,
          });
          y -= 24;
        }
      }

      // Footer on every page
      const pages = pdfDoc.getPages();
      pages.forEach((p, idx) => {
        p.drawLine({
          start: { x: margin, y: 40 },
          end: { x: pageWidth - margin, y: 40 },
          thickness: 0.5,
          color: borderCol,
        });
        p.drawText("Generated locally on ToolsGrove  |  100% Client-Side", {
          x: margin,
          y: 26,
          size: 8,
          font,
          color: slate500,
        });
        const pageLabel = `Page ${idx + 1} of ${pages.length}`;
        p.drawText(pageLabel, {
          x: pageWidth - margin - font.widthOfTextAtSize(pageLabel, 8),
          y: 26,
          size: 8,
          font,
          color: slate500,
        });
      });

      const pdfBytes = await pdfDoc.save();
      const copyBytes = new Uint8Array(pdfBytes.byteLength);
      copyBytes.set(pdfBytes);
      const blob = new Blob([copyBytes.buffer], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "basic-calculator-history.pdf";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast.success("PDF downloaded!");
    } catch {
      toast.error("Could not generate PDF file");
    } finally {
      setExporting(false);
    }
  };

  const handleShare = async () => {
    const text = lastExpr ? `${lastExpr} — calculated on ToolsGrove` : `ToolsGrove Basic Calculator`;
    const url = typeof window !== "undefined" ? window.location.href : "";
    if (navigator.share) {
      try {
        await navigator.share({ title: "Basic Calculator", text, url });
        return;
      } catch {
        // User cancelled or share unsupported; fall back to copy URL
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      toast.success("Link copied to clipboard");
    } catch {
      toast.error("Could not share link");
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || e.metaKey || e.ctrlKey || e.altKey) return;
      if (/^[0-9.]$/.test(e.key)) {
        e.preventDefault();
        setActiveTab("calc");
        inputDigit(e.key);
      } else if (["+", "-", "*", "/"].includes(e.key)) {
        e.preventDefault();
        setActiveTab("calc");
        inputOperator(e.key);
      } else if (e.key === "Enter" || e.key === "=") {
        e.preventDefault();
        calculate();
      } else if (e.key === "Escape") {
        e.preventDefault();
        clearAll();
      } else if (e.key === "Backspace") {
        e.preventDefault();
        backspace();
      } else if (e.key === "%") {
        e.preventDefault();
        percent();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const numKeyCls =
    "border border-slate-200/90 bg-gradient-to-b from-white to-slate-100 text-slate-800 shadow-[0_3px_0_rgba(148,163,184,0.32),inset_0_1px_0_rgba(255,255,255,0.95)] hover:from-slate-50 hover:to-slate-200/80 active:translate-y-[1px] active:shadow-none dark:border-white/[0.08] dark:bg-gradient-to-b dark:from-[#263535] dark:to-[#182323] dark:text-slate-100 dark:shadow-[0_3px_0_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.12)] dark:hover:from-[#2e4040] dark:hover:to-[#1f2c2c]";
  const utilKeyCls =
    "border border-slate-200/90 bg-gradient-to-b from-slate-100 to-slate-200/85 text-slate-700 shadow-[0_3px_0_rgba(148,163,184,0.32),inset_0_1px_0_rgba(255,255,255,0.85)] hover:from-slate-200 hover:to-slate-300/75 active:translate-y-[1px] active:shadow-none dark:border-white/[0.09] dark:bg-gradient-to-b dark:from-[#2e3c3c] dark:to-[#202b2b] dark:text-slate-100 dark:shadow-[0_3px_0_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.14)] dark:hover:from-[#374848] dark:hover:to-[#273535]";
  const opKeyCls =
    "border border-emerald-400/50 bg-gradient-to-b from-emerald-400 to-teal-600 text-white shadow-[0_3px_0_rgba(6,95,70,0.55),0_10px_22px_-8px_rgba(16,185,129,0.65),inset_0_1px_0_rgba(255,255,255,0.4)] hover:from-emerald-300 hover:to-teal-500 active:translate-y-[1px] active:shadow-none";

  const miniActionCls =
    "inline-flex h-8 items-center gap-1.5 rounded-lg border border-transparent px-3 text-xs font-medium text-slate-600 transition-colors hover:border-slate-200 hover:bg-white hover:text-emerald-700 dark:text-slate-300 dark:hover:border-white/[0.1] dark:hover:bg-white/[0.06] dark:hover:text-emerald-300";

  return (
    <div className="relative flex flex-col items-center justify-center py-4 sm:py-6">
      {/* Subtle ambient emerald rim halo behind the handheld device */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/12 blur-[90px] dark:bg-emerald-400/14"
      />

      {/* Centered Compact Glass Calculator Device Chassis */}
      <div className="relative w-full max-w-[392px] overflow-hidden rounded-[22px] border border-slate-200/90 bg-gradient-to-b from-slate-50 to-slate-100/95 p-4 shadow-[0_24px_54px_-20px_rgba(15,23,42,0.22),inset_0_1px_0_rgba(255,255,255,0.95)] sm:p-5 dark:border-emerald-400/20 dark:from-[#121e1e] dark:via-[#0a1616] dark:to-[#071113] dark:shadow-[0_0_52px_-20px_rgba(52,211,153,0.45),0_26px_60px_-20px_rgba(0,0,0,0.88),inset_0_1px_0_rgba(255,255,255,0.12)]">
        {/* Specular top glass edge line */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-emerald-300/60 to-transparent"
        />
        {/* Right-edge subtle emerald glow reflecting operator column */}
        <span
          aria-hidden
          className="pointer-events-none absolute -right-10 bottom-10 h-56 w-24 rounded-full bg-emerald-400/20 blur-3xl dark:bg-emerald-400/25"
        />

        {/* Top Segmented Toggle: Calculator | History Drawer */}
        <div
          role="tablist"
          aria-label="Calculator mode"
          className="relative mb-4 grid grid-cols-2 gap-1 rounded-xl border border-slate-200/80 bg-slate-200/65 p-1 dark:border-white/[0.07] dark:bg-black/35"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "calc"}
            onClick={() => setActiveTab("calc")}
            className={cn(
              "relative flex h-8 items-center justify-center gap-1.5 rounded-lg text-xs font-semibold transition-all",
              activeTab === "calc"
                ? "bg-white text-emerald-700 shadow-xs dark:border dark:border-white/[0.08] dark:bg-[#0a1616] dark:text-emerald-300"
                : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
            )}
          >
            <CalculatorIcon className="h-3.5 w-3.5" />
            Calculator
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "history"}
            onClick={() => setActiveTab("history")}
            className={cn(
              "relative flex h-8 items-center justify-center gap-1.5 rounded-lg text-xs font-semibold transition-all",
              activeTab === "history"
                ? "bg-white text-emerald-700 shadow-xs dark:border dark:border-white/[0.08] dark:bg-[#0a1616] dark:text-emerald-300"
                : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
            )}
          >
            <History className="h-3.5 w-3.5" />
            <span>History Drawer</span>
            {history.length > 0 && (
              <span className="ml-0.5 rounded-full bg-emerald-500/20 px-1.5 py-0 font-mono text-[10px] font-bold text-emerald-700 dark:bg-emerald-400/20 dark:text-emerald-300">
                {history.length}
              </span>
            )}
          </button>
        </div>

        {/* Recessed OLED Readout Display */}
        <div className="relative mb-4 overflow-hidden rounded-xl border border-slate-300/80 bg-[#0d1817] px-4 py-3.5 text-right shadow-[inset_0_2px_10px_rgba(0,0,0,0.65)] dark:border-white/[0.07] dark:bg-[#081211]">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-300/45 to-transparent"
          />
          <div className="min-h-[18px] truncate font-mono text-[11px] tracking-wide text-slate-400/90">
            {expression ? `${expression}${display}` : lastExpr || "Ready"}
          </div>
          <div className="mt-1 truncate text-4xl font-bold tracking-tight tabular-nums text-white sm:text-[40px] sm:leading-[1.1]">
            {display}
          </div>
        </div>

        {/* Switchable Content: Keypad OR History Drawer (fixed min height avoids layout jump) */}
        <div className="relative min-h-[330px]">
          <AnimatePresence mode="wait" initial={false}>
            {activeTab === "calc" ? (
              <motion.div
                key="keypad"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16 }}
                className="grid grid-cols-4 gap-2.5"
              >
                {/* Row 1: C · ÷ · % · + */}
                <button type="button" onClick={clearAll} className={cn("flex h-[56px] items-center justify-center rounded-xl text-lg font-bold transition-all duration-100 select-none", utilKeyCls)}>C</button>
                <button type="button" onClick={() => inputOperator("/")} className={cn("flex h-[56px] items-center justify-center rounded-xl text-xl font-bold transition-all duration-100 select-none", utilKeyCls)}>÷</button>
                <button type="button" onClick={percent} className={cn("flex h-[56px] items-center justify-center rounded-xl text-lg font-bold transition-all duration-100 select-none", utilKeyCls)}>%</button>
                <button type="button" onClick={() => inputOperator("+")} className={cn("flex h-[56px] items-center justify-center rounded-xl text-2xl font-semibold transition-all duration-100 select-none", opKeyCls)}>+</button>

                {/* Row 2: 7 · 8 · 9 · − */}
                <button type="button" onClick={() => inputDigit("7")} className={cn("flex h-[56px] items-center justify-center rounded-xl text-lg font-bold transition-all duration-100 select-none", numKeyCls)}>7</button>
                <button type="button" onClick={() => inputDigit("8")} className={cn("flex h-[56px] items-center justify-center rounded-xl text-lg font-bold transition-all duration-100 select-none", numKeyCls)}>8</button>
                <button type="button" onClick={() => inputDigit("9")} className={cn("flex h-[56px] items-center justify-center rounded-xl text-lg font-bold transition-all duration-100 select-none", numKeyCls)}>9</button>
                <button type="button" onClick={() => inputOperator("-")} className={cn("flex h-[56px] items-center justify-center rounded-xl text-2xl font-semibold transition-all duration-100 select-none", opKeyCls)}>−</button>

                {/* Row 3: 4 · 5 · 6 · × */}
                <button type="button" onClick={() => inputDigit("4")} className={cn("flex h-[56px] items-center justify-center rounded-xl text-lg font-bold transition-all duration-100 select-none", numKeyCls)}>4</button>
                <button type="button" onClick={() => inputDigit("5")} className={cn("flex h-[56px] items-center justify-center rounded-xl text-lg font-bold transition-all duration-100 select-none", numKeyCls)}>5</button>
                <button type="button" onClick={() => inputDigit("6")} className={cn("flex h-[56px] items-center justify-center rounded-xl text-lg font-bold transition-all duration-100 select-none", numKeyCls)}>6</button>
                <button type="button" onClick={() => inputOperator("*")} className={cn("flex h-[56px] items-center justify-center rounded-xl text-2xl font-semibold transition-all duration-100 select-none", opKeyCls)}>×</button>

                {/* Row 4 & 5: 1 · 2 · 3 · tall = (row-span-2) / 0 (col-span-2) · . */}
                <button type="button" onClick={() => inputDigit("1")} className={cn("flex h-[56px] items-center justify-center rounded-xl text-lg font-bold transition-all duration-100 select-none", numKeyCls)}>1</button>
                <button type="button" onClick={() => inputDigit("2")} className={cn("flex h-[56px] items-center justify-center rounded-xl text-lg font-bold transition-all duration-100 select-none", numKeyCls)}>2</button>
                <button type="button" onClick={() => inputDigit("3")} className={cn("flex h-[56px] items-center justify-center rounded-xl text-lg font-bold transition-all duration-100 select-none", numKeyCls)}>3</button>
                <button type="button" onClick={calculate} aria-label="Equals" className={cn("row-span-2 flex h-full items-center justify-center rounded-xl text-3xl font-semibold transition-all duration-100 select-none", opKeyCls)}>=</button>

                <button type="button" onClick={() => inputDigit("0")} className={cn("col-span-2 flex h-[56px] items-center justify-center rounded-xl text-lg font-bold transition-all duration-100 select-none", numKeyCls)}>0</button>
                <button type="button" onClick={() => inputDigit(".")} className={cn("flex h-[56px] items-center justify-center rounded-xl text-xl font-bold transition-all duration-100 select-none", numKeyCls)}>.</button>
              </motion.div>
            ) : (
              <motion.div
                key="history"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16 }}
                className="flex h-[320px] flex-col rounded-xl border border-slate-200/80 bg-white/70 p-3 dark:border-white/[0.07] dark:bg-black/25"
              >
                <div className="mb-2 flex items-center justify-between border-b border-slate-200/70 pb-2 dark:border-white/[0.07]">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-slate-500 dark:text-slate-400">
                    Saved Tape ({history.length})
                  </span>
                  {history.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setHistory([])}
                      className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px] font-medium text-slate-500 transition-colors hover:text-rose-500 dark:text-slate-400 dark:hover:text-rose-400"
                    >
                      <Trash2 className="h-3 w-3" /> Clear
                    </button>
                  )}
                </div>

                <div className="scrollbar-thin flex-1 space-y-1.5 overflow-y-auto pr-1">
                  {history.length === 0 ? (
                    <div className="flex h-full flex-col items-center justify-center gap-2 text-center">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-400 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-500">
                        <History className="h-4 w-4" />
                      </span>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        No calculations yet
                      </p>
                      <p className="text-[11px] text-slate-400 dark:text-slate-500">
                        Switch to Calculator and press = to log entries.
                      </p>
                    </div>
                  ) : (
                    history.map((entry) => (
                      <button
                        key={entry.id}
                        type="button"
                        onClick={() => {
                          setDisplay(entry.result);
                          setLastExpr(`${entry.expr} = ${entry.result}`);
                          setExpression("");
                          setJustEvaluated(true);
                          setActiveTab("calc");
                        }}
                        className="group flex w-full items-center justify-between gap-3 rounded-lg border border-transparent px-2.5 py-2 text-left transition-colors hover:border-emerald-400/30 hover:bg-emerald-50/70 dark:hover:bg-white/[0.05]"
                      >
                        <div className="min-w-0">
                          <div className="font-mono text-[9.5px] text-slate-400 dark:text-slate-500">
                            {entry.time}
                          </div>
                          <div className="truncate font-mono text-xs text-slate-700 dark:text-slate-200">
                            {entry.expr}
                          </div>
                        </div>
                        <div className="shrink-0 font-mono text-sm font-bold tabular-nums text-emerald-700 dark:text-emerald-300">
                          {entry.result}
                        </div>
                      </button>
                    ))
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Compact Floating Mini Toolbar Directly Below Chassis */}
      <div className="relative mt-4 flex flex-wrap items-center justify-center gap-1 rounded-xl border border-slate-200/90 bg-slate-100/80 p-1.5 shadow-sm backdrop-blur-md dark:border-white/[0.08] dark:bg-[#0a1616]/90">
        <button type="button" onClick={handleCopy} className={miniActionCls}>
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
          <span>{copied ? "Copied" : "Copy"}</span>
        </button>
        <button
          type="button"
          onClick={handleExport}
          disabled={exporting}
          title="Download calculation report as PDF"
          className={cn(miniActionCls, exporting && "cursor-wait opacity-60")}
        >
          <Download className="h-3.5 w-3.5" />
          <span>{exporting ? "Exporting..." : "Export PDF"}</span>
        </button>
        <button type="button" onClick={() => window.print()} className={miniActionCls}>
          <Printer className="h-3.5 w-3.5" />
          <span>Print</span>
        </button>
        <button type="button" onClick={handleShare} className={miniActionCls}>
          <Share2 className="h-3.5 w-3.5" />
          <span>Share</span>
        </button>
      </div>
    </div>
  );
}

/* =========================================================
   2. SCIENTIFIC CALCULATOR
========================================================= */
interface SciHistoryEntry {
  id: number;
  expr: string;
  result: string;
}

interface ScientificCalculatorProps {
  afterCalc?: React.ReactNode;
  sidebarBottom?: React.ReactNode;
}

function ScientificCalculator({ afterCalc, sidebarBottom }: ScientificCalculatorProps = {}) {
  const [display, setDisplay] = useState("0");
  const [expr, setExpr] = useState("");
  const [lastExpr, setLastExpr] = useState("");
  const [memory, setMemory] = useState(0);
  const [angleMode, setAngleMode] = useState<"deg" | "rad">("deg");
  const [history, setHistory] = useState<SciHistoryEntry[]>([]);
  const [justEvaluated, setJustEvaluated] = useState(false);

  const isOperator = (val: string) => ["+", "−", "×", "÷", "^", "%"].includes(val);

  const update = (val: string) => {
    if (justEvaluated) {
      setJustEvaluated(false);
      if (isOperator(val)) {
        const next = display === "0" ? "0" + val : display + val;
        setExpr(next);
        setDisplay(next);
        return;
      }
      setExpr(val);
      setDisplay(val);
      return;
    }
    setExpr((e) => (e === "0" || e === "" ? val : e + val));
    setDisplay((d) => (d === "0" && val !== "." ? val : d + val));
  };

  const clearAll = () => {
    setExpr("");
    setDisplay("0");
    setLastExpr("");
    setJustEvaluated(false);
  };

  const backspace = () => {
    if (justEvaluated) {
      clearAll();
      return;
    }
    setExpr((e) => e.slice(0, -1));
    setDisplay((d) => d.slice(0, -1) || "0");
  };

  const toggleSign = () => {
    const current = expr || display;
    if (!current || current === "0") return;
    const next = current.startsWith("-") ? current.slice(1) : `-${current}`;
    setExpr(next);
    setDisplay(next);
    setJustEvaluated(false);
  };

  const compute = (transformation?: (s: string) => string) => {
    const final = transformation ? transformation(expr || display) : expr || display;
    if (!final) return;
    let toEval = final;
    if (angleMode === "deg") {
      toEval = toEval
        .replace(/sin\(/g, "Math.sin(Math.PI/180*")
        .replace(/cos\(/g, "Math.cos(Math.PI/180*")
        .replace(/tan\(/g, "Math.tan(Math.PI/180*");
    } else {
      toEval = toEval
        .replace(/sin\(/g, "Math.sin(")
        .replace(/cos\(/g, "Math.cos(")
        .replace(/tan\(/g, "Math.tan(");
    }
    toEval = toEval
      .replace(/×/g, "*")
      .replace(/÷/g, "/")
      .replace(/−/g, "-")
      .replace(/%/g, "/100")
      .replace(/π/g, String(Math.PI))
      .replace(/(?<![a-zA-Z])e(?![a-zA-Z])/g, String(Math.E))
      .replace(/√\(/g, "Math.sqrt(")
      .replace(/log\(/g, "Math.log10(")
      .replace(/ln\(/g, "Math.log(")
      .replace(/(\d+(?:\.\d+)?)\^(\d+(?:\.\d+)?)/g, "Math.pow($1,$2)")
      .replace(/(\d+(?:\.\d+)?)!/g, (_, n) => String(factorial(Number(n))));

    try {
      const r = new Function("return " + toEval)();
      if (typeof r !== "number" || !isFinite(r)) throw new Error();
      const rounded = fmt(r, 8);
      setHistory((h) => [{ id: Date.now() + Math.random(), expr: final, result: rounded }, ...h].slice(0, 15));
      setLastExpr(final);
      setDisplay(rounded);
      setExpr(rounded);
      setJustEvaluated(true);
    } catch {
      toast.error("Invalid expression");
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || e.metaKey || e.ctrlKey || e.altKey) return;
      if (/^[0-9.()^%]$/.test(e.key)) {
        e.preventDefault();
        update(e.key);
      } else if (e.key === "+") {
        e.preventDefault();
        update("+");
      } else if (e.key === "-") {
        e.preventDefault();
        update("−");
      } else if (e.key === "*") {
        e.preventDefault();
        update("×");
      } else if (e.key === "/") {
        e.preventDefault();
        update("÷");
      } else if (e.key === "Enter" || e.key === "=") {
        e.preventDefault();
        compute();
      } else if (e.key === "Escape") {
        e.preventDefault();
        clearAll();
      } else if (e.key === "Backspace") {
        e.preventDefault();
        backspace();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const sciKeyCls =
    "border border-slate-200/90 bg-gradient-to-b from-slate-100/90 to-slate-200/70 text-slate-700 shadow-[0_2px_0_rgba(148,163,184,0.28),inset_0_1px_0_rgba(255,255,255,0.9)] hover:from-slate-50 hover:to-slate-200 active:translate-y-[1px] active:shadow-none dark:border-white/[0.07] dark:bg-gradient-to-b dark:from-[#182828] dark:to-[#111d1d] dark:text-slate-200 dark:shadow-[0_2px_0_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:from-[#1f3333] dark:hover:to-[#162626]";
  const numKeyCls =
    "border border-slate-200/95 bg-gradient-to-b from-white to-slate-100 text-slate-900 shadow-[0_2px_0_rgba(148,163,184,0.32),inset_0_1px_0_rgba(255,255,255,0.95)] hover:from-slate-50 hover:to-slate-100 active:translate-y-[1px] active:shadow-none dark:border-white/[0.1] dark:bg-gradient-to-b dark:from-[#243636] dark:to-[#182626] dark:text-white dark:shadow-[0_2px_0_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.12)] dark:hover:from-[#2c4242] dark:hover:to-[#1e2f2f]";
  const utilKeyCls =
    "border border-slate-200/90 bg-gradient-to-b from-slate-100 to-slate-200/85 text-slate-700 shadow-[0_2px_0_rgba(148,163,184,0.3),inset_0_1px_0_rgba(255,255,255,0.85)] hover:from-slate-200 hover:to-slate-300/75 active:translate-y-[1px] active:shadow-none dark:border-white/[0.08] dark:bg-gradient-to-b dark:from-[#233232] dark:to-[#192424] dark:text-slate-200 dark:shadow-[0_2px_0_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.1)] dark:hover:from-[#2b3d3d] dark:hover:to-[#1f2d2d]";
  const clearKeyCls =
    "border border-rose-200/90 bg-gradient-to-b from-rose-50 to-rose-100/90 text-rose-600 shadow-[0_2px_0_rgba(225,29,72,0.18),inset_0_1px_0_rgba(255,255,255,0.9)] hover:from-rose-100 hover:to-rose-200/80 active:translate-y-[1px] active:shadow-none dark:border-rose-500/25 dark:bg-gradient-to-b dark:from-rose-950/75 dark:to-rose-950/95 dark:text-rose-400 dark:shadow-[0_2px_0_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:from-rose-900/75 dark:hover:to-rose-950";
  const opKeyCls =
    "border border-emerald-200/90 bg-gradient-to-b from-emerald-50 to-emerald-100/85 text-emerald-700 shadow-[0_2px_0_rgba(16,185,129,0.2),inset_0_1px_0_rgba(255,255,255,0.9)] hover:from-emerald-100 hover:to-emerald-200/75 active:translate-y-[1px] active:shadow-none dark:border-emerald-500/20 dark:bg-gradient-to-b dark:from-[#16312b] dark:to-[#102520] dark:text-emerald-300 dark:shadow-[0_2px_0_rgba(0,0,0,0.45),inset_0_1px_0_rgba(52,211,153,0.12)] dark:hover:from-[#1c3d35] dark:hover:to-[#142e28]";
  const eqKeyCls =
    "border border-emerald-400/50 bg-gradient-to-b from-emerald-400 to-teal-600 text-white shadow-[0_2px_0_rgba(6,95,70,0.55),0_10px_22px_-8px_rgba(16,185,129,0.65),inset_0_1px_0_rgba(255,255,255,0.4)] hover:from-emerald-300 hover:to-teal-500 active:translate-y-[1px] active:shadow-none";

  type KeyDef = { label: string; onClick: () => void; cls: string; span?: number; ariaLabel?: string };

  const keypadRows: KeyDef[][] = [
    [
      { label: "sin", onClick: () => update("sin("), cls: sciKeyCls },
      { label: "cos", onClick: () => update("cos("), cls: sciKeyCls },
      { label: "tan", onClick: () => update("tan("), cls: sciKeyCls },
      { label: "C", onClick: clearAll, cls: clearKeyCls, ariaLabel: "Clear" },
      { label: "⌫", onClick: backspace, cls: utilKeyCls, ariaLabel: "Backspace" },
      { label: "%", onClick: () => update("%"), cls: utilKeyCls },
      { label: "÷", onClick: () => update("÷"), cls: opKeyCls },
    ],
    [
      { label: "log", onClick: () => update("log("), cls: sciKeyCls },
      { label: "ln", onClick: () => update("ln("), cls: sciKeyCls },
      { label: "√", onClick: () => update("√("), cls: sciKeyCls },
      { label: "7", onClick: () => update("7"), cls: numKeyCls },
      { label: "8", onClick: () => update("8"), cls: numKeyCls },
      { label: "9", onClick: () => update("9"), cls: numKeyCls },
      { label: "×", onClick: () => update("×"), cls: opKeyCls },
    ],
    [
      { label: "x²", onClick: () => update("^2"), cls: sciKeyCls },
      { label: "x^y", onClick: () => update("^"), cls: sciKeyCls },
      { label: "!", onClick: () => update("!"), cls: sciKeyCls },
      { label: "4", onClick: () => update("4"), cls: numKeyCls },
      { label: "5", onClick: () => update("5"), cls: numKeyCls },
      { label: "6", onClick: () => update("6"), cls: numKeyCls },
      { label: "−", onClick: () => update("−"), cls: opKeyCls },
    ],
    [
      { label: "π", onClick: () => update("π"), cls: sciKeyCls },
      { label: "e", onClick: () => update("e"), cls: sciKeyCls },
      { label: "(", onClick: () => update("("), cls: sciKeyCls },
      { label: "1", onClick: () => update("1"), cls: numKeyCls },
      { label: "2", onClick: () => update("2"), cls: numKeyCls },
      { label: "3", onClick: () => update("3"), cls: numKeyCls },
      { label: "+", onClick: () => update("+"), cls: opKeyCls },
    ],
    [
      { label: ")", onClick: () => update(")"), cls: sciKeyCls },
      { label: "1/x", onClick: () => compute((s) => "1/(" + s + ")"), cls: sciKeyCls },
      { label: "±", onClick: toggleSign, cls: sciKeyCls, ariaLabel: "Toggle sign" },
      { label: "0", onClick: () => update("0"), cls: numKeyCls, span: 2 },
      { label: ".", onClick: () => update("."), cls: numKeyCls },
      { label: "=", onClick: () => compute(), cls: eqKeyCls, ariaLabel: "Equals" },
    ],
  ];

  const constants = [
    { label: "π", value: "3.14159", insert: "π" },
    { label: "e", value: "2.71828", insert: "e" },
    { label: "φ", value: "1.61803", insert: "1.61803399" },
  ];

  return (
    <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
      {/* Left Column: Calculator Chassis + Actions Bar */}
      <div className="flex flex-col lg:col-span-8">
        <div
          id="tool-runner-content"
          className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-gradient-to-b from-slate-50 to-slate-100/95 p-4 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.16),inset_0_1px_0_rgba(255,255,255,0.95)] sm:p-5 dark:border-emerald-400/20 dark:from-[#121e1e] dark:via-[#0a1616] dark:to-[#071113] dark:shadow-[0_0_52px_-20px_rgba(52,211,153,0.35),0_26px_60px_-20px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.1)]"
        >
          {/* Specular top glass edge */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent"
          />

          {/* Top Controls: Memory + DEG/RAD */}
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex h-7 items-center rounded-lg border border-emerald-500/25 bg-emerald-50/90 px-2.5 font-mono text-xs font-semibold text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-500/10 dark:text-emerald-300">
                Memory: {fmt(memory, 4)}
              </span>
              <button
                type="button"
                onClick={() => {
                  setMemory(0);
                  toast.success("Memory cleared");
                }}
                className="h-7 rounded-lg border border-slate-200/90 bg-white/80 px-2 text-[11px] font-semibold text-slate-600 transition-colors hover:border-emerald-400/60 hover:text-emerald-700 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-emerald-400/40 dark:hover:text-emerald-300"
              >
                MC
              </button>
              <button
                type="button"
                onClick={() => update(String(memory))}
                className="h-7 rounded-lg border border-slate-200/90 bg-white/80 px-2 text-[11px] font-semibold text-slate-600 transition-colors hover:border-emerald-400/60 hover:text-emerald-700 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-emerald-400/40 dark:hover:text-emerald-300"
              >
                MR
              </button>
              <button
                type="button"
                onClick={() => {
                  const v = safeEval(expr || display);
                  if (!isNaN(v)) {
                    setMemory((m) => m + v);
                    toast.success("Added to memory");
                  }
                }}
                className="h-7 rounded-lg border border-slate-200/90 bg-white/80 px-2 text-[11px] font-semibold text-slate-600 transition-colors hover:border-emerald-400/60 hover:text-emerald-700 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-emerald-400/40 dark:hover:text-emerald-300"
              >
                M+
              </button>
            </div>

            <div className="inline-flex rounded-xl border border-slate-200/80 bg-slate-200/65 p-0.5 dark:border-white/[0.08] dark:bg-black/40">
              <button
                type="button"
                onClick={() => setAngleMode("deg")}
                className={cn(
                  "h-7 rounded-lg px-3 text-xs font-semibold transition-all",
                  angleMode === "deg"
                    ? "bg-emerald-600 text-white shadow-xs dark:bg-emerald-500 dark:text-slate-950"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200"
                )}
              >
                DEG
              </button>
              <button
                type="button"
                onClick={() => setAngleMode("rad")}
                className={cn(
                  "h-7 rounded-lg px-3 text-xs font-semibold transition-all",
                  angleMode === "rad"
                    ? "bg-emerald-600 text-white shadow-xs dark:bg-emerald-500 dark:text-slate-950"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200"
                )}
              >
                RAD
              </button>
            </div>
          </div>

          {/* Recessed OLED Readout Display */}
          <div className="relative mb-4 overflow-hidden rounded-xl border border-slate-300/80 bg-[#0d1817] px-4 py-3.5 text-right shadow-[inset_0_2px_10px_rgba(0,0,0,0.65)] sm:px-5 sm:py-4 dark:border-white/[0.08] dark:bg-[#060f0e]">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/45 to-transparent"
            />
            <div className="min-h-[18px] truncate font-mono text-xs tracking-wide text-slate-400">
              {lastExpr && justEvaluated ? lastExpr : expr || "Ready"}
            </div>
            <div className="mt-1 truncate font-mono text-3xl font-bold tracking-tight tabular-nums text-emerald-400 sm:text-4xl">
              {display}
            </div>
            <div className="mt-1 font-mono text-[10px] font-medium uppercase tracking-wider text-slate-500">
              {angleMode} mode
            </div>
          </div>

          {/* Balanced 7-Column x 5-Row Keypad */}
          <div className="grid grid-cols-7 gap-1.5 sm:gap-2.5">
            {keypadRows.flat().map((btn) => (
              <button
                key={btn.label}
                type="button"
                aria-label={btn.ariaLabel || btn.label}
                onClick={btn.onClick}
                className={cn(
                  "flex h-11 items-center justify-center rounded-xl text-xs font-semibold transition-all duration-100 select-none sm:h-12 sm:text-sm",
                  btn.span === 2 && "col-span-2",
                  btn.cls
                )}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Actions / Export Bar directly below Calculator */}
        {afterCalc}
      </div>

      {/* Right Sidebar: History & Tape + Related Calculators */}
      <aside className="flex flex-col gap-5 lg:col-span-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_2px_12px_-4px_rgba(15,23,42,0.06)] dark:border-white/[0.08] dark:bg-[#0a1616]">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-[15px] font-bold tracking-tight text-slate-900 dark:text-white">
              <History className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              History &amp; Tape
            </h2>
            {history.length > 0 && (
              <button
                type="button"
                onClick={() => setHistory([])}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2 py-1 text-[11px] font-medium text-slate-500 transition-colors hover:border-rose-300 hover:text-rose-600 dark:border-white/[0.08] dark:text-slate-400 dark:hover:border-rose-500/40 dark:hover:text-rose-400"
              >
                <Trash2 className="h-3 w-3" />
                Clear
              </button>
            )}
          </div>

          {history.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-200/90 bg-slate-50/70 px-3 py-5 text-center dark:border-white/[0.08] dark:bg-white/[0.02]">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                No calculations yet
              </p>
              <p className="mt-0.5 text-[11px] text-slate-400 dark:text-slate-500">
                Press = or Enter to record results here
              </p>
            </div>
          ) : (
            <div className="max-h-52 space-y-1.5 overflow-y-auto pr-1">
              {history.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setDisplay(item.result);
                    setExpr(item.result);
                    setLastExpr(item.expr);
                    setJustEvaluated(true);
                  }}
                  className="flex w-full items-center justify-between gap-3 rounded-lg border border-transparent px-2.5 py-2 text-left transition-colors hover:border-emerald-400/35 hover:bg-emerald-50/60 dark:hover:bg-white/[0.04]"
                >
                  <span className="flex min-w-0 items-center gap-2 font-mono text-xs text-slate-600 dark:text-slate-300">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                    <span className="truncate">{item.expr}</span>
                  </span>
                  <span className="shrink-0 font-mono text-xs font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
                    = {item.result}
                  </span>
                </button>
              ))}
            </div>
          )}

          {/* Quick Constants */}
          <div className="mt-4 border-t border-slate-200/80 pt-3.5 dark:border-white/[0.07]">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Quick Constants
            </p>
            <div className="flex flex-wrap gap-1.5">
              {constants.map((c) => (
                <button
                  key={c.label}
                  type="button"
                  onClick={() => update(c.insert)}
                  className="rounded-lg border border-slate-200/90 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 transition-colors hover:border-emerald-400/60 hover:bg-emerald-50 hover:text-emerald-700 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-emerald-400/40 dark:hover:bg-emerald-500/10 dark:hover:text-emerald-300"
                >
                  {c.label}: {c.value}
                </button>
              ))}
            </div>
          </div>
        </div>

        {sidebarBottom}
      </aside>
    </div>
  );
}

/* =========================================================
   3. PERCENTAGE CALCULATOR
========================================================= */
function PercentageCalculator() {
  const [mode, setMode] = useState("of");
  const [x, setX] = useState("20");
  const [y, setY] = useState("150");

  const results = useMemo(() => {
    const a = parseFloat(x);
    const b = parseFloat(y);
    if (mode === "of") {
      if (isNaN(a) || isNaN(b)) return null;
      return {
        label: `${a}% of ${b}`,
        value: fmt((a / 100) * b),
        ringPct: Math.min(Math.max(a, 0), 100),
        isNegative: false,
      };
    } else if (mode === "isWhat") {
      if (isNaN(a) || isNaN(b) || b === 0) return null;
      const pct = (a / b) * 100;
      return {
        label: `${a} is what % of ${b}`,
        value: fmt(pct) + "%",
        ringPct: Math.min(Math.max(pct, 0), 100),
        isNegative: false,
      };
    } else {
      if (isNaN(a) || isNaN(b) || a === 0) return null;
      const diff = ((b - a) / Math.abs(a)) * 100;
      return {
        label: `% change from ${a} to ${b}`,
        value: (diff >= 0 ? "+" : "") + fmt(diff) + "%",
        sub: diff >= 0 ? "Increase" : "Decrease",
        ringPct: Math.min(Math.abs(diff), 100),
        isNegative: diff < 0,
      };
    }
  }, [mode, x, y]);

  const radius = 72;
  const circumference = 2 * Math.PI * radius;
  const pct = results ? results.ringPct : 0;
  const strokeDashoffset = circumference - (pct / 100) * circumference;

  return (
    <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
      {/* Left Bento Card: Mode Tabs + Inputs */}
      <div className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-slate-50/70 p-5 dark:border-white/[0.08] dark:bg-[#0a1616] lg:col-span-7">
        <div>
          <Tabs value={mode} onValueChange={setMode}>
            <TabsList className="mb-5 grid w-full grid-cols-3 rounded-xl bg-slate-200/75 p-1 dark:bg-black/35">
              <TabsTrigger
                value="of"
                className="rounded-lg text-xs font-semibold data-[state=active]:bg-emerald-600 data-[state=active]:text-white dark:data-[state=active]:bg-emerald-500 dark:data-[state=active]:text-slate-950"
              >
                X% of Y
              </TabsTrigger>
              <TabsTrigger
                value="isWhat"
                className="rounded-lg text-xs font-semibold data-[state=active]:bg-emerald-600 data-[state=active]:text-white dark:data-[state=active]:bg-emerald-500 dark:data-[state=active]:text-slate-950"
              >
                X is what % of Y
              </TabsTrigger>
              <TabsTrigger
                value="change"
                className="rounded-lg text-xs font-semibold data-[state=active]:bg-emerald-600 data-[state=active]:text-white dark:data-[state=active]:bg-emerald-500 dark:data-[state=active]:text-slate-950"
              >
                % Change
              </TabsTrigger>
            </TabsList>

            <TabsContent value="of" className="mt-0">
              <div className="grid gap-4 sm:grid-cols-2">
                <NumberInput label="Percentage (X)" value={x} onChange={setX} placeholder="20" suffix="%" />
                <NumberInput label="Of Value (Y)" value={y} onChange={setY} placeholder="150" />
              </div>
            </TabsContent>
            <TabsContent value="isWhat" className="mt-0">
              <div className="grid gap-4 sm:grid-cols-2">
                <NumberInput label="Value (X)" value={x} onChange={setX} placeholder="30" />
                <NumberInput label="Total (Y)" value={y} onChange={setY} placeholder="150" />
              </div>
            </TabsContent>
            <TabsContent value="change" className="mt-0">
              <div className="grid gap-4 sm:grid-cols-2">
                <NumberInput label="From (X)" value={x} onChange={setX} placeholder="100" />
                <NumberInput label="To (Y)" value={y} onChange={setY} placeholder="125" />
              </div>
            </TabsContent>
          </Tabs>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200/80 bg-emerald-50/70 px-4 py-3 text-xs text-emerald-800 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300">
          <span className="flex items-center gap-2 font-medium">
            <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            All calculations update live as you type. Switch tabs to change mode.
          </span>
        </div>
      </div>

      {/* Right Bento Card: Live Result Ring */}
      <div className="flex flex-col items-center justify-between rounded-2xl border border-slate-200/90 bg-slate-50/70 p-6 text-center dark:border-white/[0.08] dark:bg-[#0a1616] lg:col-span-5">
        <div className="relative flex h-[184px] w-[184px] items-center justify-center">
          <svg className="h-full w-full -rotate-90" viewBox="0 0 180 180" aria-hidden>
            <defs>
              <linearGradient id="pctRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={results?.isNegative ? "#f43f5e" : "#34d399"} />
                <stop offset="100%" stopColor={results?.isNegative ? "#e11d48" : "#059669"} />
              </linearGradient>
            </defs>
            <circle
              cx="90"
              cy="90"
              r={radius}
              fill="none"
              strokeWidth="12"
              className="stroke-slate-200/90 dark:stroke-white/[0.08]"
            />
            <circle
              cx="90"
              cy="90"
              r={radius}
              fill="none"
              stroke="url(#pctRingGrad)"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-500 ease-out"
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
            <span className="truncate text-3xl font-extrabold tracking-tight tabular-nums text-slate-900 dark:text-white">
              {results ? results.value : "—"}
            </span>
            <span className="mt-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
              {results?.sub ? results.sub : "Result"}
            </span>
            <span className="mt-0.5 max-w-[130px] truncate font-mono text-[11px] text-emerald-700 dark:text-emerald-400">
              {results ? `(${results.label})` : "Enter values"}
            </span>
          </div>
        </div>

        <div className="mt-4 inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/20 bg-emerald-50/80 px-3 py-1.5 text-[11px] font-semibold text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-500/10 dark:text-emerald-300">
          <Check className="h-3.5 w-3.5" />
          Instant live calculation • 100% Client-Side
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   4. COMPOUND INTEREST
========================================================= */
function CompoundInterest() {
  const [principal, setPrincipal] = useState("10000");
  const [rate, setRate] = useState("8");
  const [years, setYears] = useState("5");
  const [freq, setFreq] = useState("12");
  const [chartTab, setChartTab] = useState<"area" | "bar" | "table">("area");

  const calc = useMemo(() => {
    const P = parseFloat(principal);
    const r = parseFloat(rate) / 100;
    const t = parseFloat(years);
    const n = parseFloat(freq);
    if (isNaN(P) || isNaN(r) || isNaN(t) || isNaN(n) || n <= 0 || t < 0) return null;
    const amount = P * Math.pow(1 + r / n, n * t);
    const interest = amount - P;
    const growthPct = P > 0 ? (interest / P) * 100 : 0;
    const totalYears = Math.max(1, Math.ceil(t));
    const breakdown = Array.from({ length: totalYears }, (_, i) => {
      const yr = i + 1;
      const a = P * Math.pow(1 + r / n, n * yr);
      return {
        year: `Year ${yr}`,
        shortYear: `Y${yr}`,
        principal: Math.round(P),
        balance: Math.round(a),
        interest: Math.round(a - P),
      };
    });
    const chartData = [
      { year: "Year 0", principal: Math.round(P), balance: Math.round(P), interest: 0 },
      ...breakdown,
    ];
    return { amount, interest, growthPct, breakdown, chartData, P, rPct: parseFloat(rate), t, n };
  }, [principal, rate, years, freq]);

  const numP = Math.min(Math.max(parseFloat(principal) || 0, 100), 250000);
  const numR = Math.min(Math.max(parseFloat(rate) || 0, 0.5), 25);
  const numT = Math.min(Math.max(parseFloat(years) || 1, 1), 40);

  return (
    <div className="space-y-5">
      {/* Top 2-Column Bento: Inputs Left | KPIs + Chart Right */}
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
        {/* Left: Investment Inputs with Sliders + Live Formula */}
        <div className="flex flex-col rounded-2xl border border-slate-200/90 bg-slate-50/70 p-5 dark:border-white/[0.08] dark:bg-[#0a1616] lg:col-span-5">
          <h3 className="mb-4 text-[15px] font-bold tracking-tight text-slate-900 dark:text-white">
            Investment Inputs
          </h3>

          <div className="space-y-4">
            <div className="space-y-2">
              <NumberInput label="Principal Amount ($)" value={principal} onChange={setPrincipal} placeholder="10000" suffix="$" />
              <Slider
                value={[numP]}
                min={500}
                max={250000}
                step={500}
                onValueChange={([v]) => setPrincipal(String(v))}
                aria-label="Principal Amount slider"
              />
            </div>

            <div className="space-y-2">
              <NumberInput label="Annual Interest Rate (%)" value={rate} onChange={setRate} placeholder="8" suffix="%" />
              <Slider
                value={[numR]}
                min={0.5}
                max={25}
                step={0.5}
                onValueChange={([v]) => setRate(String(v))}
                aria-label="Annual Interest Rate slider"
              />
            </div>

            <div className="space-y-2">
              <NumberInput label="Time Period (Years)" value={years} onChange={setYears} placeholder="5" suffix="yrs" />
              <Slider
                value={[numT]}
                min={1}
                max={40}
                step={1}
                onValueChange={([v]) => setYears(String(v))}
                aria-label="Time Period slider"
              />
            </div>

            <ToolField label="Compounding Frequency">
              <Select value={freq} onValueChange={setFreq}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Annually (1/yr)</SelectItem>
                  <SelectItem value="2">Semi-annually (2/yr)</SelectItem>
                  <SelectItem value="4">Quarterly (4/yr)</SelectItem>
                  <SelectItem value="12">Monthly (12/yr)</SelectItem>
                  <SelectItem value="365">Daily (365/yr)</SelectItem>
                </SelectContent>
              </Select>
            </ToolField>
          </div>

          <div className="mt-5 rounded-xl border border-emerald-200/80 bg-emerald-50/60 px-3.5 py-2.5 font-mono text-[11px] leading-relaxed text-emerald-800 dark:border-emerald-500/20 dark:bg-emerald-500/8 dark:text-emerald-300">
            <strong>Formula:</strong> A = P × (1 + r/n)<sup>n×t</sup>
            {calc && (
              <span className="mt-1 block text-slate-600 dark:text-slate-400">
                P = ${fmtMoney(calc.P, 0)}, r = {calc.rPct}%, n = {calc.n}, t = {calc.t}
              </span>
            )}
          </div>
        </div>

        {/* Right: 2x2 KPIs + Growth Projection Chart */}
        <div className="flex flex-col gap-4 lg:col-span-7">
          {calc && (
            <>
              <div className="grid grid-cols-2 gap-3.5">
                <div className="rounded-2xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50/90 to-white p-4 dark:border-emerald-500/25 dark:from-emerald-950/35 dark:to-[#0a1616]">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Final Balance
                    </span>
                    <svg className="h-5 w-12 text-emerald-500" viewBox="0 0 48 20" fill="none" aria-hidden>
                      <path d="M2 17 C12 15, 22 10, 46 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </div>
                  <div className="mt-1.5 truncate text-xl font-extrabold tracking-tight tabular-nums text-slate-900 sm:text-2xl dark:text-white">
                    ${fmtMoney(calc.amount)}
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-4 dark:border-white/[0.08] dark:bg-[#0a1616]">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Total Interest
                  </span>
                  <div className="mt-1.5 truncate text-xl font-extrabold tracking-tight tabular-nums text-emerald-700 sm:text-2xl dark:text-emerald-400">
                    ${fmtMoney(calc.interest)}
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-4 dark:border-white/[0.08] dark:bg-[#0a1616]">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Initial Principal
                  </span>
                  <div className="mt-1.5 truncate text-xl font-extrabold tracking-tight tabular-nums text-slate-900 sm:text-2xl dark:text-white">
                    ${fmtMoney(calc.P)}
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-4 dark:border-white/[0.08] dark:bg-[#0a1616]">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Total Growth %
                  </span>
                  <div className="mt-1.5 truncate text-xl font-extrabold tracking-tight tabular-nums text-emerald-600 sm:text-2xl dark:text-emerald-400">
                    +{fmt(calc.growthPct)}%
                  </div>
                </div>
              </div>

              {/* Growth Projection Card with Chart / Bar / Table tabs */}
              <div className="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-5 dark:border-white/[0.08] dark:bg-[#0a1616]">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[15px] font-bold tracking-tight text-slate-900 dark:text-white">
                    Growth Projection Over {calc.t} Years
                  </h3>
                  <div className="inline-flex rounded-xl border border-slate-200/80 bg-slate-200/65 p-0.5 dark:border-white/[0.08] dark:bg-black/40">
                    {(
                      [
                        { id: "area", label: "Cumulative Chart" },
                        { id: "bar", label: "Bar Breakdown" },
                        { id: "table", label: "Table View" },
                      ] as const
                    ).map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setChartTab(t.id)}
                        className={cn(
                          "rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-all",
                          chartTab === t.id
                            ? "bg-emerald-600 text-white shadow-xs dark:bg-emerald-500 dark:text-slate-950"
                            : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200"
                        )}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>

                {chartTab === "area" && (
                  <div className="h-[220px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={calc.chartData} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
                        <defs>
                          <linearGradient id="ciBalanceGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.35} />
                            <stop offset="95%" stopColor="#10b981" stopOpacity={0.02} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.18)" />
                        <XAxis dataKey="year" tick={{ fontSize: 11 }} stroke="#64748b" />
                        <YAxis tick={{ fontSize: 11 }} stroke="#64748b" tickFormatter={(v) => `$${Number(v).toLocaleString()}`} width={68} />
                        <Tooltip
                          formatter={(value: number) => [`$${fmtMoney(value, 0)}`, ""]}
                          contentStyle={{
                            borderRadius: "12px",
                            border: "1px solid rgba(16,185,129,0.25)",
                            backgroundColor: "#0a1616",
                            color: "#f8fafc",
                            fontSize: "12px",
                          }}
                        />
                        <Area
                          type="monotone"
                          dataKey="balance"
                          name="Total Balance"
                          stroke="#10b981"
                          strokeWidth={2.5}
                          fill="url(#ciBalanceGrad)"
                        />
                        <Area
                          type="monotone"
                          dataKey="principal"
                          name="Principal"
                          stroke="#94a3b8"
                          strokeWidth={1.5}
                          strokeDasharray="4 4"
                          fill="none"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                )}

                {chartTab === "bar" && (
                  <div className="h-[220px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={calc.breakdown} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.18)" />
                        <XAxis dataKey="shortYear" tick={{ fontSize: 11 }} stroke="#64748b" />
                        <YAxis tick={{ fontSize: 11 }} stroke="#64748b" tickFormatter={(v) => `$${Number(v).toLocaleString()}`} width={68} />
                        <Tooltip
                          formatter={(value: number) => [`$${fmtMoney(value, 0)}`, ""]}
                          contentStyle={{
                            borderRadius: "12px",
                            border: "1px solid rgba(16,185,129,0.25)",
                            backgroundColor: "#0a1616",
                            color: "#f8fafc",
                            fontSize: "12px",
                          }}
                        />
                        <Bar dataKey="principal" name="Principal" stackId="a" fill="#475569" radius={[0, 0, 4, 4]} />
                        <Bar dataKey="interest" name="Interest Earned" stackId="a" fill="#10b981" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                )}

                {chartTab === "table" && (
                  <div className="max-h-[220px] overflow-y-auto rounded-xl border border-slate-200/80 dark:border-white/[0.07]">
                    <table className="w-full text-left text-xs">
                      <thead className="sticky top-0 bg-slate-100 text-[11px] font-bold uppercase text-slate-500 dark:bg-[#0d1f1f] dark:text-slate-400">
                        <tr>
                          <th className="px-3 py-2">Year</th>
                          <th className="px-3 py-2 text-right">Principal</th>
                          <th className="px-3 py-2 text-right">Interest</th>
                          <th className="px-3 py-2 text-right">Balance</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200/70 dark:divide-white/[0.06]">
                        {calc.breakdown.map((b) => (
                          <tr key={b.year} className="hover:bg-emerald-50/40 dark:hover:bg-white/[0.03]">
                            <td className="px-3 py-2 font-medium text-slate-700 dark:text-slate-200">{b.year}</td>
                            <td className="px-3 py-2 text-right tabular-nums text-slate-600 dark:text-slate-300">${fmtMoney(b.principal, 0)}</td>
                            <td className="px-3 py-2 text-right tabular-nums text-emerald-600 dark:text-emerald-400">+${fmtMoney(b.interest, 0)}</td>
                            <td className="px-3 py-2 text-right font-semibold tabular-nums text-slate-900 dark:text-white">${fmtMoney(b.balance, 0)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Bottom Full-Width Yearly Growth Breakdown */}
      {calc && (
        <div className="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-5 dark:border-white/[0.08] dark:bg-[#0a1616]">
          <h3 className="mb-3.5 text-[15px] font-bold tracking-tight text-slate-900 dark:text-white">
            Yearly Growth Breakdown
          </h3>
          <div className="space-y-2.5">
            {calc.breakdown.map((b) => {
              const maxBal = calc.breakdown[calc.breakdown.length - 1].balance || 1;
              const pct = (b.balance / maxBal) * 100;
              return (
                <div
                  key={b.year}
                  className="grid grid-cols-1 items-center gap-2 rounded-xl border border-slate-200/70 bg-white/80 px-3.5 py-2.5 sm:grid-cols-[84px_1fr_auto] sm:gap-4 dark:border-white/[0.06] dark:bg-white/[0.02]"
                >
                  <span className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    {b.year}
                  </span>
                  <div className="flex items-center gap-3">
                    <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-200/80 dark:bg-white/[0.08]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="w-24 text-right font-mono text-xs font-bold tabular-nums text-slate-900 dark:text-white">
                      ${fmtMoney(b.balance, 0)}
                    </span>
                  </div>
                  <div className="text-[11px] tabular-nums text-slate-500 sm:text-right dark:text-slate-400">
                    Principal: <span className="font-medium text-slate-700 dark:text-slate-200">${fmtMoney(b.principal, 0)}</span> • Interest:{" "}
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">${fmtMoney(b.interest, 0)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

/* =========================================================
   5. SIMPLE INTEREST
========================================================= */
function SimpleInterest() {
  const [principal, setPrincipal] = useState("10000");
  const [rate, setRate] = useState("8");
  const [time, setTime] = useState("5");

  const calc = useMemo(() => {
    const P = parseFloat(principal);
    const R = parseFloat(rate);
    const T = parseFloat(time);
    if (isNaN(P) || isNaN(R) || isNaN(T)) return null;
    const interest = (P * R * T) / 100;
    return { interest, total: P + interest };
  }, [principal, rate, time]);

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card className={CARD}>
        <ToolSection title="Loan Details">
          <div className="space-y-3">
            <NumberInput label="Principal (P)" value={principal} onChange={setPrincipal} placeholder="10000" suffix="$" />
            <NumberInput label="Interest Rate (R)" value={rate} onChange={setRate} placeholder="8" suffix="%" />
            <NumberInput label="Time Period (T)" value={time} onChange={setTime} placeholder="5" suffix="yrs" />
          </div>
        </ToolSection>
      </Card>

      <div className="space-y-3">
        {calc && (
          <>
            <ToolResult label="Simple Interest" value={`$${fmtMoney(calc.interest)}`} />
            <ToolResult label="Total Amount" value={`$${fmtMoney(calc.total)}`} hint="Principal + Interest" />
          </>
        )}
        <InfoBanner>
          <strong>Formula:</strong> SI = (P × R × T) / 100
        </InfoBanner>
      </div>
    </div>
  );
}

/* =========================================================
   6. EMI CALCULATOR
========================================================= */
function EmiCalculator() {
  const [amount, setAmount] = useState("500000");
  const [rate, setRate] = useState("9");
  const [tenure, setTenure] = useState("5");
  const [unit, setUnit] = useState<"years" | "months">("years");

  const calc = useMemo(() => {
    const P = parseFloat(amount);
    const annualR = parseFloat(rate) / 100;
    const n = unit === "years" ? parseFloat(tenure) * 12 : parseFloat(tenure);
    if (isNaN(P) || isNaN(annualR) || isNaN(n) || n <= 0) return null;
    const r = annualR / 12;
    const emi = r === 0 ? P / n : (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const total = emi * n;
    const interest = total - P;
    return { emi, total, interest, principal: P, n };
  }, [amount, rate, tenure, unit]);

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <Card className={CARD}>
          <ToolSection title="Loan Information">
            <div className="space-y-3">
              <NumberInput label="Loan Amount" value={amount} onChange={setAmount} placeholder="500000" suffix="$" />
              <NumberInput label="Annual Interest Rate" value={rate} onChange={setRate} placeholder="9" suffix="%" />
              <ToolField label="Tenure">
                <div className="flex gap-2">
                  <Input
                    type="number"
                    value={tenure}
                    onChange={(e) => setTenure(e.target.value)}
                    placeholder="5"
                  />
                  <div className="flex rounded-md border border-slate-200 p-0.5 dark:border-slate-800">
                    <Button
                      size="sm"
                      variant={unit === "years" ? "default" : "ghost"}
                      onClick={() => setUnit("years")}
                      className={unit === "years" ? "bg-emerald-600" : ""}
                    >Years</Button>
                    <Button
                      size="sm"
                      variant={unit === "months" ? "default" : "ghost"}
                      onClick={() => setUnit("months")}
                      className={unit === "months" ? "bg-emerald-600" : ""}
                    >Months</Button>
                  </div>
                </div>
              </ToolField>
            </div>
          </ToolSection>
        </Card>

        <div className="space-y-3">
          {calc && (
            <>
              <ToolResult label="Monthly EMI" value={`$${fmtMoney(calc.emi)}`} />
              <div className="grid grid-cols-2 gap-3">
                <ToolResult label="Total Interest" value={`$${fmtMoney(calc.interest)}`} />
                <ToolResult label="Total Payable" value={`$${fmtMoney(calc.total)}`} />
              </div>
            </>
          )}
        </div>
      </div>

      {calc && (
        <Card className={CARD}>
          <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Payment Breakdown</h3>
          <div className="flex h-10 overflow-hidden rounded-lg">
            <div
              className="flex items-center justify-center bg-emerald-500 text-xs font-semibold text-white"
              style={{ width: `${(calc.principal / calc.total) * 100}%` }}
            >
              Principal {fmt((calc.principal / calc.total) * 100)}%
            </div>
            <div
              className="flex items-center justify-center bg-amber-500 text-xs font-semibold text-white"
              style={{ width: `${(calc.interest / calc.total) * 100}%` }}
            >
              Interest {fmt((calc.interest / calc.total) * 100)}%
            </div>
          </div>
          <div className="mt-3 flex justify-between text-sm text-slate-600 dark:text-slate-300">
            <span>Principal: ${fmtMoney(calc.principal, 0)}</span>
            <span>Interest: ${fmtMoney(calc.interest, 0)}</span>
          </div>
        </Card>
      )}

      <InfoBanner>
        <strong>Formula:</strong> EMI = P × r × (1+r)<sup>n</sup> / ((1+r)<sup>n</sup> − 1) where r = monthly rate, n = months
      </InfoBanner>
    </div>
  );
}

/* =========================================================
   7. LOAN CALCULATOR
========================================================= */
function LoanCalculator() {
  const [amount, setAmount] = useState("200000");
  const [rate, setRate] = useState("6.5");
  const [years, setYears] = useState("30");

  const calc = useMemo(() => {
    const P = parseFloat(amount);
    const annualR = parseFloat(rate) / 100;
    const n = parseFloat(years) * 12;
    if (isNaN(P) || isNaN(annualR) || isNaN(n) || n <= 0) return null;
    const r = annualR / 12;
    const monthly = r === 0 ? P / n : (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const total = monthly * n;
    const totalInterest = total - P;
    let balance = P;
    const schedule: { month: number; payment: number; principal: number; interest: number; balance: number }[] = [];
    for (let i = 1; i <= Math.min(5, n); i++) {
      const interest = balance * r;
      const principalPart = monthly - interest;
      balance -= principalPart;
      schedule.push({
        month: i,
        payment: monthly,
        principal: principalPart,
        interest,
        balance: Math.max(0, balance),
      });
    }
    return { monthly, total, totalInterest, schedule };
  }, [amount, rate, years]);

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <Card className={CARD}>
          <ToolSection title="Loan Details">
            <div className="space-y-3">
              <NumberInput label="Loan Amount" value={amount} onChange={setAmount} placeholder="200000" suffix="$" />
              <NumberInput label="Annual Interest Rate" value={rate} onChange={setRate} placeholder="6.5" suffix="%" />
              <NumberInput label="Loan Term" value={years} onChange={setYears} placeholder="30" suffix="yrs" />
            </div>
          </ToolSection>
        </Card>

        <div className="space-y-3">
          {calc && (
            <>
              <ToolResult label="Monthly Payment" value={`$${fmtMoney(calc.monthly)}`} />
              <div className="grid grid-cols-2 gap-3">
                <ToolResult label="Total Payment" value={`$${fmtMoney(calc.total)}`} />
                <ToolResult label="Total Interest" value={`$${fmtMoney(calc.totalInterest)}`} />
              </div>
            </>
          )}
        </div>
      </div>

      {calc && (
        <Card className={CARD}>
          <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Amortization Schedule (First 5 Months)
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-left text-xs uppercase tracking-wider text-slate-500 dark:border-slate-800">
                  <th className="pb-2 pr-4">Month</th>
                  <th className="pb-2 pr-4">Payment</th>
                  <th className="pb-2 pr-4">Principal</th>
                  <th className="pb-2 pr-4">Interest</th>
                  <th className="pb-2">Balance</th>
                </tr>
              </thead>
              <tbody>
                {calc.schedule.map((s) => (
                  <tr key={s.month} className="border-b border-slate-100 dark:border-slate-800/50">
                    <td className="py-2 pr-4 font-medium">{s.month}</td>
                    <td className="py-2 pr-4 tabular-nums">${fmtMoney(s.payment)}</td>
                    <td className="py-2 pr-4 tabular-nums text-emerald-700 dark:text-emerald-400">${fmtMoney(s.principal)}</td>
                    <td className="py-2 pr-4 tabular-nums text-amber-700 dark:text-amber-400">${fmtMoney(s.interest)}</td>
                    <td className="py-2 tabular-nums">${fmtMoney(s.balance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}

/* =========================================================
   8. UNIT CONVERTER
========================================================= */
const UNIT_CATEGORIES: Record<string, { name: string; factor: number }[]> = {
  length: [
    { name: "Meter", factor: 1 },
    { name: "Kilometer", factor: 1000 },
    { name: "Centimeter", factor: 0.01 },
    { name: "Millimeter", factor: 0.001 },
    { name: "Mile", factor: 1609.344 },
    { name: "Yard", factor: 0.9144 },
    { name: "Foot", factor: 0.3048 },
    { name: "Inch", factor: 0.0254 },
  ],
  weight: [
    { name: "Kilogram", factor: 1 },
    { name: "Gram", factor: 0.001 },
    { name: "Milligram", factor: 0.000001 },
    { name: "Metric Ton", factor: 1000 },
    { name: "Pound", factor: 0.45359237 },
    { name: "Ounce", factor: 0.028349523 },
    { name: "Stone", factor: 6.35029318 },
  ],
  area: [
    { name: "Square Meter", factor: 1 },
    { name: "Square Kilometer", factor: 1000000 },
    { name: "Square Centimeter", factor: 0.0001 },
    { name: "Hectare", factor: 10000 },
    { name: "Square Mile", factor: 2589988.11 },
    { name: "Acre", factor: 4046.8564224 },
    { name: "Square Yard", factor: 0.83612736 },
    { name: "Square Foot", factor: 0.09290304 },
  ],
  volume: [
    { name: "Liter", factor: 1 },
    { name: "Milliliter", factor: 0.001 },
    { name: "Cubic Meter", factor: 1000 },
    { name: "Gallon (US)", factor: 3.785411784 },
    { name: "Quart (US)", factor: 0.946352946 },
    { name: "Pint (US)", factor: 0.473176473 },
    { name: "Cup", factor: 0.2365882365 },
    { name: "Fluid Ounce", factor: 0.0295735296 },
  ],
  speed: [
    { name: "Meter/second", factor: 1 },
    { name: "Kilometer/hour", factor: 0.277778 },
    { name: "Mile/hour", factor: 0.44704 },
    { name: "Foot/second", factor: 0.3048 },
    { name: "Knot", factor: 0.514444 },
  ],
};

function UnitConverter() {
  const [category, setCategory] = useState("length");
  const [value, setValue] = useState("1");
  const [fromUnit, setFromUnit] = useState("Meter");
  const [toUnit, setToUnit] = useState("Foot");

  const handleCategoryChange = (next: string) => {
    const cats = UNIT_CATEGORIES[next];
    if (cats && cats.length >= 2) {
      setFromUnit(cats[0].name);
      setToUnit(cats[1].name);
    }
    setCategory(next);
  };

  const result = useMemo(() => {
    const v = parseFloat(value);
    if (isNaN(v)) return null;
    const from = UNIT_CATEGORIES[category].find((u) => u.name === fromUnit);
    const to = UNIT_CATEGORIES[category].find((u) => u.name === toUnit);
    if (!from || !to || to.factor === 0) return null;
    return (v * from.factor) / to.factor;
  }, [value, fromUnit, toUnit, category]);

  const units = UNIT_CATEGORIES[category];

  return (
    <div className="space-y-4">
      <Card className={CARD}>
        <ToolField label="Category">
          <Select value={category} onValueChange={handleCategoryChange}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="length">Length</SelectItem>
              <SelectItem value="weight">Weight</SelectItem>
              <SelectItem value="area">Area</SelectItem>
              <SelectItem value="volume">Volume</SelectItem>
              <SelectItem value="speed">Speed</SelectItem>
            </SelectContent>
          </Select>
        </ToolField>
      </Card>

      <div className="grid items-end gap-4 md:grid-cols-3">
        <NumberInput label="Value" value={value} onChange={setValue} placeholder="1" />
        <ToolField label="From">
          <Select value={fromUnit} onValueChange={setFromUnit}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              {units.map((u) => <SelectItem key={u.name} value={u.name}>{u.name}</SelectItem>)}
            </SelectContent>
          </Select>
        </ToolField>
        <ToolField label="To">
          <Select value={toUnit} onValueChange={setToUnit}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              {units.map((u) => <SelectItem key={u.name} value={u.name}>{u.name}</SelectItem>)}
            </SelectContent>
          </Select>
        </ToolField>
      </div>

      {result !== null && (
        <ToolResult label={`${value} ${fromUnit} =`} value={`${fmt(result, 6)} ${toUnit}`} />
      )}

      <InfoBanner>
        Convert between {Object.keys(UNIT_CATEGORIES).length} categories of measurement. All conversions use SI base units for accuracy.
      </InfoBanner>
    </div>
  );
}

/* =========================================================
   9. TEMPERATURE CONVERTER
========================================================= */
function TemperatureConverter() {
  const [celsius, setCelsius] = useState("25");

  const c = parseFloat(celsius);
  const valid = !isNaN(c);

  const fahrenheit = valid ? (c * 9) / 5 + 32 : null;
  const kelvin = valid ? c + 273.15 : null;

  return (
    <div className="space-y-4">
      <Card className={CARD}>
        <NumberInput label="Temperature in Celsius" value={celsius} onChange={setCelsius} placeholder="25" suffix="°C" />
      </Card>

      <div className="grid gap-4 sm:grid-cols-3">
        <ToolResult label="Celsius" value={valid ? `${fmt(c, 2)} °C` : "—"} />
        <ToolResult label="Fahrenheit" value={fahrenheit !== null ? `${fmt(fahrenheit, 2)} °F` : "—"} />
        <ToolResult label="Kelvin" value={kelvin !== null ? `${fmt(kelvin, 2)} K` : "—"} />
      </div>

      <InfoBanner>
        <strong>Formulas:</strong> °F = (°C × 9/5) + 32  •  K = °C + 273.15
      </InfoBanner>
    </div>
  );
}

/* =========================================================
   10. AGE CALCULATOR
========================================================= */
function AgeCalculator() {
  const today = new Date().toISOString().slice(0, 10);
  const [dob, setDob] = useState("");
  const [atDate, setAtDate] = useState(today);

  const calc = useMemo(() => {
    if (!dob) return null;
    const birth = new Date(dob);
    const at = new Date(atDate);
    if (isNaN(birth.getTime()) || isNaN(at.getTime()) || birth > at) return null;

    let years = at.getFullYear() - birth.getFullYear();
    let months = at.getMonth() - birth.getMonth();
    let days = at.getDate() - birth.getDate();
    if (days < 0) {
      months--;
      const prevMonth = new Date(at.getFullYear(), at.getMonth(), 0);
      days += prevMonth.getDate();
    }
    if (months < 0) {
      years--;
      months += 12;
    }
    const totalDays = Math.floor((at.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24));
    const totalWeeks = Math.floor(totalDays / 7);
    const totalMonths = years * 12 + months;

    let nextBday = new Date(at.getFullYear(), birth.getMonth(), birth.getDate());
    if (nextBday < at) nextBday = new Date(at.getFullYear() + 1, birth.getMonth(), birth.getDate());
    const daysToBday = Math.ceil((nextBday.getTime() - at.getTime()) / (1000 * 60 * 60 * 24));

    return { years, months, days, totalDays, totalWeeks, totalMonths, daysToBday };
  }, [dob, atDate]);

  return (
    <div className="space-y-4">
      <Card className={CARD}>
        <div className="grid gap-4 sm:grid-cols-2">
          <ToolField label="Date of Birth">
            <Input type="date" value={dob} onChange={(e) => setDob(e.target.value)} max={today} />
          </ToolField>
          <ToolField label="Age At Date">
            <Input type="date" value={atDate} onChange={(e) => setAtDate(e.target.value)} />
          </ToolField>
        </div>
      </Card>

      {calc ? (
        <>
          <ToolResult
            label="Your Age"
            value={`${calc.years}y ${calc.months}m ${calc.days}d`}
            hint="Years / Months / Days"
          />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <ToolResult label="Total Months" value={fmt(calc.totalMonths, 0)} />
            <ToolResult label="Total Weeks" value={fmt(calc.totalWeeks, 0)} />
            <ToolResult label="Total Days" value={fmt(calc.totalDays, 0)} />
            <ToolResult label="Next Birthday" value={`${calc.daysToBday}d`} hint="days away" />
          </div>
        </>
      ) : (
        <InfoBanner type="warning">Please enter a valid date of birth.</InfoBanner>
      )}
    </div>
  );
}

/* =========================================================
   11. BMI CALCULATOR
========================================================= */
function BmiCalculator() {
  const [system, setSystem] = useState<"metric" | "imperial">("metric");
  const [heightCm, setHeightCm] = useState("170");
  const [weightKg, setWeightKg] = useState("65");
  const [ft, setFt] = useState("5");
  const [inch, setInch] = useState("7");
  const [lb, setLb] = useState("145");

  const calc = useMemo(() => {
    let h = 0, w = 0;
    if (system === "metric") {
      h = parseFloat(heightCm) / 100;
      w = parseFloat(weightKg);
    } else {
      h = (parseFloat(ft) * 12 + parseFloat(inch)) * 0.0254;
      w = parseFloat(lb) * 0.45359237;
    }
    if (isNaN(h) || isNaN(w) || h <= 0 || w <= 0) return null;
    const bmi = w / (h * h);
    let category = "";
    if (bmi < 18.5) category = "Underweight";
    else if (bmi < 25) category = "Normal weight";
    else if (bmi < 30) category = "Overweight";
    else category = "Obese";
    const healthyLow = 18.5 * h * h;
    const healthyHigh = 24.9 * h * h;
    return { bmi, category, healthyLow, healthyHigh };
  }, [system, heightCm, weightKg, ft, inch, lb]);

  return (
    <div className="space-y-4">
      <Card className={CARD}>
        <ToolField label="Measurement System">
          <RadioGroup
            value={system}
            onValueChange={(v) => setSystem(v as "metric" | "imperial")}
            className="flex gap-4"
          >
            <div className="flex items-center gap-2">
              <RadioGroupItem value="metric" id="metric" />
              <Label htmlFor="metric">Metric (cm/kg)</Label>
            </div>
            <div className="flex items-center gap-2">
              <RadioGroupItem value="imperial" id="imperial" />
              <Label htmlFor="imperial">Imperial (ft/in/lb)</Label>
            </div>
          </RadioGroup>
        </ToolField>

        {system === "metric" ? (
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <NumberInput label="Height" value={heightCm} onChange={setHeightCm} placeholder="170" suffix="cm" />
            <NumberInput label="Weight" value={weightKg} onChange={setWeightKg} placeholder="65" suffix="kg" />
          </div>
        ) : (
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <NumberInput label="Height (ft)" value={ft} onChange={setFt} placeholder="5" suffix="ft" />
            <NumberInput label="Height (in)" value={inch} onChange={setInch} placeholder="7" suffix="in" />
            <NumberInput label="Weight" value={lb} onChange={setLb} placeholder="145" suffix="lb" />
          </div>
        )}
      </Card>

      {calc && (
        <>
          <ToolResult
            label="Your BMI"
            value={fmt(calc.bmi, 1)}
            hint={calc.category}
          />
          <Card className={CARD}>
            <h3 className="mb-2 text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">BMI Categories</h3>
            <div className="space-y-1.5 text-sm">
              {[
                { r: "Below 18.5", c: "Underweight", active: calc.bmi < 18.5 },
                { r: "18.5 – 24.9", c: "Normal weight", active: calc.bmi >= 18.5 && calc.bmi < 25 },
                { r: "25.0 – 29.9", c: "Overweight", active: calc.bmi >= 25 && calc.bmi < 30 },
                { r: "30.0 and above", c: "Obese", active: calc.bmi >= 30 },
              ].map((cat) => (
                <div
                  key={cat.c}
                  className={cn(
                    "flex items-center justify-between rounded px-3 py-1.5",
                    cat.active ? "bg-emerald-50 dark:bg-emerald-950/30" : ""
                  )}
                >
                  <span className="text-slate-600 dark:text-slate-300">{cat.r}</span>
                  <span className={cn("font-medium", cat.active ? "text-emerald-700 dark:text-emerald-400" : "")}>{cat.c}</span>
                </div>
              ))}
            </div>
            <Separator className="my-3" />
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Healthy weight range for your height:{" "}
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                {fmt(calc.healthyLow, 1)} kg – {fmt(calc.healthyHigh, 1)} kg
              </span>
            </p>
          </Card>
        </>
      )}
    </div>
  );
}

/* =========================================================
   12. CALORIE CALCULATOR
========================================================= */
function CalorieCalculator() {
  const [gender, setGender] = useState<"male" | "female">("male");
  const [age, setAge] = useState("25");
  const [weight, setWeight] = useState("70");
  const [height, setHeight] = useState("175");
  const [activity, setActivity] = useState("1.55");

  const calc = useMemo(() => {
    const a = parseFloat(age);
    const w = parseFloat(weight);
    const h = parseFloat(height);
    if (isNaN(a) || isNaN(w) || isNaN(h)) return null;
    const bmr = gender === "male"
      ? 10 * w + 6.25 * h - 5 * a + 5
      : 10 * w + 6.25 * h - 5 * a - 161;
    const tdee = bmr * parseFloat(activity);
    return {
      bmr,
      tdee,
      loseAggressive: tdee - 750,
      loseMild: tdee - 250,
      maintain: tdee,
      gainMild: tdee + 250,
      gainAggressive: tdee + 500,
    };
  }, [gender, age, weight, height, activity]);

  return (
    <div className="space-y-4">
      <Card className={CARD}>
        <div className="grid gap-4 sm:grid-cols-2">
          <ToolField label="Gender">
            <RadioGroup value={gender} onValueChange={(v) => setGender(v as "male" | "female")} className="flex gap-4">
              <div className="flex items-center gap-2">
                <RadioGroupItem value="male" id="m" />
                <Label htmlFor="m">Male</Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="female" id="f" />
                <Label htmlFor="f">Female</Label>
              </div>
            </RadioGroup>
          </ToolField>
          <NumberInput label="Age" value={age} onChange={setAge} placeholder="25" suffix="yrs" />
          <NumberInput label="Weight" value={weight} onChange={setWeight} placeholder="70" suffix="kg" />
          <NumberInput label="Height" value={height} onChange={setHeight} placeholder="175" suffix="cm" />
          <ToolField label="Activity Level" className="sm:col-span-2">
            <Select value={activity} onValueChange={setActivity}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="1.2">Sedentary (little or no exercise)</SelectItem>
                <SelectItem value="1.375">Lightly active (1-3 days/week)</SelectItem>
                <SelectItem value="1.55">Moderately active (3-5 days/week)</SelectItem>
                <SelectItem value="1.725">Very active (6-7 days/week)</SelectItem>
                <SelectItem value="1.9">Extra active (physical job + exercise)</SelectItem>
              </SelectContent>
            </Select>
          </ToolField>
        </div>
      </Card>

      {calc && (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <ToolResult label="BMR (Basal Metabolic Rate)" value={`${fmt(calc.bmr, 0)} cal`} hint="Calories at rest" />
            <ToolResult label="TDEE (Total Daily Energy)" value={`${fmt(calc.tdee, 0)} cal`} hint="Maintenance calories" />
          </div>
          <Card className={CARD}>
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Calorie Goals</h3>
            <div className="space-y-2">
              {[
                { label: "Lose 0.75 kg/week (aggressive)", val: calc.loseAggressive, color: "text-rose-600 dark:text-rose-400" },
                { label: "Lose 0.25 kg/week (mild)", val: calc.loseMild, color: "text-amber-600 dark:text-amber-400" },
                { label: "Maintain weight", val: calc.maintain, color: "text-emerald-600 dark:text-emerald-400" },
                { label: "Gain 0.25 kg/week (mild)", val: calc.gainMild, color: "text-blue-600 dark:text-blue-400" },
                { label: "Gain 0.5 kg/week (aggressive)", val: calc.gainAggressive, color: "text-purple-600 dark:text-purple-400" },
              ].map((g) => (
                <div key={g.label} className="flex items-center justify-between border-b border-slate-100 py-2 last:border-0 dark:border-slate-800/50">
                  <span className="text-sm text-slate-600 dark:text-slate-300">{g.label}</span>
                  <span className={cn("font-bold tabular-nums", g.color)}>{fmt(g.val, 0)} cal/day</span>
                </div>
              ))}
            </div>
          </Card>
        </>
      )}
      <InfoBanner>
        Uses Mifflin-St Jeor Equation — the most accurate BMR formula for most people.
      </InfoBanner>
    </div>
  );
}

/* =========================================================
   13. DISCOUNT CALCULATOR
========================================================= */
function DiscountCalculator() {
  const [mode, setMode] = useState<"forward" | "reverse">("forward");
  const [price, setPrice] = useState("100");
  const [discount, setDiscount] = useState("20");
  const [finalPrice, setFinalPrice] = useState("80");

  const calc = useMemo(() => {
    if (mode === "forward") {
      const p = parseFloat(price);
      const d = parseFloat(discount);
      if (isNaN(p) || isNaN(d)) return null;
      const saved = (p * d) / 100;
      return { saved, final: p - saved, original: p };
    } else {
      const fp = parseFloat(finalPrice);
      const d = parseFloat(discount);
      if (isNaN(fp) || isNaN(d) || d >= 100) return null;
      const original = fp / (1 - d / 100);
      return { saved: original - fp, final: fp, original };
    }
  }, [mode, price, discount, finalPrice]);

  return (
    <div className="space-y-4">
      <Tabs value={mode} onValueChange={(v) => setMode(v as "forward" | "reverse")}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="forward">Forward (Find Final Price)</TabsTrigger>
          <TabsTrigger value="reverse">Reverse (Find Original Price)</TabsTrigger>
        </TabsList>
        <TabsContent value="forward">
          <Card className={CARD}>
            <div className="grid gap-4 sm:grid-cols-2">
              <NumberInput label="Original Price" value={price} onChange={setPrice} placeholder="100" suffix="$" />
              <NumberInput label="Discount" value={discount} onChange={setDiscount} placeholder="20" suffix="%" />
            </div>
          </Card>
        </TabsContent>
        <TabsContent value="reverse">
          <Card className={CARD}>
            <div className="grid gap-4 sm:grid-cols-2">
              <NumberInput label="Final Price Paid" value={finalPrice} onChange={setFinalPrice} placeholder="80" suffix="$" />
              <NumberInput label="Discount Applied" value={discount} onChange={setDiscount} placeholder="20" suffix="%" />
            </div>
          </Card>
        </TabsContent>
      </Tabs>

      {calc && (
        <div className="grid gap-3 sm:grid-cols-3">
          <ToolResult label="Discount Amount" value={`$${fmtMoney(calc.saved)}`} />
          <ToolResult label="Final Price" value={`$${fmtMoney(calc.final)}`} />
          <ToolResult label="Original Price" value={`$${fmtMoney(calc.original)}`} />
        </div>
      )}
    </div>
  );
}

/* =========================================================
   14. GPA CALCULATOR
========================================================= */
const GRADE_POINTS: Record<string, number> = {
  "A+": 4.0, "A": 4.0, "A-": 3.7,
  "B+": 3.3, "B": 3.0, "B-": 2.7,
  "C+": 2.3, "C": 2.0, "C-": 1.7,
  "D+": 1.3, "D": 1.0, "D-": 0.7,
  "F": 0.0,
};

type Course = { id: number; name: string; credits: string; grade: string };

function GpaCalculator() {
  const [courses, setCourses] = useState<Course[]>([
    { id: 1, name: "Mathematics", credits: "3", grade: "A" },
    { id: 2, name: "Physics", credits: "4", grade: "B+" },
  ]);
  const [newName, setNewName] = useState("");
  const [newCredits, setNewCredits] = useState("3");
  const [newGrade, setNewGrade] = useState("A");

  const addCourse = () => {
    if (!newName.trim()) { toast.error("Please enter a course name"); return; }
    setCourses((c) => [...c, { id: Date.now(), name: newName, credits: newCredits, grade: newGrade }]);
    setNewName("");
    toast.success("Course added");
  };

  const removeCourse = (id: number) => {
    setCourses((c) => c.filter((course) => course.id !== id));
  };

  const calc = useMemo(() => {
    let totalPoints = 0;
    let totalCredits = 0;
    for (const c of courses) {
      const credits = parseFloat(c.credits);
      const points = GRADE_POINTS[c.grade];
      if (!isNaN(credits) && points !== undefined) {
        totalPoints += credits * points;
        totalCredits += credits;
      }
    }
    return totalCredits > 0 ? { gpa: totalPoints / totalCredits, totalCredits } : null;
  }, [courses]);

  return (
    <div className="space-y-4">
      <Card className={CARD}>
        <ToolSection title="Add Course">
          <div className="grid gap-3 sm:grid-cols-[2fr_1fr_1fr_auto]">
            <Input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Course name" />
            <Input type="number" value={newCredits} onChange={(e) => setNewCredits(e.target.value)} placeholder="Credits" min="0" step="0.5" />
            <Select value={newGrade} onValueChange={setNewGrade}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {Object.keys(GRADE_POINTS).map((g) => <SelectItem key={g} value={g}>{g}</SelectItem>)}
              </SelectContent>
            </Select>
            <Button onClick={addCourse} className="gap-1.5 bg-emerald-600 hover:bg-emerald-700">
              <PlusCircle className="h-4 w-4" /> Add
            </Button>
          </div>
        </ToolSection>
      </Card>

      <Card className={CARD}>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Courses ({courses.length})
          </h3>
          {courses.length > 0 && (
            <Button variant="ghost" size="sm" onClick={() => setCourses([])} className="gap-1 text-xs">
              <Trash2 className="h-3 w-3" /> Clear All
            </Button>
          )}
        </div>
        <div className="max-h-72 space-y-2 overflow-y-auto">
          {courses.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-400">No courses added yet</p>
          ) : (
            courses.map((c) => (
              <div key={c.id} className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/50">
                <div className="flex-1">
                  <p className="font-medium text-slate-800 dark:text-slate-100">{c.name}</p>
                  <p className="text-xs text-slate-500">{c.credits} credits • Grade: {c.grade} ({GRADE_POINTS[c.grade]?.toFixed(1)})</p>
                </div>
                <Button variant="ghost" size="sm" onClick={() => removeCourse(c.id)} className="text-rose-500 hover:text-rose-700">
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ))
          )}
        </div>
      </Card>

      {calc && (
        <ToolResult
          label="Your GPA"
          value={fmt(calc.gpa, 2)}
          hint={`Based on ${fmt(calc.totalCredits, 1)} total credit hours`}
        />
      )}
      <InfoBanner>Scale: 4.0 (A+/A = 4.0, A- = 3.7, B+ = 3.3, ... F = 0.0)</InfoBanner>
    </div>
  );
}

/* =========================================================
   15. BILL SPLITTER
========================================================= */
function BillSplitter() {
  const [total, setTotal] = useState("120");
  const [people, setPeople] = useState("4");
  const [tipPct, setTipPct] = useState("15");

  const calc = useMemo(() => {
    const t = parseFloat(total);
    const p = parseInt(people);
    const tp = parseFloat(tipPct);
    if (isNaN(t) || isNaN(p) || isNaN(tp) || p <= 0) return null;
    const tip = (t * tp) / 100;
    const grand = t + tip;
    return { tip, grand, perPerson: grand / p };
  }, [total, people, tipPct]);

  return (
    <div className="space-y-4">
      <Card className={CARD}>
        <div className="grid gap-4 sm:grid-cols-3">
          <NumberInput label="Total Bill" value={total} onChange={setTotal} placeholder="120" suffix="$" />
          <NumberInput label="Number of People" value={people} onChange={setPeople} placeholder="4" />
          <NumberInput label="Tip Percentage" value={tipPct} onChange={setTipPct} placeholder="15" suffix="%" />
        </div>
      </Card>

      {calc && (
        <div className="grid gap-3 sm:grid-cols-3">
          <ToolResult label="Tip Amount" value={`$${fmtMoney(calc.tip)}`} />
          <ToolResult label="Total with Tip" value={`$${fmtMoney(calc.grand)}`} />
          <ToolResult label="Per Person" value={`$${fmtMoney(calc.perPerson)}`} />
        </div>
      )}
    </div>
  );
}

/* =========================================================
   16. TIP CALCULATOR
========================================================= */
function TipCalculator() {
  const [bill, setBill] = useState("50");
  const [tipPct, setTipPct] = useState("15");
  const [people, setPeople] = useState("1");

  const calc = useMemo(() => {
    const b = parseFloat(bill);
    const tp = parseFloat(tipPct);
    const p = parseInt(people);
    if (isNaN(b) || isNaN(tp) || isNaN(p) || p <= 0) return null;
    const tip = (b * tp) / 100;
    const total = b + tip;
    return { tip, total, perPerson: total / p, perPersonTip: tip / p };
  }, [bill, tipPct, people]);

  return (
    <div className="space-y-4">
      <Card className={CARD}>
        <div className="grid gap-4 sm:grid-cols-2">
          <NumberInput label="Bill Amount" value={bill} onChange={setBill} placeholder="50" suffix="$" />
          <NumberInput label="Number of People" value={people} onChange={setPeople} placeholder="1" />
        </div>
        <div className="mt-4">
          <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">Quick Tip Selection</Label>
          <div className="mt-2 grid grid-cols-4 gap-2">
            {[10, 15, 18, 20].map((p) => (
              <Button
                key={p}
                variant={tipPct === String(p) ? "default" : "outline"}
                onClick={() => setTipPct(String(p))}
                className={tipPct === String(p) ? "bg-emerald-600" : ""}
              >
                {p}%
              </Button>
            ))}
          </div>
          <div className="mt-3">
            <Label className="text-xs text-slate-500">Custom: {tipPct}%</Label>
            <Slider
              value={[parseFloat(tipPct) || 0]}
              onValueChange={(v) => setTipPct(String(v[0]))}
              max={50}
              min={0}
              step={1}
              className="mt-1"
            />
          </div>
        </div>
      </Card>

      {calc && (
        <div className="grid gap-3 sm:grid-cols-2">
          <ToolResult label="Tip Amount" value={`$${fmtMoney(calc.tip)}`} />
          <ToolResult label="Total Bill" value={`$${fmtMoney(calc.total)}`} />
          <ToolResult label="Tip Per Person" value={`$${fmtMoney(calc.perPersonTip)}`} />
          <ToolResult label="Total Per Person" value={`$${fmtMoney(calc.perPerson)}`} />
        </div>
      )}
    </div>
  );
}

/* =========================================================
   17. CURRENCY CONVERTER
========================================================= */
// Used only when the live rate service cannot be reached.
const FALLBACK_RATES: Record<string, number> = {
  USD: 1, EUR: 0.92, GBP: 0.79, JPY: 149.5, PKR: 278, INR: 83.2,
  CNY: 7.24, AUD: 1.52, CAD: 1.36,
};
const CURRENCY_NAMES: Record<string, string> = {
  USD: "US Dollar", EUR: "Euro", GBP: "British Pound", JPY: "Japanese Yen",
  PKR: "Pakistani Rupee", INR: "Indian Rupee", CNY: "Chinese Yuan",
  AUD: "Australian Dollar", CAD: "Canadian Dollar",
};

function CurrencyConverter() {
  const [amount, setAmount] = useState("100");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("EUR");
  const [live, setLive] = useState<{ rates: Record<string, number>; updated: string } | null>(null);
  const [status, setStatus] = useState<"loading" | "live" | "offline">("loading");

  useEffect(() => {
    const controller = new AbortController();
    fetch("https://open.er-api.com/v6/latest/USD", { signal: controller.signal })
      .then((res) => res.json())
      .then((data) => {
        if (data.result !== "success") throw new Error("Rate service error");
        const rates = Object.fromEntries(
          Object.keys(FALLBACK_RATES).map((code) => [code, Number(data.rates[code])])
        );
        if (!Object.values(rates).every((rate) => rate > 0)) throw new Error("Missing rates");
        setLive({ rates, updated: new Date(data.time_last_update_unix * 1000).toLocaleDateString() });
        setStatus("live");
      })
      .catch(() => {
        if (!controller.signal.aborted) setStatus("offline");
      });
    return () => controller.abort();
  }, []);

  const RATES = live?.rates ?? FALLBACK_RATES;
  const a = parseFloat(amount);
  const result = isNaN(a) ? null : (a / RATES[from]) * RATES[to];

  const swap = () => {
    setFrom(to);
    setTo(from);
  };

  return (
    <div className="space-y-4">
      <Card className={CARD}>
        <NumberInput label="Amount" value={amount} onChange={setAmount} placeholder="100" suffix={from} />
        <div className="mt-4 grid items-end gap-3 sm:grid-cols-[1fr_auto_1fr]">
          <ToolField label="From">
            <Select value={from} onValueChange={setFrom}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {Object.keys(FALLBACK_RATES).map((c) => (
                  <SelectItem key={c} value={c}>{c} — {CURRENCY_NAMES[c]}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </ToolField>
          <Button
            variant="outline"
            size="icon"
            onClick={swap}
            className="mb-0.5 self-end rounded-full border-emerald-300 text-emerald-600 hover:bg-emerald-50"
            aria-label="Swap currencies"
          >
            <RotateCcw className="h-4 w-4" />
          </Button>
          <ToolField label="To">
            <Select value={to} onValueChange={setTo}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {Object.keys(FALLBACK_RATES).map((c) => (
                  <SelectItem key={c} value={c}>{c} — {CURRENCY_NAMES[c]}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </ToolField>
        </div>
      </Card>

      {result !== null && (
        <ToolResult
          label={`${amount} ${from} =`}
          value={`${fmt(result, 2)} ${to}`}
          hint={`1 ${from} = ${fmt(RATES[to] / RATES[from], 4)} ${to}`}
        />
      )}

      {status === "offline" ? (
        <InfoBanner type="warning">
          Live rates could not be loaded, so approximate saved rates are shown. Do not use them for real transactions.
        </InfoBanner>
      ) : (
        <InfoBanner>
          {live ? `Exchange rates updated ${live.updated}.` : "Loading live exchange rates..."}{" "}
          <a href="https://www.exchangerate-api.com" target="_blank" rel="noreferrer" className="underline underline-offset-2">
            Rates by Exchange Rate API
          </a>
        </InfoBanner>
      )}
    </div>
  );
}

/* =========================================================
   18. ROI CALCULATOR
========================================================= */
function RoiCalculator() {
  const [initial, setInitial] = useState("10000");
  const [finalValue, setFinalValue] = useState("15000");
  const [years, setYears] = useState("3");

  const calc = useMemo(() => {
    const i = parseFloat(initial);
    const f = parseFloat(finalValue);
    const y = parseFloat(years);
    if (isNaN(i) || isNaN(f) || isNaN(y) || i <= 0 || y <= 0) return null;
    const profit = f - i;
    const roi = (profit / i) * 100;
    const annualized = (Math.pow(f / i, 1 / y) - 1) * 100;
    return { profit, roi, annualized };
  }, [initial, finalValue, years]);

  return (
    <div className="space-y-4">
      <Card className={CARD}>
        <div className="grid gap-4 sm:grid-cols-3">
          <NumberInput label="Initial Investment" value={initial} onChange={setInitial} placeholder="10000" suffix="$" />
          <NumberInput label="Final Value" value={finalValue} onChange={setFinalValue} placeholder="15000" suffix="$" />
          <NumberInput label="Time Period" value={years} onChange={setYears} placeholder="3" suffix="yrs" />
        </div>
      </Card>

      {calc && (
        <div className="grid gap-3 sm:grid-cols-3">
          <ToolResult label="Total Profit" value={`$${fmtMoney(calc.profit)}`} hint={calc.profit >= 0 ? "Gain" : "Loss"} />
          <ToolResult label="ROI" value={`${fmt(calc.roi)}%`} hint="Total return" />
          <ToolResult label="Annualized Return" value={`${fmt(calc.annualized)}%`} hint="Per year (CAGR)" />
        </div>
      )}
      <InfoBanner>
        <strong>Formulas:</strong> ROI = (Profit / Initial) × 100 • Annualized = ((Final/Initial)<sup>1/y</sup> − 1) × 100
      </InfoBanner>
    </div>
  );
}

/* =========================================================
   VAT CALCULATOR
========================================================= */
function VatCalculator() {
  const [amount, setAmount] = useState("1000");
  const [rate, setRate] = useState("18");
  const [mode, setMode] = useState<"add" | "remove">("add");

  const a = parseFloat(amount);
  const r = parseFloat(rate);
  const valid = a >= 0 && r >= 0;
  const net = mode === "add" ? a : a / (1 + r / 100);
  const gross = mode === "add" ? a * (1 + r / 100) : a;

  return (
    <div className="space-y-4">
      <Card className={CARD}>
        <Tabs value={mode} onValueChange={(v) => setMode(v as "add" | "remove")}>
          <TabsList className="mb-4">
            <TabsTrigger value="add">Add VAT</TabsTrigger>
            <TabsTrigger value="remove">Remove VAT</TabsTrigger>
          </TabsList>
        </Tabs>
        <div className="grid gap-4 sm:grid-cols-2">
          <NumberInput
            label={mode === "add" ? "Amount without VAT" : "Amount including VAT"}
            value={amount}
            onChange={setAmount}
            min={0}
          />
          <NumberInput label="VAT rate" value={rate} onChange={setRate} min={0} suffix="%" />
        </div>
      </Card>

      {valid && (
        <div className="grid gap-3 sm:grid-cols-3">
          <ToolResult label="Net amount" value={fmtMoney(net)} hint="Without VAT" />
          <ToolResult label="VAT amount" value={fmtMoney(gross - net)} hint={`At ${r}%`} />
          <ToolResult label="Gross amount" value={fmtMoney(gross)} hint="Including VAT" />
        </div>
      )}
    </div>
  );
}

/* =========================================================
   PROFIT & LOSS CALCULATOR
========================================================= */
function ProfitLossCalculator() {
  const [cost, setCost] = useState("800");
  const [price, setPrice] = useState("1000");
  const [quantity, setQuantity] = useState("1");

  const c = parseFloat(cost);
  const p = parseFloat(price);
  const q = parseFloat(quantity);
  const valid = c > 0 && p >= 0 && q > 0;
  const profit = (p - c) * q;
  const label = profit > 0 ? "Profit" : profit < 0 ? "Loss" : "Break-even";

  return (
    <div className="space-y-4">
      <Card className={CARD}>
        <div className="grid gap-4 sm:grid-cols-3">
          <NumberInput label="Cost price per item" value={cost} onChange={setCost} min={0} />
          <NumberInput label="Selling price per item" value={price} onChange={setPrice} min={0} />
          <NumberInput label="Quantity" value={quantity} onChange={setQuantity} min={1} />
        </div>
      </Card>

      {valid ? (
        <div className="grid gap-3 sm:grid-cols-3">
          <ToolResult
            label={label}
            value={fmtMoney(Math.abs(profit))}
            hint={`Cost ${fmtMoney(c * q)} · Revenue ${fmtMoney(p * q)}`}
          />
          <ToolResult label={`${label} on cost`} value={`${fmt(Math.abs((p - c) / c) * 100)}%`} hint="Markup" />
          <ToolResult label="Margin on sales" value={p > 0 ? `${fmt(((p - c) / p) * 100)}%` : "—"} />
        </div>
      ) : (
        <InfoBanner>Enter a cost price and quantity above zero.</InfoBanner>
      )}
    </div>
  );
}

/* =========================================================
   PIXEL <-> EM CONVERTER
========================================================= */
function PxEmConverter() {
  const [base, setBase] = useState("16");
  const [value, setValue] = useState("24");
  const [unit, setUnit] = useState<"px" | "em">("px");

  const b = parseFloat(base);
  const v = parseFloat(value);
  const valid = b > 0 && !isNaN(v);
  const round = (n: number) => String(Math.round(n * 10000) / 10000);
  const px = unit === "px" ? v : v * b;
  const em = unit === "em" ? v : v / b;

  return (
    <div className="space-y-4">
      <Card className={CARD}>
        <Tabs value={unit} onValueChange={(next) => setUnit(next as "px" | "em")}>
          <TabsList className="mb-4">
            <TabsTrigger value="px">Pixels to em</TabsTrigger>
            <TabsTrigger value="em">Em to pixels</TabsTrigger>
          </TabsList>
        </Tabs>
        <div className="grid gap-4 sm:grid-cols-2">
          <NumberInput label="Value" value={value} onChange={setValue} suffix={unit} />
          <NumberInput label="Base font size" value={base} onChange={setBase} min={1} suffix="px" />
        </div>
      </Card>

      {valid && (
        <>
          <div className="grid gap-3 sm:grid-cols-2">
            <ToolResult label="Pixels" value={`${round(px)}px`} />
            <ToolResult label="Em" value={`${round(em)}em`} hint={`1em = ${b}px`} />
          </div>
          <ToolToolbar>
            <CopyButton text={unit === "px" ? `${round(em)}em` : `${round(px)}px`} label="Copy result" />
          </ToolToolbar>
        </>
      )}
    </div>
  );
}

/* =========================================================
   19. WATER INTAKE
========================================================= */
function WaterIntake() {
  const [weight, setWeight] = useState("70");
  const [exercise, setExercise] = useState("30");
  const [climate, setClimate] = useState<"temperate" | "hot" | "cold">("temperate");

  const calc = useMemo(() => {
    const w = parseFloat(weight);
    const e = parseFloat(exercise);
    if (isNaN(w) || isNaN(e)) return null;
    let base = w * 0.035;
    base += (e / 30) * 0.35;
    if (climate === "hot") base += 0.5;
    if (climate === "cold") base -= 0.1;
    base = Math.max(0.5, base);
    const glasses = Math.round((base * 1000) / 250);
    return { liters: base, glasses, ml: base * 1000 };
  }, [weight, exercise, climate]);

  return (
    <div className="space-y-4">
      <Card className={CARD}>
        <div className="grid gap-4 sm:grid-cols-2">
          <NumberInput label="Body Weight" value={weight} onChange={setWeight} placeholder="70" suffix="kg" />
          <NumberInput label="Exercise Duration" value={exercise} onChange={setExercise} placeholder="30" suffix="min" />
        </div>
        <ToolField label="Climate" className="mt-4">
          <RadioGroup value={climate} onValueChange={(v) => setClimate(v as "temperate" | "hot" | "cold")} className="flex gap-4">
            <div className="flex items-center gap-2">
              <RadioGroupItem value="cold" id="cold" />
              <Label htmlFor="cold">Cold</Label>
            </div>
            <div className="flex items-center gap-2">
              <RadioGroupItem value="temperate" id="temp" />
              <Label htmlFor="temp">Temperate</Label>
            </div>
            <div className="flex items-center gap-2">
              <RadioGroupItem value="hot" id="hot" />
              <Label htmlFor="hot">Hot</Label>
            </div>
          </RadioGroup>
        </ToolField>
      </Card>

      {calc && (
        <>
          <ToolResult
            label="Recommended Daily Water Intake"
            value={`${fmt(calc.liters, 2)} L`}
            hint={`${fmt(calc.ml, 0)} ml per day`}
          />
          <Card className={CARD}>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600 dark:text-slate-300">In glasses (250ml each)</span>
              <div className="flex items-center gap-2">
                <Droplet className="h-5 w-5 text-emerald-500" />
                <span className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{calc.glasses}</span>
                <span className="text-sm text-slate-500">glasses</span>
              </div>
            </div>
          </Card>
        </>
      )}
      <InfoBanner>
        General rule: ~35 ml per kg body weight, plus extra for exercise and hot climate. Adjust based on thirst and activity.
      </InfoBanner>
    </div>
  );
}

/* =========================================================
   20. HEART RATE
========================================================= */
function HeartRate() {
  const [age, setAge] = useState("30");

  const calc = useMemo(() => {
    const a = parseInt(age);
    if (isNaN(a) || a <= 0) return null;
    const max = 220 - a;
    const zones = [
      { name: "Zone 1 — Very Light (50-60%)", min: 0.5, max: 0.6, desc: "Warm-up / recovery" },
      { name: "Zone 2 — Light (60-70%)", min: 0.6, max: 0.7, desc: "Fat burn / endurance" },
      { name: "Zone 3 — Moderate (70-80%)", min: 0.7, max: 0.8, desc: "Aerobic fitness" },
      { name: "Zone 4 — Hard (80-90%)", min: 0.8, max: 0.9, desc: "Anaerobic threshold" },
      { name: "Zone 5 — Maximum (90-100%)", min: 0.9, max: 1.0, desc: "Peak performance" },
    ].map((z) => ({
      ...z,
      range: `${Math.round(max * z.min)} – ${Math.round(max * z.max)} bpm`,
    }));
    return { max, zones };
  }, [age]);

  return (
    <div className="space-y-4">
      <Card className={CARD}>
        <NumberInput label="Your Age" value={age} onChange={setAge} placeholder="30" suffix="yrs" />
      </Card>

      {calc && (
        <>
          <ToolResult label="Maximum Heart Rate" value={`${calc.max} bpm`} hint="220 − age" />
          <Card className={CARD}>
            <h3 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <Heart className="h-4 w-4 text-rose-500" /> Target Heart Rate Zones
            </h3>
            <div className="space-y-2">
              {calc.zones.map((z, i) => {
                const colors = [
                  "bg-slate-400", "bg-emerald-400", "bg-emerald-500",
                  "bg-amber-500", "bg-rose-500",
                ];
                return (
                  <div key={i} className="flex items-center gap-3 rounded-lg border border-slate-200 p-3 dark:border-slate-800">
                    <div className={cn("h-10 w-2 rounded-full", colors[i])} />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-slate-800 dark:text-slate-100">{z.name}</p>
                      <p className="text-xs text-slate-500">{z.desc}</p>
                    </div>
                    <span className="font-bold tabular-nums text-emerald-700 dark:text-emerald-400">{z.range}</span>
                  </div>
                );
              })}
            </div>
          </Card>
        </>
      )}
    </div>
  );
}

/* =========================================================
   21. BMR CALCULATOR
========================================================= */
function BmrCalculator() {
  const [gender, setGender] = useState<"male" | "female">("male");
  const [age, setAge] = useState("25");
  const [weight, setWeight] = useState("70");
  const [height, setHeight] = useState("175");

  const calc = useMemo(() => {
    const a = parseFloat(age);
    const w = parseFloat(weight);
    const h = parseFloat(height);
    if (isNaN(a) || isNaN(w) || isNaN(h)) return null;
    const bmr = gender === "male"
      ? 10 * w + 6.25 * h - 5 * a + 5
      : 10 * w + 6.25 * h - 5 * a - 161;
    return { bmr };
  }, [gender, age, weight, height]);

  return (
    <div className="space-y-4">
      <Card className={CARD}>
        <ToolField label="Gender">
          <RadioGroup value={gender} onValueChange={(v) => setGender(v as "male" | "female")} className="flex gap-4">
            <div className="flex items-center gap-2">
              <RadioGroupItem value="male" id="bmrm" />
              <Label htmlFor="bmrm">Male</Label>
            </div>
            <div className="flex items-center gap-2">
              <RadioGroupItem value="female" id="bmrf" />
              <Label htmlFor="bmrf">Female</Label>
            </div>
          </RadioGroup>
        </ToolField>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <NumberInput label="Age" value={age} onChange={setAge} placeholder="25" suffix="yrs" />
          <NumberInput label="Weight" value={weight} onChange={setWeight} placeholder="70" suffix="kg" />
          <NumberInput label="Height" value={height} onChange={setHeight} placeholder="175" suffix="cm" />
        </div>
      </Card>

      {calc && (
        <ToolResult
          label="Basal Metabolic Rate (BMR)"
          value={`${fmt(calc.bmr, 0)} cal/day`}
          hint="Calories your body burns at complete rest"
        />
      )}
      <InfoBanner>
        <strong>Mifflin-St Jeor Equation:</strong><br />
        Men: BMR = 10W + 6.25H − 5A + 5<br />
        Women: BMR = 10W + 6.25H − 5A − 161<br />
        (W = weight kg, H = height cm, A = age)
      </InfoBanner>
    </div>
  );
}

/* =========================================================
   22. SLEEP CALCULATOR
========================================================= */
function SleepCalculator() {
  const [mode, setMode] = useState<"wake" | "bed">("wake");
  const [time, setTime] = useState("07:00");

  const calc = useMemo(() => {
    if (!time) return null;
    const [hStr, mStr] = time.split(":");
    const h = parseInt(hStr);
    const m = parseInt(mStr);
    if (isNaN(h) || isNaN(m)) return null;
    const target = new Date();
    target.setHours(h, m, 0, 0);

    const cycleLen = 90;
    const fallAsleep = 15;
    const cycles = [6, 5, 4, 3];

    if (mode === "wake") {
      const suggestions = cycles.map((c) => {
        const t = new Date(target.getTime() - (c * cycleLen + fallAsleep) * 60 * 1000);
        return { cycles: c, time: t, label: `${c} cycles` };
      });
      return { suggestions, intro: "Go to bed at one of these times:" };
    } else {
      const suggestions = cycles.slice().reverse().map((c) => {
        const t = new Date(target.getTime() + (c * cycleLen + fallAsleep) * 60 * 1000);
        return { cycles: c, time: t, label: `${c} cycles` };
      });
      return { suggestions, intro: "Wake up at one of these times:" };
    }
  }, [mode, time]);

  const fmtT = (d: Date) => d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  return (
    <div className="space-y-4">
      <Card className={CARD}>
        <ToolField label="I want to...">
          <RadioGroup value={mode} onValueChange={(v) => setMode(v as "wake" | "bed")} className="flex gap-4">
            <div className="flex items-center gap-2">
              <RadioGroupItem value="wake" id="wwake" />
              <Label htmlFor="wwake">Wake up at this time</Label>
            </div>
            <div className="flex items-center gap-2">
              <RadioGroupItem value="bed" id="bbed" />
              <Label htmlFor="bbed">Go to bed now / at this time</Label>
            </div>
          </RadioGroup>
        </ToolField>
        <ToolField label={mode === "wake" ? "Wake-up Time" : "Bedtime"} className="mt-4">
          <Input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
        </ToolField>
      </Card>

      {calc && (
        <Card className={CARD}>
          <h3 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <Moon className="h-4 w-4 text-indigo-500" /> {calc.intro}
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {calc.suggestions.map((s, i) => (
              <div
                key={i}
                className={cn(
                  "flex items-center justify-between rounded-lg border p-4",
                  i === 0
                    ? "border-emerald-300 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/30"
                    : "border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/50"
                )}
              >
                <div>
                  <p className={cn(
                    "text-2xl font-bold tabular-nums",
                    i === 0 ? "text-emerald-700 dark:text-emerald-400" : "text-slate-700 dark:text-slate-200"
                  )}>
                    {fmtT(s.time)}
                  </p>
                  <p className="text-xs text-slate-500">{s.label} • {s.cycles * 1.5}h sleep</p>
                </div>
                {i === 0 && <Badge className="bg-emerald-600">Recommended</Badge>}
              </div>
            ))}
          </div>
        </Card>
      )}
      <InfoBanner>
        Sleep cycles last ~90 minutes. Waking at the end of a cycle feels more refreshing. Allow ~15 min to fall asleep.
      </InfoBanner>
    </div>
  );
}

/* =========================================================
   23. STATISTICS CALCULATOR
========================================================= */
function StatisticsCalculator() {
  const [input, setInput] = useState("12, 15, 18, 22, 25, 30, 35, 40, 45, 50");

  const calc = useMemo(() => {
    const nums = input
      .split(/[\s,;\n]+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 0)
      .map((s) => parseFloat(s))
      .filter((n) => !isNaN(n));
    if (nums.length === 0) return null;
    const sorted = [...nums].sort((a, b) => a - b);
    const count = nums.length;
    const sum = nums.reduce((a, b) => a + b, 0);
    const mean = sum / count;
    const min = sorted[0];
    const max = sorted[count - 1];
    const range = max - min;
    const median = count % 2 === 0
      ? (sorted[count / 2 - 1] + sorted[count / 2]) / 2
      : sorted[Math.floor(count / 2)];
    const freq: Record<number, number> = {};
    nums.forEach((n) => (freq[n] = (freq[n] || 0) + 1));
    const maxFreq = Math.max(...Object.values(freq));
    const modes = Object.keys(freq)
      .filter((k) => freq[Number(k)] === maxFreq)
      .map(Number);
    const modeStr = maxFreq === 1 ? "No mode" : modes.map((m) => fmt(m)).join(", ");
    const variance = count > 1 ? nums.reduce((a, b) => a + (b - mean) ** 2, 0) / (count - 1) : 0;
    const stddev = Math.sqrt(variance);
    return { count, sum, mean, median, modeStr, min, max, range, variance, stddev, sorted };
  }, [input]);

  return (
    <div className="space-y-4">
      <Card className={CARD}>
        <ToolField label="Numbers (separated by commas, spaces, or new lines)" hint="Enter as many numbers as you like">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="12, 15, 18, 22, 25..."
            className="min-h-[120px] font-mono text-sm"
          />
        </ToolField>
      </Card>

      {calc ? (
        <>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <ToolResult label="Count" value={fmt(calc.count, 0)} />
            <ToolResult label="Sum" value={fmt(calc.sum)} />
            <ToolResult label="Mean (Average)" value={fmt(calc.mean)} />
            <ToolResult label="Median" value={fmt(calc.median)} />
            <ToolResult label="Mode" value={calc.modeStr} />
            <ToolResult label="Range" value={fmt(calc.range)} />
            <ToolResult label="Min" value={fmt(calc.min)} />
            <ToolResult label="Max" value={fmt(calc.max)} />
            <ToolResult label="Variance" value={fmt(calc.variance)} />
            <ToolResult label="Std Deviation" value={fmt(calc.stddev)} />
          </div>
          <Card className={CARD}>
            <h3 className="mb-2 text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Sorted List</h3>
            <p className="break-words font-mono text-sm text-slate-700 dark:text-slate-300">
              {calc.sorted.map((n) => fmt(n)).join(", ")}
            </p>
          </Card>
        </>
      ) : (
        <InfoBanner type="warning">Please enter at least one valid number.</InfoBanner>
      )}
    </div>
  );
}

/* =========================================================
   24. CHART GENERATOR
========================================================= */
const CHART_COLORS = ["#10b981", "#14b8a6", "#0ea5e9", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899", "#84cc16"];

type DataPoint = { id: number; label: string; value: string };

function ChartGenerator() {
  const [chartType, setChartType] = useState<"bar" | "line" | "pie">("bar");
  const [points, setPoints] = useState<DataPoint[]>([
    { id: 1, label: "Jan", value: "45" },
    { id: 2, label: "Feb", value: "62" },
    { id: 3, label: "Mar", value: "38" },
    { id: 4, label: "Apr", value: "71" },
    { id: 5, label: "May", value: "55" },
  ]);
  const [newLabel, setNewLabel] = useState("");
  const [newValue, setNewValue] = useState("");

  const addPoint = () => {
    if (!newLabel.trim() || !newValue) { toast.error("Enter label and value"); return; }
    setPoints((p) => [...p, { id: Date.now(), label: newLabel, value: newValue }]);
    setNewLabel("");
    setNewValue("");
    toast.success("Data point added");
  };

  const removePoint = (id: number) => {
    setPoints((p) => p.filter((pt) => pt.id !== id));
  };

  const chartData = points.map((p) => ({ name: p.label, value: parseFloat(p.value) || 0 }));

  const csvContent = useMemo(() => {
    return "label,value\n" + points.map((p) => `${p.label},${p.value}`).join("\n");
  }, [points]);

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-[1fr_1.4fr]">
        <Card className={CARD}>
          <ToolSection title="Data Points">
            <div className="space-y-2">
              <div className="grid grid-cols-[1fr_1fr_auto] gap-2">
                <Input value={newLabel} onChange={(e) => setNewLabel(e.target.value)} placeholder="Label" />
                <Input type="number" value={newValue} onChange={(e) => setNewValue(e.target.value)} placeholder="Value" />
                <Button onClick={addPoint} size="icon" className="bg-emerald-600 hover:bg-emerald-700">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <div className="max-h-48 space-y-1 overflow-y-auto">
                {points.map((p) => (
                  <div key={p.id} className="flex items-center gap-2 rounded border border-slate-200 bg-slate-50 p-2 text-sm dark:border-slate-800 dark:bg-slate-800/50">
                    <span className="flex-1 font-medium">{p.label}</span>
                    <span className="tabular-nums text-slate-600 dark:text-slate-300">{p.value}</span>
                    <Button variant="ghost" size="sm" onClick={() => removePoint(p.id)} className="h-6 px-2 text-rose-500">
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </ToolSection>
          <Separator className="my-3" />
          <ToolField label="Chart Type">
            <Select value={chartType} onValueChange={(v) => setChartType(v as "bar" | "line" | "pie")}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="bar">Bar Chart</SelectItem>
                <SelectItem value="line">Line Chart</SelectItem>
                <SelectItem value="pie">Pie Chart</SelectItem>
              </SelectContent>
            </Select>
          </ToolField>
          <div className="mt-3">
            <DownloadButton content={csvContent} filename="chart-data.csv" label="Export CSV" />
          </div>
        </Card>

        <Card className={CARD}>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <BarChart3 className="h-4 w-4 text-emerald-500" /> Live Chart Preview
            </h3>
            <Badge className="bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400">
              {chartType.toUpperCase()}
            </Badge>
          </div>
          <div className="h-72 w-full">
            {chartData.length === 0 ? (
              <div className="flex h-full items-center justify-center text-sm text-slate-400">
                Add data points to see the chart
              </div>
            ) : chartType === "bar" ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="value" fill="#10b981" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : chartType === "line" ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="value" stroke="#10b981" strokeWidth={3} dot={{ fill: "#10b981", r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={90}
                    label={(e: { name: string }) => e.name}
                  >
                    {chartData.map((_, i) => (
                      <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </Card>
      </div>

      <InfoBanner>
        Add or remove data points on the left and the chart updates instantly. Switch chart type to bar, line, or pie. Export your data as CSV.
      </InfoBanner>
    </div>
  );
}

/* =========================================================
   CAMELCASE EXPORTS (matched to toolType kebab-case)
========================================================= */
export const basicCalculator = BasicCalculator;
export const scientificCalculator = ScientificCalculator;
export const percentageCalculator = PercentageCalculator;
export const compoundInterest = CompoundInterest;
export const simpleInterest = SimpleInterest;
export const emiCalculator = EmiCalculator;
export const loanCalculator = LoanCalculator;
export const unitConverter = UnitConverter;
export const temperatureConverter = TemperatureConverter;
export const ageCalculator = AgeCalculator;
export const bmiCalculator = BmiCalculator;
export const calorieCalculator = CalorieCalculator;
export const discountCalculator = DiscountCalculator;
export const gpaCalculator = GpaCalculator;
export const billSplitter = BillSplitter;
export const tipCalculator = TipCalculator;
export const currencyConverter = CurrencyConverter;
export const roiCalculator = RoiCalculator;
export const waterIntake = WaterIntake;
export const heartRate = HeartRate;
export const bmrCalculator = BmrCalculator;
export const sleepCalculator = SleepCalculator;
export const statisticsCalculator = StatisticsCalculator;
export const chartGenerator = ChartGenerator;
export const vatCalculator = VatCalculator;
export const profitLoss = ProfitLossCalculator;
export const pxEm = PxEmConverter;
