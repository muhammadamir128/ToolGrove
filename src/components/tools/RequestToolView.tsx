"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  CheckCircle2,
  ChevronDown,
  Copy,
  Download,
  FileJson,
  FileSpreadsheet,
  Loader2,
  RefreshCw,
  Sparkles,
  Type,
  Upload,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";
import { categories } from "@/lib/tools-data";
import { cn } from "@/lib/utils";

interface NodeOption {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  suggestedCategory?: string;
}

const INPUT_NODES: NodeOption[] = [
  { id: "csv-md", label: "CSV / Markdown", icon: FileSpreadsheet, suggestedCategory: "converters" },
  { id: "raw-text", label: "Raw Text", icon: Type, suggestedCategory: "text-tools" },
  { id: "file-upload", label: "File Upload", icon: Upload, suggestedCategory: "pdf-tools" },
];

const ACTION_NODES: NodeOption[] = [
  { id: "transform", label: "Transform", icon: RefreshCw, suggestedCategory: "converters" },
  { id: "calculate", label: "Calculate", icon: Calculator, suggestedCategory: "calculators" },
  { id: "format-parse", label: "Format / Parse", icon: Sparkles, suggestedCategory: "developer-tools" },
];

const OUTPUT_NODES: NodeOption[] = [
  { id: "download", label: "Download File", icon: Download },
  { id: "copy", label: "Copy to Clipboard", icon: Copy },
  { id: "export-json", label: "Export JSON", icon: FileJson },
];

function NodeConnector({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <div
      aria-hidden
      className="relative flex h-10 w-full items-center justify-center lg:h-auto lg:w-16"
    >
      {/* Desktop horizontal glowing connector */}
      <div className="relative hidden w-full items-center lg:flex">
        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]" />
        <div className="relative h-[2px] flex-1 overflow-hidden bg-emerald-500/45">
          {!reducedMotion && (
            <motion.span
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
              className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-emerald-200 to-transparent"
            />
          )}
        </div>
        <span className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-emerald-400/65 bg-emerald-100 shadow-[0_0_18px_rgba(16,185,129,0.55)] dark:bg-[#081f1a]">
          <motion.span
            animate={reducedMotion ? undefined : { scale: [0.82, 1.22, 0.82], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="h-2.5 w-2.5 rounded-full bg-emerald-500 dark:bg-emerald-300"
          />
        </span>
        <div className="relative h-[2px] flex-1 overflow-hidden bg-emerald-500/45">
          {!reducedMotion && (
            <motion.span
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 2.2, delay: 0.75, repeat: Infinity, ease: "linear" }}
              className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-emerald-200 to-transparent"
            />
          )}
        </div>
        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]" />
      </div>

      {/* Mobile vertical connector */}
      <div className="flex h-full flex-col items-center lg:hidden">
        <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
        <span className="w-[2px] flex-1 bg-emerald-500/45" />
        <span className="flex h-4 w-4 items-center justify-center rounded-full border border-emerald-400/65 bg-emerald-100 dark:bg-[#081f1a]">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-300" />
        </span>
        <span className="w-[2px] flex-1 bg-emerald-500/45" />
        <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
      </div>
    </div>
  );
}

