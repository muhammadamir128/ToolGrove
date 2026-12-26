"use client";

import { useState, useMemo, useEffect } from "react";
import {
  Plus, X, RotateCcw, History, PlusCircle,
  Trash2, Droplet, Heart, Moon, BarChart3,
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
  OutputArea, ToolToolbar, ToolSection, InfoBanner, NumberInput,
} from "./shared";
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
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
function BasicCalculator() {
  const [display, setDisplay] = useState("0");
  const [expression, setExpression] = useState("");
  const [history, setHistory] = useState<string[]>([]);

  const inputDigit = (d: string) => {
    if (display === "0" && d !== ".") setDisplay(d);
    else if (d === "." && display.includes(".")) return;
    else setDisplay(display + d);
  };

  const inputOperator = (op: string) => {
    const sym = op === "*" ? "×" : op === "/" ? "÷" : op === "-" ? "−" : op;
    const base = expression || display;
    setExpression(base + " " + sym + " ");
    setDisplay("0");
  };

  const calculate = () => {
    const full = (expression + display).trim();
    const result = safeEval(full);
    if (isNaN(result)) {
      toast.error("Invalid expression");
      return;
    }
    const rounded = fmt(result, 8);
    setHistory((h) => [`${full} = ${rounded}`, ...h].slice(0, 10));
    setDisplay(rounded);
    setExpression("");
  };

  const clearAll = () => {
    setDisplay("0");
    setExpression("");
  };

  const toggleSign = () => {
    setDisplay((d) => (d.startsWith("-") ? d.slice(1) : "-" + d));
  };

  const percent = () => {
    const v = parseFloat(display);
    if (!isNaN(v)) setDisplay(fmt(v / 100, 8));
  };

  const buttons = [
    { label: "C", action: clearAll, cls: "bg-rose-50 text-rose-600 hover:bg-rose-100 dark:bg-rose-950/40 dark:text-rose-400" },
    { label: "±", action: toggleSign, cls: "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200" },
    { label: "%", action: percent, cls: "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200" },
    { label: "÷", action: () => inputOperator("/"), cls: "bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-400" },
    { label: "7", action: () => inputDigit("7") },
    { label: "8", action: () => inputDigit("8") },
    { label: "9", action: () => inputDigit("9") },
    { label: "×", action: () => inputOperator("*"), cls: "bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-400" },
    { label: "4", action: () => inputDigit("4") },
    { label: "5", action: () => inputDigit("5") },
    { label: "6", action: () => inputDigit("6") },
    { label: "−", action: () => inputOperator("-"), cls: "bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-400" },
    { label: "1", action: () => inputDigit("1") },
    { label: "2", action: () => inputDigit("2") },
    { label: "3", action: () => inputDigit("3") },
    { label: "+", action: () => inputOperator("+"), cls: "bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-400" },
    { label: "0", action: () => inputDigit("0"), cls: "col-span-2" },
    { label: ".", action: () => inputDigit(".") },
    { label: "=", action: calculate, cls: "bg-emerald-600 text-white hover:bg-emerald-700" },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-[1.2fr_1fr]">
      <Card className={CARD}>
        <div className="mb-3 rounded-lg bg-slate-900 p-4 text-right text-slate-100">
          <div className="min-h-[20px] text-xs text-slate-400">{expression || "\u00A0"}</div>
          <div className="truncate text-3xl font-bold tabular-nums">{display}</div>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {buttons.map((b) => (
            <Button
              key={b.label}
              variant="ghost"
              onClick={b.action}
              className={cn(
                "h-14 text-lg font-semibold",
                b.cls || "bg-slate-50 text-slate-800 hover:bg-slate-100 dark:bg-slate-800/50 dark:text-slate-100 dark:hover:bg-slate-800"
              )}
            >
              {b.label}
            </Button>
          ))}
        </div>
      </Card>

      <Card className={CARD}>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <History className="h-4 w-4" /> History
          </h3>
          {history.length > 0 && (
            <Button variant="ghost" size="sm" onClick={() => setHistory([])} className="gap-1 text-xs">
              <Trash2 className="h-3 w-3" /> Clear
            </Button>
          )}
        </div>
        <div className="max-h-80 space-y-2 overflow-y-auto pr-1">
          {history.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-400">No calculations yet</p>
          ) : (
            history.map((h, i) => (
              <div
                key={i}
                className="cursor-pointer rounded-lg border border-slate-200 bg-slate-50 p-2 text-sm hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/50 dark:hover:bg-slate-800"
                onClick={() => {
                  const r = h.split(" = ")[1];
                  setDisplay(r);
                  setExpression("");
                }}
              >
                {h}
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  );
}

/* =========================================================
   2. SCIENTIFIC CALCULATOR
========================================================= */
function ScientificCalculator() {
  const [display, setDisplay] = useState("0");
  const [expr, setExpr] = useState("");
  const [memory, setMemory] = useState(0);
  const [angleMode, setAngleMode] = useState<"deg" | "rad">("deg");
  const [history, setHistory] = useState<string[]>([]);

  const update = (val: string) => {
    setExpr((e) => (e === "0" ? val : e + val));
    setDisplay((d) => (d === "0" ? val : d + val));
  };

  const clearAll = () => { setExpr(""); setDisplay("0"); };
  const backspace = () => {
    setExpr((e) => e.slice(0, -1));
    setDisplay((d) => d.slice(0, -1) || "0");
  };

  const compute = (transformation?: (s: string) => string) => {
    const final = transformation ? transformation(expr || display) : expr || display;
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
      .replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-")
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
      setHistory((h) => [`${final} = ${rounded}`, ...h].slice(0, 10));
      setDisplay(rounded);
      setExpr(rounded);
    } catch {
      toast.error("Invalid expression");
    }
  };

  const sciButtons: { label: string; onClick: () => void; cls?: string }[] = [
    { label: "sin", onClick: () => update("sin(") },
    { label: "cos", onClick: () => update("cos(") },
    { label: "tan", onClick: () => update("tan(") },
    { label: "log", onClick: () => update("log(") },
    { label: "ln", onClick: () => update("ln(") },
    { label: "√", onClick: () => update("√(") },
    { label: "x²", onClick: () => update("^2") },
    { label: "x^y", onClick: () => update("^") },
    { label: "!", onClick: () => update("!") },
    { label: "π", onClick: () => update("π") },
    { label: "e", onClick: () => update("e") },
    { label: "(", onClick: () => update("(") },
    { label: ")", onClick: () => update(")") },
    { label: "1/x", onClick: () => compute((s) => "1/(" + s + ")") },
    { label: "MC", onClick: () => { setMemory(0); toast.success("Memory cleared"); } },
    { label: "MR", onClick: () => update(String(memory)) },
    { label: "M+", onClick: () => {
      const v = safeEval(expr || display);
      if (!isNaN(v)) { setMemory((m) => m + v); toast.success("Added to memory"); }
    } },
  ];

  const basicButtons: { label: string; onClick: () => void; cls?: string }[] = [
    { label: "C", onClick: clearAll, cls: "bg-rose-50 text-rose-600 hover:bg-rose-100 dark:bg-rose-950/40 dark:text-rose-400" },
    { label: "⌫", onClick: backspace, cls: "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200" },
    { label: "%", onClick: () => update("%"), cls: "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200" },
    { label: "÷", onClick: () => update("÷"), cls: "bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-400" },
    { label: "7", onClick: () => update("7") },
    { label: "8", onClick: () => update("8") },
    { label: "9", onClick: () => update("9") },
    { label: "×", onClick: () => update("×"), cls: "bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-400" },
    { label: "4", onClick: () => update("4") },
    { label: "5", onClick: () => update("5") },
    { label: "6", onClick: () => update("6") },
    { label: "−", onClick: () => update("−"), cls: "bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-400" },
    { label: "1", onClick: () => update("1") },
    { label: "2", onClick: () => update("2") },
    { label: "3", onClick: () => update("3") },
    { label: "+", onClick: () => update("+"), cls: "bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-400" },
    { label: "0", onClick: () => update("0") },
    { label: ".", onClick: () => update(".") },
    { label: "=", onClick: () => compute(), cls: "bg-emerald-600 text-white hover:bg-emerald-700" },
  ];

  return (
    <div className="space-y-4">
      <Card className={CARD}>
        <div className="mb-3 flex items-center justify-between">
          <Badge variant="outline" className="bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400">
            Memory: {fmt(memory, 4)}
          </Badge>
          <div className="flex gap-1">
            <Button
              size="sm"
              variant={angleMode === "deg" ? "default" : "outline"}
              onClick={() => setAngleMode("deg")}
              className={angleMode === "deg" ? "bg-emerald-600" : ""}
            >DEG</Button>
            <Button
              size="sm"
              variant={angleMode === "rad" ? "default" : "outline"}
              onClick={() => setAngleMode("rad")}
              className={angleMode === "rad" ? "bg-emerald-600" : ""}
            >RAD</Button>
          </div>
        </div>
        <div className="mb-3 rounded-lg bg-slate-900 p-4 text-right text-slate-100">
          <div className="min-h-[24px] truncate text-xs text-slate-400">{angleMode.toUpperCase()} mode</div>
          <div className="truncate text-3xl font-bold tabular-nums">{display}</div>
        </div>

        <div className="grid gap-3 md:grid-cols-[1fr_1.5fr]">
          <div className="grid grid-cols-3 gap-2">
            {sciButtons.map((b) => (
              <Button key={b.label} variant="ghost" onClick={b.onClick}
                className={cn("h-12 text-sm font-semibold", b.cls || "bg-slate-50 text-slate-700 hover:bg-slate-100 dark:bg-slate-800/50 dark:text-slate-200")}>
                {b.label}
              </Button>
            ))}
          </div>
          <div className="grid grid-cols-4 gap-2">
            {basicButtons.map((b) => (
              <Button key={b.label} variant="ghost" onClick={b.onClick}
                className={cn("h-12 text-base font-semibold", b.cls || "bg-slate-50 text-slate-800 hover:bg-slate-100 dark:bg-slate-800/50 dark:text-slate-100")}>
                {b.label}
              </Button>
            ))}
          </div>
        </div>
      </Card>

      {history.length > 0 && (
        <Card className={CARD}>
          <div className="mb-2 flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <History className="h-4 w-4" /> History
            </h3>
            <Button variant="ghost" size="sm" onClick={() => setHistory([])} className="gap-1 text-xs">
              <Trash2 className="h-3 w-3" /> Clear
            </Button>
          </div>
          <div className="max-h-48 space-y-2 overflow-y-auto">
            {history.map((h, i) => (
              <div key={i} className="rounded-lg bg-slate-50 p-2 text-sm dark:bg-slate-800/50">{h}</div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}

/* =========================================================
   3. PERCENTAGE CALCULATOR
========================================================= */
function PercentageCalculator() {
  const [mode, setMode] = useState("of");
  const [x, setX] = useState("");
  const [y, setY] = useState("");

  const results = useMemo(() => {
    const a = parseFloat(x);
    const b = parseFloat(y);
    if (mode === "of") {
      if (isNaN(a) || isNaN(b)) return null;
      return { label: `${a}% of ${b}`, value: fmt((a / 100) * b) };
    } else if (mode === "isWhat") {
      if (isNaN(a) || isNaN(b) || b === 0) return null;
      return { label: `${a} is what % of ${b}`, value: fmt((a / b) * 100) + "%" };
    } else {
      if (isNaN(a) || isNaN(b) || a === 0) return null;
      const diff = ((b - a) / Math.abs(a)) * 100;
      return {
        label: `% change from ${a} to ${b}`,
        value: (diff >= 0 ? "+" : "") + fmt(diff) + "%",
        sub: diff >= 0 ? "Increase" : "Decrease",
      };
    }
  }, [mode, x, y]);

  return (
    <div className="space-y-4">
      <Tabs value={mode} onValueChange={setMode}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="of">X% of Y</TabsTrigger>
          <TabsTrigger value="isWhat">X is what % of Y</TabsTrigger>
          <TabsTrigger value="change">% Change</TabsTrigger>
        </TabsList>
        <TabsContent value="of">
          <Card className={CARD}>
            <div className="grid gap-4 sm:grid-cols-2">
              <NumberInput label="Percentage (X)" value={x} onChange={setX} placeholder="20" suffix="%" />
              <NumberInput label="Of Value (Y)" value={y} onChange={setY} placeholder="150" />
            </div>
          </Card>
        </TabsContent>
        <TabsContent value="isWhat">
          <Card className={CARD}>
            <div className="grid gap-4 sm:grid-cols-2">
              <NumberInput label="Value (X)" value={x} onChange={setX} placeholder="30" />
              <NumberInput label="Total (Y)" value={y} onChange={setY} placeholder="150" />
            </div>
          </Card>
        </TabsContent>
        <TabsContent value="change">
          <Card className={CARD}>
            <div className="grid gap-4 sm:grid-cols-2">
              <NumberInput label="From (X)" value={x} onChange={setX} placeholder="100" />
              <NumberInput label="To (Y)" value={y} onChange={setY} placeholder="125" />
            </div>
          </Card>
        </TabsContent>
      </Tabs>

      {results && (
        <ToolResult
          label={results.label}
          value={results.value}
          hint={results.sub}
        />
      )}

      <InfoBanner>
        Tip: All calculations update live as you type. Switch tabs to change calculation mode.
      </InfoBanner>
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

  const calc = useMemo(() => {
    const P = parseFloat(principal);
    const r = parseFloat(rate) / 100;
    const t = parseFloat(years);
    const n = parseFloat(freq);
    if (isNaN(P) || isNaN(r) || isNaN(t) || isNaN(n) || n <= 0) return null;
    const amount = P * Math.pow(1 + r / n, n * t);
    const interest = amount - P;
    const breakdown = Array.from({ length: Math.ceil(t) }, (_, i) => {
      const yr = i + 1;
      const a = P * Math.pow(1 + r / n, n * yr);
      return {
        year: `Year ${yr}`,
        balance: Math.round(a),
        interest: Math.round(a - P),
      };
    });
    return { amount, interest, breakdown, P };
  }, [principal, rate, years, freq]);

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <Card className={CARD}>
          <ToolSection title="Inputs">
            <div className="space-y-3">
              <NumberInput label="Principal Amount" value={principal} onChange={setPrincipal} placeholder="10000" suffix="$" />
              <NumberInput label="Annual Interest Rate" value={rate} onChange={setRate} placeholder="8" suffix="%" />
              <NumberInput label="Time Period" value={years} onChange={setYears} placeholder="5" suffix="yrs" />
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
          </ToolSection>
        </Card>

        <div className="space-y-3">
          {calc && (
            <>
              <ToolResult label="Final Amount" value={`$${fmtMoney(calc.amount)}`} />
              <div className="grid grid-cols-2 gap-3">
                <ToolResult label="Total Interest" value={`$${fmtMoney(calc.interest)}`} />
                <ToolResult label="Growth %" value={`${fmt((calc.interest / calc.P) * 100)}%`} />
              </div>
            </>
          )}
        </div>
      </div>

      {calc && (
        <Card className={CARD}>
          <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Yearly Breakdown</h3>
          <div className="space-y-2">
            {calc.breakdown.map((b) => {
              const maxBal = calc.breakdown[calc.breakdown.length - 1].balance;
              const pct = (b.balance / maxBal) * 100;
              return (
                <div key={b.year} className="grid grid-cols-[80px_1fr_120px] items-center gap-3">
                  <span className="text-sm font-medium text-slate-600 dark:text-slate-300">{b.year}</span>
                  <div className="h-6 rounded bg-slate-100 dark:bg-slate-800">
                    <div className="h-full rounded bg-gradient-to-r from-emerald-500 to-teal-500" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="text-right text-sm font-semibold tabular-nums">${fmtMoney(b.balance, 0)}</span>
                </div>
              );
            })}
          </div>
        </Card>
      )}

      <InfoBanner>
        <strong>Formula:</strong> A = P × (1 + r/n)<sup>n×t</sup> where P = principal, r = annual rate, n = compounds per year, t = years.
      </InfoBanner>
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
