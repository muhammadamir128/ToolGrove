"use client";

// PDF tools. Everything runs in the browser with pdf-lib, so files are never uploaded.

import { useId, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Download,
  FileText,
  Image as ImageIcon,
  Loader2,
  Plus,
  RotateCcw,
  Trash2,
  UploadCloud,
  X,
} from "lucide-react";
import { PDFDocument, StandardFonts, degrees, rgb } from "pdf-lib";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { InfoBanner, NumberInput, ToolField, ToolToolbar } from "./shared";

const CARD = "rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900";
const SELECT =
  "h-9 w-full rounded-md border border-slate-200 bg-white px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-slate-800 dark:bg-slate-950";
const PRIMARY = "gap-1.5 bg-emerald-600 text-white hover:bg-emerald-700";

interface Output {
  name: string;
  bytes: Uint8Array;
}

const formatSize = (bytes: number) =>
  bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

const baseName = (file: File) => file.name.replace(/\.[^.]+$/, "");

function download({ name, bytes }: Output) {
  const url = URL.createObjectURL(new Blob([bytes as BlobPart], { type: "application/pdf" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function loadPdf(file: File) {
  try {
    return await PDFDocument.load(await file.arrayBuffer());
  } catch (error) {
    const encrypted = error instanceof Error && /encrypt/i.test(error.message);
    throw new Error(
      encrypted
        ? `"${file.name}" is password protected. Remove the password first.`
        : `"${file.name}" is not a readable PDF.`
    );
  }
}

/** "1-3, 5, 8-" -> zero-based page indexes. An empty string means every page. */
function parsePages(input: string, total: number): number[] {
  if (!input.trim()) return Array.from({ length: total }, (_, i) => i);
  const pages: number[] = [];
  for (const part of input.split(",")) {
    if (!part.trim()) continue;
    const match = part.trim().match(/^(\d+)(\s*-\s*(\d*))?$/);
    if (!match) throw new Error(`"${part.trim()}" is not a page number or range.`);
    const from = Number(match[1]);
    const to = match[2] ? (match[3] ? Number(match[3]) : total) : from;
    if (from < 1 || to > total || from > to) {
      throw new Error(`"${part.trim()}" is outside this document (1-${total}).`);
    }
    for (let p = from; p <= to; p++) pages.push(p - 1);
  }
  if (!pages.length) throw new Error("Enter at least one page.");
  return pages;
}

async function copyPages(source: PDFDocument, indexes: number[]) {
  const target = await PDFDocument.create();
  for (const page of await target.copyPages(source, indexes)) target.addPage(page);
  return target.save();
}

/** Runs a PDF job and keeps its busy state and result files. */
function useJob() {
  const [busy, setBusy] = useState(false);
  const [outputs, setOutputs] = useState<Output[]>([]);

  const run = async (job: () => Promise<Output[]>) => {
    setBusy(true);
    setOutputs([]);
    try {
      const result = await job();
      setOutputs(result);
      toast.success(result.length > 1 ? `${result.length} files ready` : "Your PDF is ready");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  };

  return { busy, outputs, run, clear: () => setOutputs([]) };
}

function Dropzone({
  accept, multiple, onFiles, label,
}: {
  accept: string;
  multiple?: boolean;
  onFiles: (files: File[]) => void;
  label: string;
}) {
  const id = useId();
  const [over, setOver] = useState(false);

  const take = (list: FileList | null) => {
    const types = accept.split(",");
    const files = Array.from(list ?? []).filter((f) => types.includes(f.type));
    if (!files.length) {
      if (list?.length) toast.error("That file type is not supported here.");
      return;
    }
    onFiles(multiple ? files : files.slice(0, 1));
  };

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setOver(true); }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => { e.preventDefault(); setOver(false); take(e.dataTransfer.files); }}
    >
      <input
        id={id}
        type="file"
        accept={accept}
        multiple={multiple}
        className="peer sr-only"
        onChange={(e) => { take(e.target.files); e.target.value = ""; }}
      />
      <label
        htmlFor={id}
        className={cn(
          "flex cursor-pointer flex-col items-center gap-2 rounded-xl border border-dashed px-6 py-8 text-center transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-emerald-500",
          over
            ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30"
            : "border-slate-300 hover:border-emerald-400 dark:border-slate-700 dark:hover:border-emerald-600"
        )}
      >
        <UploadCloud className="h-7 w-7 text-emerald-600 dark:text-emerald-400" />
        <span className="text-sm font-medium text-slate-800 dark:text-slate-200">{label}</span>
        <span className="text-xs text-slate-500 dark:text-slate-400">
          Drag and drop or click to browse. Files stay on your device.
        </span>
      </label>
    </div>
  );
}

function FileList({
  files, onChange, icon: Icon = FileText,
}: {
  files: File[];
  onChange: (files: File[]) => void;
  icon?: typeof FileText;
}) {
  const move = (from: number, to: number) => {
    const next = [...files];
    next.splice(to, 0, ...next.splice(from, 1));
    onChange(next);
  };

  if (!files.length) return null;

  return (
    <ol className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
      {files.map((file, i) => (
        <li key={`${file.name}-${file.lastModified}-${i}`} className="flex items-center gap-3 px-3 py-2">
          <Icon className="h-4 w-4 shrink-0 text-slate-400" />
          <span className="min-w-0 flex-1 truncate text-sm text-slate-800 dark:text-slate-200">{file.name}</span>
          <span className="shrink-0 text-xs tabular-nums text-slate-400">{formatSize(file.size)}</span>
          {files.length > 1 && (
            <>
              <Button variant="ghost" size="icon" className="h-8 w-8" disabled={i === 0} onClick={() => move(i, i - 1)} aria-label={`Move ${file.name} up`}>
                <ArrowUp className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8" disabled={i === files.length - 1} onClick={() => move(i, i + 1)} aria-label={`Move ${file.name} down`}>
                <ArrowDown className="h-4 w-4" />
              </Button>
            </>
          )}
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => onChange(files.filter((_, x) => x !== i))} aria-label={`Remove ${file.name}`}>
            <X className="h-4 w-4" />
          </Button>
        </li>
      ))}
    </ol>
  );
}

function RunButton({ busy, disabled, onClick, children }: { busy: boolean; disabled?: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <Button onClick={onClick} disabled={busy || disabled} className={PRIMARY}>
      {busy && <Loader2 className="h-4 w-4 animate-spin" />}
      {children}
    </Button>
  );
}

function Results({ outputs }: { outputs: Output[] }) {
  if (!outputs.length) return null;
  return (
    <div className="space-y-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-900 dark:bg-emerald-950/30" aria-live="polite">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-semibold text-emerald-800 dark:text-emerald-300">
          {outputs.length > 1 ? `${outputs.length} files ready` : "Ready to download"}
        </p>
        {outputs.length > 1 && (
          <Button size="sm" className={PRIMARY} onClick={() => outputs.forEach((o, i) => setTimeout(() => download(o), i * 250))}>
            <Download className="h-4 w-4" /> Download all
          </Button>
        )}
      </div>
      <ul className="max-h-64 space-y-1.5 overflow-y-auto">
        {outputs.map((o) => (
          <li key={o.name} className="flex items-center justify-between gap-3">
            <span className="min-w-0 truncate text-sm text-slate-700 dark:text-slate-300">
              {o.name} <span className="text-xs text-slate-400">{formatSize(o.bytes.length)}</span>
            </span>
            <Button variant="outline" size="sm" className="shrink-0 gap-1.5" onClick={() => download(o)}>
              <Download className="h-4 w-4" /> Download
            </Button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Shared layout for the tools that work on a single PDF. */
function SinglePdfTool({
  action, suffix, children, process,
}: {
  action: string;
  suffix: string;
  children?: React.ReactNode;
  process: (doc: PDFDocument) => Promise<Uint8Array>;
}) {
  const [files, setFiles] = useState<File[]>([]);
  const { busy, outputs, run, clear } = useJob();
  const file = files[0];

  const select = (next: File[]) => { setFiles(next); clear(); };

  return (
    <div className="space-y-4">
      <Dropzone accept="application/pdf" onFiles={select} label={file ? "Choose a different PDF" : "Choose a PDF"} />
      <FileList files={files} onChange={select} />
      {children}
      <ToolToolbar onReset={() => select([])}>
        <RunButton
          busy={busy}
          disabled={!file}
          onClick={() => run(async () => [{ name: `${baseName(file)}-${suffix}.pdf`, bytes: await process(await loadPdf(file)) }])}
        >
          {action}
        </RunButton>
      </ToolToolbar>
      <Results outputs={outputs} />
    </div>
  );
}

interface QueuedPdf {
  id: string;
  file: File;
  pages: number | null;
  error?: string;
}

const MERGE_RING_SIZE = 148;
const MERGE_RING_STROKE = 9;
const MERGE_RING_RADIUS = (MERGE_RING_SIZE - MERGE_RING_STROKE) / 2;
const MERGE_RING_CIRC = 2 * Math.PI * MERGE_RING_RADIUS;

function PdfMerger() {
  const dropInputId = useId();
  const fileNameId = useId();
  const orderId = useId();
  const [queue, setQueue] = useState<QueuedPdf[]>([]);
  const [outputName, setOutputName] = useState("merged_document_toolsgrove.pdf");
  const [optimize, setOptimize] = useState(true);
  const [addPageNumbers, setAddPageNumbers] = useState(false);
  const [keepMetadata, setKeepMetadata] = useState(true);
  const [pageOrder, setPageOrder] = useState<"sequential" | "reverse">("sequential");
  const [dragOver, setDragOver] = useState(false);
  const { busy, outputs, run, clear } = useJob();

  const totalBytes = queue.reduce((sum, item) => sum + item.file.size, 0);
  const totalPages = queue.reduce((sum, item) => sum + (item.pages ?? 0), 0);
  const hasReadyFiles = queue.length >= 2 && queue.every((q) => !q.error);
  const ringProgress =
    outputs.length > 0 ? 1 : queue.length === 0 ? 0.08 : queue.length === 1 ? 0.5 : 1;
  const ringDashOffset = MERGE_RING_CIRC * (1 - ringProgress);

  const addFiles = async (fileList: FileList | File[] | null) => {
    const incoming = Array.from(fileList ?? []).filter(
      (f) => f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf")
    );
    if (!incoming.length) {
      if (fileList && fileList.length > 0) toast.error("Please select PDF files only.");
      return;
    }
    clear();
    const placeholders: QueuedPdf[] = incoming.map((file, i) => ({
      id: `${file.name}-${file.lastModified}-${Date.now()}-${i}`,
      file,
      pages: null,
    }));
    setQueue((prev) => [...prev, ...placeholders]);

    // Inspect each PDF locally to populate real page counts
    for (const item of placeholders) {
      try {
        const doc = await loadPdf(item.file);
        const count = doc.getPageCount();
        setQueue((prev) =>
          prev.map((q) => (q.id === item.id ? { ...q, pages: count } : q))
        );
      } catch (err) {
        const message = err instanceof Error ? err.message : "Unreadable PDF";
        setQueue((prev) =>
          prev.map((q) => (q.id === item.id ? { ...q, pages: 0, error: message } : q))
        );
        toast.error(message);
      }
    }
  };

  const moveItem = (from: number, to: number) => {
    if (to < 0 || to >= queue.length) return;
    setQueue((prev) => {
      const next = [...prev];
      next.splice(to, 0, ...next.splice(from, 1));
      return next;
    });
    clear();
  };

  const removeItem = (id: string) => {
    setQueue((prev) => prev.filter((q) => q.id !== id));
    clear();
  };

  const resetAll = () => {
    setQueue([]);
    setOutputName("merged_document_toolsgrove.pdf");
    setOptimize(true);
    setAddPageNumbers(false);
    setKeepMetadata(true);
    setPageOrder("sequential");
    clear();
  };

  const merge = () =>
    run(async () => {
      const ordered = pageOrder === "reverse" ? [...queue].reverse() : queue;
      const merged = await PDFDocument.create();

      for (const item of ordered) {
        const source = await loadPdf(item.file);
        const indices = source.getPageIndices();
        const orderedIndices = pageOrder === "reverse" ? [...indices].reverse() : indices;
        const copied = await merged.copyPages(source, orderedIndices);
        for (const page of copied) merged.addPage(page);
      }

      if (addPageNumbers) {
        const font = await merged.embedFont(StandardFonts.Helvetica);
        const allPages = merged.getPages();
        allPages.forEach((page, idx) => {
          const label = `${idx + 1} / ${allPages.length}`;
          const { width } = page.getSize();
          const fontSize = 9;
          const textWidth = font.widthOfTextAtSize(label, fontSize);
          page.drawText(label, {
            x: width / 2 - textWidth / 2,
            y: 20,
            size: fontSize,
            font,
            color: rgb(0.35, 0.4, 0.45),
          });
        });
      }

      const cleanName = (outputName.trim() || "merged_document_toolsgrove.pdf")
        .replace(/[<>:"/\\|?*]+/g, "_")
        .replace(/\.pdf$/i, "") + ".pdf";

      if (keepMetadata) {
        merged.setTitle(cleanName.replace(/\.pdf$/i, ""));
        merged.setCreator("ToolsGrove PDF Merger");
        merged.setProducer("ToolsGrove (Client-Side)");
      }

      const bytes = await merged.save({ useObjectStreams: optimize });
      return [{ name: cleanName, bytes }];
    });

  const mergedOutput = outputs[0];

  return (
    <div className="space-y-5">
      {/* Hidden shared file input */}
      <input
        id={dropInputId}
        type="file"
        accept="application/pdf"
        multiple
        className="sr-only"
        onChange={(e) => {
          void addFiles(e.target.files);
          e.target.value = "";
        }}
      />

      {/* 3-Column Bento-Tiled Pipeline */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Column 1: File Order Queue */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            void addFiles(e.dataTransfer.files);
          }}
          className={cn(
            "flex flex-col rounded-2xl border p-5 transition-colors lg:col-span-4",
            dragOver
              ? "border-rose-400 bg-rose-50/60 dark:border-rose-400/70 dark:bg-rose-950/25"
              : "border-slate-200 bg-white dark:border-white/[0.08] dark:bg-[#0a1616]"
          )}
        >
          <div className="mb-4 flex items-center justify-between gap-2">
            <h2 className="text-[14px] font-bold tracking-tight text-slate-900 dark:text-white">
              File Order Queue
            </h2>
            <span className="rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10.5px] font-semibold text-slate-500 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-slate-300">
              {queue.length} {queue.length === 1 ? "file" : "files"}
            </span>
          </div>

          <div className="scrollbar-thin flex-1 space-y-2.5 overflow-y-auto pr-0.5 lg:max-h-[268px]">
            {queue.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50/60 px-4 py-8 text-center dark:border-white/[0.12] dark:bg-black/20">
                <UploadCloud className="h-7 w-7 text-rose-500 dark:text-rose-400" />
                <p className="mt-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Drop PDFs here to queue
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                  Add 2 or more PDF files. Processed locally.
                </p>
              </div>
            ) : (
              queue.map((item, idx) => (
                <div
                  key={item.id}
                  className={cn(
                    "group flex items-center gap-2.5 rounded-xl border p-2.5 transition-colors",
                    item.error
                      ? "border-rose-300 bg-rose-50/60 dark:border-rose-500/40 dark:bg-rose-950/30"
                      : "border-slate-200/90 bg-slate-50/80 hover:border-rose-300 dark:border-white/[0.08] dark:bg-[#071113] dark:hover:border-white/[0.18]"
                  )}
                >
                  <span className="flex w-5 shrink-0 items-center justify-center font-mono text-[10.5px] font-bold text-slate-400 dark:text-slate-500">
                    {idx + 1}
                  </span>

                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-rose-200 bg-rose-50 text-rose-600 dark:border-rose-500/25 dark:bg-rose-500/15 dark:text-rose-400">
                    <FileText className="h-4 w-4" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold text-slate-900 dark:text-slate-100">
                      {item.file.name}
                    </p>
                    <p
                      className={cn(
                        "mt-0.5 truncate font-mono text-[10.5px]",
                        item.error ? "text-rose-500 dark:text-rose-400" : "text-slate-500 dark:text-slate-400"
                      )}
                    >
                      {item.error
                        ? "Encrypted / unreadable"
                        : `${item.pages === null ? "…" : `${item.pages} ${item.pages === 1 ? "Page" : "Pages"}`} · ${formatSize(item.file.size)}`}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-0.5">
                    {queue.length > 1 && (
                      <>
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => moveItem(idx, idx - 1)}
                          aria-label={`Move ${item.file.name} up`}
                          className="rounded-md p-1 text-slate-400 transition-colors hover:bg-slate-200 hover:text-slate-700 disabled:opacity-30 dark:hover:bg-white/[0.08] dark:hover:text-white"
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === queue.length - 1}
                          onClick={() => moveItem(idx, idx + 1)}
                          aria-label={`Move ${item.file.name} down`}
                          className="rounded-md p-1 text-slate-400 transition-colors hover:bg-slate-200 hover:text-slate-700 disabled:opacity-30 dark:hover:bg-white/[0.08] dark:hover:text-white"
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                        </button>
                      </>
                    )}
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label={`Remove ${item.file.name}`}
                      className="rounded-md p-1 text-slate-400 transition-colors hover:bg-rose-100 hover:text-rose-600 dark:hover:bg-rose-950/50 dark:hover:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <label
            htmlFor={dropInputId}
            className="mt-4 flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-dashed border-emerald-500/40 bg-emerald-50/60 text-xs font-semibold text-emerald-700 transition-colors hover:border-emerald-500 hover:bg-emerald-50 dark:border-emerald-500/35 dark:bg-emerald-950/35 dark:text-emerald-300 dark:hover:bg-emerald-950/60"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add More Files</span>
          </label>
        </div>

        {/* Column 2: Output & Settings */}
        <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-4 dark:border-white/[0.08] dark:bg-[#0a1616]">
          <h2 className="mb-4 text-[14px] font-bold tracking-tight text-slate-900 dark:text-white">
            Output &amp; Settings
          </h2>

          <div className="space-y-4">
            <div>
              <label
                htmlFor={fileNameId}
                className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-400"
              >
                Filename
              </label>
              <Input
                id={fileNameId}
                name="output-filename"
                value={outputName}
                onChange={(e) => {
                  setOutputName(e.target.value);
                  clear();
                }}
                placeholder="merged_document.pdf"
                className="h-10 rounded-xl border-slate-200 bg-slate-50/80 font-mono text-xs text-slate-900 focus-visible:ring-emerald-500 dark:border-white/[0.1] dark:bg-[#071113] dark:text-slate-100"
              />
            </div>

            <div>
              <span className="mb-2 block text-xs font-medium text-slate-600 dark:text-slate-400">
                Settings
              </span>
              <div className="space-y-2.5">
                {[
                  {
                    id: "pdf-opt",
                    checked: optimize,
                    onChange: () => { setOptimize((v) => !v); clear(); },
                    label: "Optimize / Compress structure",
                  },
                  {
                    id: "pdf-nums",
                    checked: addPageNumbers,
                    onChange: () => { setAddPageNumbers((v) => !v); clear(); },
                    label: "Add page numbers",
                  },
                  {
                    id: "pdf-meta",
                    checked: keepMetadata,
                    onChange: () => { setKeepMetadata((v) => !v); clear(); },
                    label: "Set clean document metadata",
                  },
                ].map((opt) => (
                  <label
                    key={opt.id}
                    htmlFor={opt.id}
                    className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-transparent px-1 py-0.5 text-xs font-medium text-slate-700 transition-colors hover:text-emerald-700 dark:text-slate-300 dark:hover:text-emerald-300"
                  >
                    <input
                      id={opt.id}
                      type="checkbox"
                      checked={opt.checked}
                      onChange={opt.onChange}
                      className="h-4 w-4 rounded border-slate-300 accent-emerald-500"
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor={orderId}
                className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-400"
              >
                Page order
              </label>
              <select
                id={orderId}
                name="page-order"
                value={pageOrder}
                onChange={(e) => {
                  setPageOrder(e.target.value as "sequential" | "reverse");
                  clear();
                }}
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50/80 px-3 text-xs font-medium text-slate-900 outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-white/[0.1] dark:bg-[#071113] dark:text-slate-100"
              >
                <option value="sequential">Sequential (Queue order)</option>
                <option value="reverse">Reverse (Last page first)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Column 3: Summary & Merge Execution */}
        <div className="flex flex-col items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-4 dark:border-white/[0.08] dark:bg-[#0a1616]">
          <h2 className="w-full text-left text-[14px] font-bold tracking-tight text-slate-900 dark:text-white">
            Summary &amp; Merge Execution
          </h2>

          {/* Glowing Rose-to-Pink / Emerald Summary Donut Ring */}
          <div className="relative my-5 flex items-center justify-center">
            <svg
              viewBox={`0 0 ${MERGE_RING_SIZE} ${MERGE_RING_SIZE}`}
              width={MERGE_RING_SIZE}
              height={MERGE_RING_SIZE}
              className="-rotate-90"
            >
              <defs>
                <linearGradient id="pdf-merge-ring-rose" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#fb7185" />
                  <stop offset="100%" stopColor="#ec4899" />
                </linearGradient>
                <linearGradient id="pdf-merge-ring-emerald" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#34d399" />
                  <stop offset="100%" stopColor="#14b8a6" />
                </linearGradient>
              </defs>
              <circle
                cx={MERGE_RING_SIZE / 2}
                cy={MERGE_RING_SIZE / 2}
                r={MERGE_RING_RADIUS}
                fill="none"
                stroke="currentColor"
                strokeWidth={MERGE_RING_STROKE}
                className="text-slate-200 dark:text-white/[0.08]"
              />
              <circle
                cx={MERGE_RING_SIZE / 2}
                cy={MERGE_RING_SIZE / 2}
                r={MERGE_RING_RADIUS}
                fill="none"
                stroke={mergedOutput ? "url(#pdf-merge-ring-emerald)" : "url(#pdf-merge-ring-rose)"}
                strokeWidth={MERGE_RING_STROKE}
                strokeLinecap="round"
                strokeDasharray={MERGE_RING_CIRC}
                strokeDashoffset={ringDashOffset}
                className="transition-all duration-500 ease-out"
                style={{
                  filter: mergedOutput
                    ? "drop-shadow(0 0 8px rgba(52,211,153,0.55))"
                    : "drop-shadow(0 0 8px rgba(244,63,94,0.5))",
                }}
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-3xl font-extrabold tracking-tight tabular-nums text-slate-900 dark:text-white">
                {totalPages}
              </span>
              <span className="text-[10.5px] font-medium text-slate-500 dark:text-slate-400">
                Total Pages
              </span>
              <span className="mt-0.5 font-mono text-[10px] font-semibold text-slate-600 dark:text-slate-300">
                {totalBytes > 0 ? formatSize(totalBytes) : "0 KB"} · {queue.length}{" "}
                {queue.length === 1 ? "File" : "Files"}
              </span>
            </div>
          </div>

          <div className="w-full space-y-2.5">
            {mergedOutput ? (
              <button
                type="button"
                onClick={() => download(mergedOutput)}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-4 text-sm font-semibold text-white shadow-[0_8px_22px_-6px_rgba(16,185,129,0.55)] transition-all hover:from-emerald-400 hover:to-teal-400 active:scale-[0.98]"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>Download PDF ({formatSize(mergedOutput.bytes.length)})</span>
              </button>
            ) : (
              <button
                type="button"
                disabled={busy || !hasReadyFiles}
                onClick={merge}
                className={cn(
                  "flex h-11 w-full items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold text-white transition-all active:scale-[0.98]",
                  hasReadyFiles && !busy
                    ? "bg-gradient-to-r from-rose-500 to-pink-500 shadow-[0_8px_24px_-6px_rgba(244,63,94,0.6)] hover:from-rose-400 hover:to-pink-400"
                    : "cursor-not-allowed bg-rose-500/45 text-white/75"
                )}
              >
                {busy ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Merging PDFs…</span>
                  </>
                ) : (
                  <>
                    <span>Merge PDF Files</span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            )}

            <div className="flex items-center justify-between gap-2 px-1">
              <span className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                {mergedOutput
                  ? mergedOutput.name
                  : queue.length < 2
                    ? "Add at least 2 PDFs"
                    : "Ready to merge locally"}
              </span>
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-slate-500 transition-colors hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-300"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PdfSplitter() {
  const [files, setFiles] = useState<File[]>([]);
  const [size, setSize] = useState("1");
  const { busy, outputs, run, clear } = useJob();
  const file = files[0];

  const select = (next: File[]) => { setFiles(next); clear(); };

  const split = () =>
    run(async () => {
      const every = Number(size);
      if (!Number.isInteger(every) || every < 1) throw new Error("Pages per file must be 1 or more.");
      const source = await loadPdf(file);
      const total = source.getPageCount();
      if (every >= total) throw new Error(`This PDF has ${total} page(s), so there is nothing to split.`);
      if (Math.ceil(total / every) > 200) throw new Error("That would create over 200 files. Use more pages per file.");

      const parts: Output[] = [];
      for (let from = 0; from < total; from += every) {
        const indexes = source.getPageIndices().slice(from, from + every);
        const range = indexes.length > 1 ? `${from + 1}-${from + indexes.length}` : `${from + 1}`;
        parts.push({ name: `${baseName(file)}-page-${range}.pdf`, bytes: await copyPages(source, indexes) });
      }
      return parts;
    });

  return (
    <div className="space-y-4">
      <Dropzone accept="application/pdf" onFiles={select} label={file ? "Choose a different PDF" : "Choose a PDF"} />
      <FileList files={files} onChange={select} />
      <div className={CARD}>
        <NumberInput label="Pages per file" value={size} onChange={setSize} min={1} step={1} />
      </div>
      <ToolToolbar onReset={() => select([])}>
        <RunButton busy={busy} disabled={!file} onClick={split}>Split PDF</RunButton>
      </ToolToolbar>
      <Results outputs={outputs} />
    </div>
  );
}

function PagesField({ value, onChange, hint }: { value: string; onChange: (v: string) => void; hint: string }) {
  return (
    <ToolField label="Pages" hint={hint}>
      <Input value={value} onChange={(e) => onChange(e.target.value)} placeholder="e.g. 1-3, 5, 8-" />
    </ToolField>
  );
}

function PdfExtractor() {
  const [pages, setPages] = useState("");
  return (
    <SinglePdfTool
      action="Extract pages"
      suffix="extracted"
      process={(doc) => {
        if (!pages.trim()) throw new Error("Enter the pages you want to extract.");
        return copyPages(doc, parsePages(pages, doc.getPageCount()));
      }}
    >
      <div className={CARD}>
        <PagesField value={pages} onChange={setPages} hint="Pages are saved in the order you type them." />
      </div>
    </SinglePdfTool>
  );
}

function PdfRotator() {
  const [angle, setAngle] = useState("90");
  const [pages, setPages] = useState("");
  return (
    <SinglePdfTool
      action="Rotate PDF"
      suffix="rotated"
      process={(doc) => {
        for (const index of new Set(parsePages(pages, doc.getPageCount()))) {
          const page = doc.getPage(index);
          page.setRotation(degrees((page.getRotation().angle + Number(angle)) % 360));
        }
        return doc.save();
      }}
    >
      <div className={cn(CARD, "grid gap-3 sm:grid-cols-2")}>
        <ToolField label="Rotation">
          <select className={SELECT} value={angle} onChange={(e) => setAngle(e.target.value)}>
            <option value="90">90° clockwise</option>
            <option value="180">180°</option>
            <option value="270">90° counter-clockwise</option>
          </select>
        </ToolField>
        <PagesField value={pages} onChange={setPages} hint="Leave empty to rotate every page." />
      </div>
    </SinglePdfTool>
  );
}

function PdfWatermark() {
  const [text, setText] = useState("CONFIDENTIAL");
  const [size, setSize] = useState("60");
  const [opacity, setOpacity] = useState("20");
  const [angle, setAngle] = useState("45");

  const stamp = async (doc: PDFDocument) => {
    const label = text.trim();
    if (!label) throw new Error("Enter the watermark text.");
    const font = await doc.embedFont(StandardFonts.HelveticaBold);
    try {
      font.encodeText(label);
    } catch {
      throw new Error("The watermark supports Latin letters, numbers and common symbols only.");
    }

    for (const page of doc.getPages()) {
      const box = page.getCropBox();
      // Keep long text inside the page.
      const wanted = Math.max(8, Number(size) || 60);
      const limit = Math.hypot(box.width, box.height) * 0.8;
      const fontSize = Math.min(wanted, (wanted * limit) / font.widthOfTextAtSize(label, wanted));
      const width = font.widthOfTextAtSize(label, fontSize);
      const height = fontSize * 0.7;
      // Add the page's own rotation so the angle looks the same on screen.
      const theta = Number(angle) + page.getRotation().angle;
      const rad = (theta * Math.PI) / 180;
      page.drawText(label, {
        x: box.x + box.width / 2 - (width / 2) * Math.cos(rad) + (height / 2) * Math.sin(rad),
        y: box.y + box.height / 2 - (width / 2) * Math.sin(rad) - (height / 2) * Math.cos(rad),
        size: fontSize,
        font,
        color: rgb(0.45, 0.45, 0.45),
        opacity: Math.min(100, Math.max(5, Number(opacity) || 20)) / 100,
        rotate: degrees(theta),
      });
    }
    return doc.save();
  };

  return (
    <SinglePdfTool action="Add watermark" suffix="watermarked" process={stamp}>
      <div className={cn(CARD, "grid gap-3 sm:grid-cols-2")}>
        <ToolField label="Watermark text" className="sm:col-span-2">
          <Input value={text} onChange={(e) => setText(e.target.value)} maxLength={80} />
        </ToolField>
        <NumberInput label="Font size" value={size} onChange={setSize} min={8} max={200} suffix="pt" />
        <NumberInput label="Opacity" value={opacity} onChange={setOpacity} min={5} max={100} suffix="%" />
        <NumberInput label="Angle" value={angle} onChange={setAngle} min={-90} max={90} suffix="°" />
      </div>
    </SinglePdfTool>
  );
}

const MM_TO_PT = 72 / 25.4;
const SIDES = ["Top", "Right", "Bottom", "Left"] as const;

function PdfCropper() {
  const [margins, setMargins] = useState(["10", "10", "10", "10"]);

  const crop = async (doc: PDFDocument) => {
    const visual = margins.map((m) => Math.max(0, Number(m) || 0) * MM_TO_PT);
    if (visual.every((m) => m === 0)) throw new Error("Set at least one margin to crop.");
    for (const page of doc.getPages()) {
      // Margins are given as seen on screen, so map them through the page rotation.
      const turns = ((page.getRotation().angle % 360) + 360) % 360 / 90;
      const [top, right, bottom, left] = visual.map((_, i) => visual[(i + turns) % 4]);
      const box = page.getCropBox();
      const width = box.width - left - right;
      const height = box.height - top - bottom;
      if (width < 10 || height < 10) throw new Error("Those margins are larger than the page.");
      page.setCropBox(box.x + left, box.y + bottom, width, height);
    }
    return doc.save();
  };

  return (
    <SinglePdfTool action="Crop PDF" suffix="cropped" process={crop}>
      <div className={cn(CARD, "grid grid-cols-2 gap-3 sm:grid-cols-4")}>
        {SIDES.map((side, i) => (
          <NumberInput
            key={side}
            label={side}
            value={margins[i]}
            onChange={(v) => setMargins(margins.map((m, x) => (x === i ? v : m)))}
            min={0}
            suffix="mm"
          />
        ))}
      </div>
      <InfoBanner>Cropping hides the margins in PDF viewers. It does not permanently delete that content.</InfoBanner>
    </SinglePdfTool>
  );
}

const PAGE_SIZES: Record<string, [number, number]> = { a4: [595.28, 841.89], letter: [612, 792] };

/** Re-encodes through a canvas, which applies the photo's EXIF rotation and supports WebP. */
async function embedImage(doc: PDFDocument, file: File) {
  const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  const canvas = document.createElement("canvas");
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0);
  bitmap.close();
  const type = file.type === "image/jpeg" ? "image/jpeg" : "image/png";
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, 0.92));
  if (!blob) throw new Error(`"${file.name}" is too large to convert.`);
  const bytes = await blob.arrayBuffer();
  return type === "image/jpeg" ? doc.embedJpg(bytes) : doc.embedPng(bytes);
}

function ImageToPdf() {
  const [files, setFiles] = useState<File[]>([]);
  const [pageSize, setPageSize] = useState("a4");
  const [margin, setMargin] = useState("10");
  const { busy, outputs, run, clear } = useJob();

  const update = (next: File[]) => { setFiles(next); clear(); };

  const convert = () =>
    run(async () => {
      const doc = await PDFDocument.create();
      const gap = Math.max(0, Number(margin) || 0) * MM_TO_PT;
      for (const file of files) {
        const image = await embedImage(doc, file);
        if (pageSize === "fit") {
          // One pixel = 0.75pt (96 dpi).
          const width = image.width * 0.75;
          const height = image.height * 0.75;
          doc.addPage([width + gap * 2, height + gap * 2]).drawImage(image, { x: gap, y: gap, width, height });
          continue;
        }
        const [short, long] = PAGE_SIZES[pageSize];
        const landscape = image.width > image.height;
        const page = doc.addPage(landscape ? [long, short] : [short, long]);
        const maxWidth = page.getWidth() - gap * 2;
        const maxHeight = page.getHeight() - gap * 2;
        if (maxWidth < 10 || maxHeight < 10) throw new Error("The margin is larger than the page.");
        const { width, height } = image.scaleToFit(maxWidth, maxHeight);
        page.drawImage(image, {
          x: (page.getWidth() - width) / 2,
          y: (page.getHeight() - height) / 2,
          width,
          height,
        });
      }
      const name = files.length === 1 ? `${baseName(files[0])}.pdf` : "images.pdf";
      return [{ name, bytes: await doc.save() }];
    });

  return (
    <div className="space-y-4">
      <Dropzone
        accept="image/jpeg,image/png,image/webp"
        multiple
        onFiles={(added) => update([...files, ...added])}
        label="Add JPG, PNG or WebP images"
      />
      <FileList files={files} onChange={update} icon={ImageIcon} />
      <div className={cn(CARD, "grid gap-3 sm:grid-cols-2")}>
        <ToolField label="Page size">
          <select className={SELECT} value={pageSize} onChange={(e) => setPageSize(e.target.value)}>
            <option value="a4">A4</option>
            <option value="letter">US Letter</option>
            <option value="fit">Same as image</option>
          </select>
        </ToolField>
        <NumberInput label="Margin" value={margin} onChange={setMargin} min={0} max={50} suffix="mm" />
      </div>
      <ToolToolbar onReset={() => update([])}>
        <RunButton busy={busy} disabled={!files.length} onClick={convert}>Create PDF</RunButton>
      </ToolToolbar>
      <Results outputs={outputs} />
    </div>
  );
}

export const pdfMerger = PdfMerger;
export const pdfSplitter = PdfSplitter;
export const pdfExtractor = PdfExtractor;
export const pdfRotator = PdfRotator;
export const pdfWatermark = PdfWatermark;
export const pdfCropper = PdfCropper;
export const imageToPdf = ImageToPdf;