function FlowNodeCard({
  title,
  options,
  selectedId,
  onSelect,
  index,
  reducedMotion,
}: {
  title: string;
  options: NodeOption[];
  selectedId: string;
  onSelect: (opt: NodeOption) => void;
  index: number;
  reducedMotion: boolean;
}) {
  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="tg-req-node rounded-2xl p-4 sm:p-5"
    >
      <h2 className="mb-3.5 text-sm font-bold tracking-tight text-slate-900 dark:text-white">
        {title}
      </h2>

      <div className="space-y-2.5">
        {options.map((opt) => {
          const Icon = opt.icon;
          const active = opt.id === selectedId;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onSelect(opt)}
              aria-pressed={active}
              className={cn(
                "tg-req-chip group flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold transition-all active:scale-[0.985]",
                active && "tg-req-chip-active"
              )}
            >
              <Icon
                className={cn(
                  "h-4 w-4 shrink-0 transition-colors",
                  active
                    ? "text-emerald-700 dark:text-emerald-300"
                    : "text-emerald-600/75 group-hover:text-emerald-600 dark:text-emerald-400/75 dark:group-hover:text-emerald-300"
                )}
              />
              <span
                className={cn(
                  "flex-1 truncate",
                  active
                    ? "text-emerald-900 dark:text-emerald-50"
                    : "text-slate-700 dark:text-slate-300 dark:group-hover:text-white"
                )}
              >
                {opt.label}
              </span>
              <span
                aria-hidden
                className={cn(
                  "h-2 w-2 shrink-0 rounded-full transition-all",
                  active
                    ? "bg-emerald-500 shadow-[0_0_8px_rgba(52,211,153,0.95)] dark:bg-emerald-300"
                    : "bg-slate-300/80 dark:bg-white/[0.12]"
                )}
              />
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}

export function RequestToolView() {
  const { goHome, user } = useStore();
  const prefersReducedMotion = useReducedMotion();

  const [inputNode, setInputNode] = useState<NodeOption>(INPUT_NODES[0]);
  const [actionNode, setActionNode] = useState<NodeOption>(ACTION_NODES[0]);
  const [outputNode, setOutputNode] = useState<NodeOption>(OUTPUT_NODES[0]);

  const [name, setName] = useState("");
  const [categoryId, setCategoryId] = useState("converters");
  const [categoryLocked, setCategoryLocked] = useState(false);

  const [showDetails, setShowDetails] = useState(false);
  const [notes, setNotes] = useState("");
  const [useCase, setUseCase] = useState("");
  const [emailDraft, setEmailDraft] = useState<string | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [submittedFlow, setSubmittedFlow] = useState<string | null>(null);

  const email = emailDraft ?? user?.email ?? "";
  const flowSummary = `Input: ${inputNode.label} -> Action: ${actionNode.label} -> Output: ${outputNode.label}`;

  const handleSelectAction = (opt: NodeOption) => {
    setActionNode(opt);
    if (!categoryLocked && opt.suggestedCategory) {
      setCategoryId(opt.suggestedCategory);
    }
  };

  const handleSelectInput = (opt: NodeOption) => {
    setInputNode(opt);
    if (!categoryLocked && actionNode.id === "transform" && opt.suggestedCategory) {
      setCategoryId(opt.suggestedCategory);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Please enter a name for your tool idea.");
      return;
    }
    const combinedDescription = notes.trim()
      ? `${flowSummary}. ${notes.trim()}`
      : `${flowSummary}. Browser-based client-side utility built from visual flow nodes.`;

    setSubmitting(true);
    try {
      const res = await fetch("/api/tools/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          categoryId,
          description: combinedDescription.slice(0, 2000),
          useCase: useCase.trim(),
          email: email.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        toast.error(data.error || "Could not submit your request.");
        return;
      }
      setSubmittedFlow(`${name.trim()} — ${flowSummary}`);
      setName("");
      setNotes("");
      setUseCase("");
      setShowDetails(false);
      toast.success("Tool request submitted! Thank you.");
    } catch {
      toast.error("Could not reach the server. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="tg-req-page relative isolate -mt-[84px] min-h-[76vh] overflow-x-clip pb-20 pt-[84px]">
      <style>{`
        .tg-req-page {
          background:
            radial-gradient(ellipse 75% 42% at 50% 8%, rgba(16,185,129,0.12) 0%, transparent 72%),
            #f3faf7;
        }
        .dark .tg-req-page {
          background:
            radial-gradient(ellipse 78% 46% at 50% 10%, rgba(16,185,129,0.15) 0%, rgba(6,78,59,0.08) 42%, transparent 74%),
            #040d0f;
        }
        .tg-req-node {
          background: rgba(255,255,255,0.94);
          border: 1px solid rgba(16,185,129,0.22);
          box-shadow: 0 14px 36px -20px rgba(6,95,70,0.22), inset 0 1px 0 rgba(255,255,255,0.9);
        }
        .dark .tg-req-node {
          background: linear-gradient(180deg, rgba(11,24,22,0.94) 0%, rgba(7,15,17,0.98) 100%);
          border: 1px solid rgba(110,231,183,0.14);
          box-shadow: 0 20px 46px -22px rgba(0,0,0,0.88), inset 0 1px 0 rgba(236,253,245,0.06);
        }
        .tg-req-chip {
          background: rgba(241,245,249,0.85);
          border: 1px solid rgba(203,213,225,0.85);
        }
        .tg-req-chip:hover {
          border-color: rgba(16,185,129,0.45);
          background: rgba(236,253,245,0.9);
        }
        .tg-req-chip-active {
          background: linear-gradient(90deg, rgba(16,185,129,0.16) 0%, rgba(20,184,166,0.1) 100%);
          border-color: rgba(16,185,129,0.58);
          box-shadow: 0 6px 18px -10px rgba(16,185,129,0.45);
        }
        .dark .tg-req-chip {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(110,231,183,0.14);
        }
        .dark .tg-req-chip:hover {
          background: rgba(16,185,129,0.09);
          border-color: rgba(52,211,153,0.38);
        }
        .dark .tg-req-chip-active {
          background: linear-gradient(90deg, rgba(16,185,129,0.22) 0%, rgba(20,184,166,0.12) 100%);
          border-color: rgba(52,211,153,0.62);
          box-shadow: 0 0 20px -6px rgba(16,185,129,0.58), inset 0 1px 0 rgba(236,253,245,0.16);
        }
        .tg-req-dock {
          background: rgba(255,255,255,0.96);
          border: 1px solid rgba(16,185,129,0.24);
          box-shadow: 0 18px 44px -22px rgba(6,95,70,0.24);
        }
        .dark .tg-req-dock {
          background: linear-gradient(180deg, rgba(11,25,23,0.96) 0%, rgba(7,15,17,0.98) 100%);
          border: 1px solid rgba(110,231,183,0.16);
          box-shadow: 0 24px 56px -22px rgba(0,0,0,0.9), inset 0 1px 0 rgba(236,253,245,0.07);
        }
        .dark .tg-req-submit {
          box-shadow: 0 0 24px -4px rgba(52,211,153,0.72), inset 0 1px 0 rgba(236,253,245,0.45);
        }
      `}</style>

      {/* Subtle architectural grid overlay */}
      <div
        aria-hidden
        className="bg-grid-pattern-sm pointer-events-none absolute inset-x-0 top-0 h-[560px] opacity-30 dark:opacity-[0.12]"
        style={{
          maskImage: "linear-gradient(to bottom, black 0%, black 55%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, black 0%, black 55%, transparent 100%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1040px] px-4 pt-7 sm:px-6 lg:px-8">
        {/* Top Back Link */}
        <button
          type="button"
          onClick={goHome}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-emerald-700 sm:text-sm dark:text-slate-400 dark:hover:text-emerald-300"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </button>

        {/* Centered Minimalist Heading */}
        <motion.header
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38 }}
          className="mx-auto mt-6 max-w-2xl text-center sm:mt-8"
        >
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Request a New Tool
          </h1>
          <p className="mt-2 text-sm text-slate-600 sm:text-[15px] dark:text-slate-300/75">
            Build your tool concept visually by connecting input, action, and output nodes
          </p>
        </motion.header>

        {submittedFlow ? (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="tg-req-dock mx-auto mt-10 flex max-w-xl flex-col items-center rounded-2xl px-6 py-12 text-center"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-300">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <h2 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
              Suggestion Received!
            </h2>
            <p className="mt-2 max-w-md rounded-xl border border-emerald-200/80 bg-emerald-50/70 px-3.5 py-2 font-mono text-xs text-emerald-800 dark:border-emerald-500/25 dark:bg-emerald-950/60 dark:text-emerald-200">
              {submittedFlow}
            </p>
            <p className="mt-3 max-w-md text-sm text-slate-600 dark:text-slate-400">
              Our team reviews every tool request and prioritizes the most helpful ones.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-2.5">
              <Button
                type="button"
                onClick={() => setSubmittedFlow(null)}
                className="rounded-xl bg-emerald-600 px-5 text-white hover:bg-emerald-500 dark:bg-emerald-400 dark:text-[#04211a] dark:hover:bg-emerald-300"
              >
                Build Another Flow
              </Button>
              <Button type="button" variant="outline" onClick={goHome} className="rounded-xl">
                Back to Home
              </Button>
            </div>
          </motion.div>
        ) : (
          <>
            {/* STYLE 05 · Interactive 3-Node Input -> Action -> Output Flow Builder */}
            <section
              aria-label="Visual tool flow builder"
              className="mt-10 grid grid-cols-1 items-center gap-0 lg:grid-cols-[1fr_auto_1fr_auto_1fr]"
            >
              <FlowNodeCard
                title="1. Input: File / Text"
                options={INPUT_NODES}
                selectedId={inputNode.id}
                onSelect={handleSelectInput}
                index={0}
                reducedMotion={Boolean(prefersReducedMotion)}
              />

              <NodeConnector reducedMotion={Boolean(prefersReducedMotion)} />

              <FlowNodeCard
                title="2. Action: Convert / Calculate"
                options={ACTION_NODES}
                selectedId={actionNode.id}
                onSelect={handleSelectAction}
                index={1}
                reducedMotion={Boolean(prefersReducedMotion)}
              />

              <NodeConnector reducedMotion={Boolean(prefersReducedMotion)} />

              <FlowNodeCard
                title="3. Output: Download / Copy"
                options={OUTPUT_NODES}
                selectedId={outputNode.id}
                onSelect={setOutputNode}
                index={2}
                reducedMotion={Boolean(prefersReducedMotion)}
              />
            </section>

            {/* Live Selected Pipeline Strip */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-[11.5px] font-medium text-slate-500 dark:text-slate-400">
              <span className="font-mono uppercase tracking-[0.06em] text-emerald-700 dark:text-emerald-400">
                Active Flow:
              </span>
              <span className="rounded-full border border-emerald-200/80 bg-white/80 px-2.5 py-0.5 text-slate-700 dark:border-emerald-500/25 dark:bg-emerald-950/50 dark:text-emerald-200">
                {inputNode.label}
              </span>
              <span aria-hidden className="text-emerald-500">→</span>
              <span className="rounded-full border border-emerald-200/80 bg-white/80 px-2.5 py-0.5 text-slate-700 dark:border-emerald-500/25 dark:bg-emerald-950/50 dark:text-emerald-200">
                {actionNode.label}
              </span>
              <span aria-hidden className="text-emerald-500">→</span>
              <span className="rounded-full border border-emerald-200/80 bg-white/80 px-2.5 py-0.5 text-slate-700 dark:border-emerald-500/25 dark:bg-emerald-950/50 dark:text-emerald-200">
                {outputNode.label}
              </span>
            </div>

            {/* Bottom Docked Tool Name + Category + Submit Bar */}
            <motion.form
              onSubmit={handleSubmit}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.24 }}
              className="tg-req-dock mx-auto mt-6 max-w-[880px] rounded-2xl p-4 sm:p-5"
            >
              <div className="grid grid-cols-1 gap-3 md:grid-cols-[1.4fr_0.9fr_auto] md:items-end">
                <div className="space-y-1.5">
                  <label
                    htmlFor="page-req-name"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Tool Name
                  </label>
                  <input
                    id="page-req-name"
                    name="name"
                    required
                    maxLength={100}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Markdown Table to CSV"
                    className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50/85 px-3.5 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 dark:border-white/[0.1] dark:bg-[#071113] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-emerald-400/60"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="page-req-category"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Category
                  </label>
                  <div className="relative">
                    <select
                      id="page-req-category"
                      name="categoryId"
                      value={categoryId}
                      onChange={(e) => {
                        setCategoryId(e.target.value);
                        setCategoryLocked(true);
                      }}
                      className="h-10 w-full appearance-none rounded-xl border border-slate-200 bg-slate-50/85 pl-3.5 pr-9 text-sm text-slate-900 outline-none transition-all focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 dark:border-white/[0.1] dark:bg-[#071113] dark:text-white dark:focus:border-emerald-400/60"
                    >
                      {categories.map((c) => (
                        <option
                          key={c.id}
                          value={c.id}
                          className="bg-white text-slate-900 dark:bg-[#0a1616] dark:text-slate-100"
                        >
                          {c.name}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      aria-hidden
                      className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="tg-req-submit group inline-flex h-10 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-emerald-600 px-5 text-xs font-bold text-white transition-all hover:bg-emerald-500 active:scale-95 disabled:opacity-60 sm:text-sm dark:bg-emerald-400 dark:text-[#04211a] dark:hover:bg-emerald-300"
                >
                  {submitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      <span>Name &amp; Submit Tool</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </>
                  )}
                </button>
              </div>

              {/* Optional expandable details drawer */}
              <div className="mt-3 border-t border-slate-200/70 pt-3 dark:border-white/[0.07]">
                <button
                  type="button"
                  onClick={() => setShowDetails((v) => !v)}
                  aria-expanded={showDetails}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-emerald-700 dark:text-slate-400 dark:hover:text-emerald-300"
                >
                  <ChevronDown
                    className={cn("h-3.5 w-3.5 transition-transform", showDetails && "rotate-180")}
                  />
                  <span>
                    {showDetails
                      ? "Hide optional details"
                      : "Add custom notes, use case or email (optional)"}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {showDetails && (
                    <motion.div
                      initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                        <div className="space-y-1.5 sm:col-span-2">
                          <label
                            htmlFor="page-req-notes"
                            className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                          >
                            Extra Requirements (optional)
                          </label>
                          <textarea
                            id="page-req-notes"
                            name="notes"
                            rows={2}
                            maxLength={1500}
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="Specific options, formulas, edge cases, or formatting rules..."
                            className="w-full rounded-xl border border-slate-200 bg-slate-50/85 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 dark:border-white/[0.1] dark:bg-[#071113] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-emerald-400/60"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="page-req-usecase"
                            className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                          >
                            Use Case (optional)
                          </label>
                          <input
                            id="page-req-usecase"
                            name="useCase"
                            maxLength={500}
                            value={useCase}
                            onChange={(e) => setUseCase(e.target.value)}
                            placeholder="How would this help your workflow?"
                            className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50/85 px-3.5 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 dark:border-white/[0.1] dark:bg-[#071113] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-emerald-400/60"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="page-req-email"
                            className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                          >
                            Your Email (optional)
                          </label>
                          <input
                            id="page-req-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            maxLength={200}
                            value={email}
                            onChange={(e) => setEmailDraft(e.target.value)}
                            placeholder="you@example.com"
                            className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50/85 px-3.5 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 dark:border-white/[0.1] dark:bg-[#071113] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-emerald-400/60"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.form>
          </>
        )}
      </div>
    </div>
  );
}
