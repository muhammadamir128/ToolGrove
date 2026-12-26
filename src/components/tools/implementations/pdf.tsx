"use client";

// PDF tools. Everything runs in the browser with pdf-lib, so files are never uploaded.

import { useId, useState } from "react";
import {
  ArrowDown, ArrowUp, Download, FileText, Image as ImageIcon, Loader2, UploadCloud, X,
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

function PdfMerger() {
  const [files, setFiles] = useState<File[]>([]);
  const { busy, outputs, run, clear } = useJob();

  const update = (next: File[]) => { setFiles(next); clear(); };

  const merge = () =>
    run(async () => {
      const merged = await PDFDocument.create();
      for (const file of files) {
        const source = await loadPdf(file);
        for (const page of await merged.copyPages(source, source.getPageIndices())) merged.addPage(page);
      }
      return [{ name: "merged.pdf", bytes: await merged.save() }];
    });

  return (
    <div className="space-y-4">
      <Dropzone accept="application/pdf" multiple onFiles={(added) => update([...files, ...added])} label="Add PDF files" />
      <FileList files={files} onChange={update} />
      <ToolToolbar onReset={() => update([])}>
        <RunButton busy={busy} disabled={files.length < 2} onClick={merge}>Merge PDFs</RunButton>
        {files.length < 2 && <span className="text-xs text-slate-500">Add at least two files.</span>}
      </ToolToolbar>
      <Results outputs={outputs} />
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
