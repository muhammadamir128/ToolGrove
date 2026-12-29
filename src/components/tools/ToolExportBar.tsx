"use client";

import { useState } from "react";
import {
  Copy,
  Printer,
  FileCode,
  FileText,
  Check,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface ToolExportBarProps {
  toolName: string;
}

export function ToolExportBar({ toolName }: ToolExportBarProps) {
  const [copied, setCopied] = useState(false);

  // Extract visible text/results from the active tool container
  const getToolContent = () => {
    const el = document.getElementById("tool-runner-content");
    if (!el) return `${toolName} Results\nGenerated on ${new Date().toLocaleString()}`;
    return `${toolName} Results\nGenerated on: ${new Date().toLocaleString()}\nPlatform: ToolsGrove\n\n${el.innerText}`;
  };

  const handleCopy = async () => {
    const text = getToolContent();
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast.success("All tool results copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy to clipboard. Check browser permissions.");
    }
  };

  const handleDownloadTxt = () => {
    const text = getToolContent();
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${toolName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-results.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast.success("Text file downloaded successfully!");
  };

  const handleDownloadJson = () => {
    const text = getToolContent();
    const data = {
      tool: toolName,
      exportedAt: new Date().toISOString(),
      platform: "ToolsGrove",
      content: text,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${toolName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-export.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast.success("JSON export downloaded!");
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200/90 bg-slate-50/80 p-3 dark:border-white/[0.08] dark:bg-white/[0.03]">
      <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
        <Sparkles className="h-4 w-4 text-emerald-600" />
        <span>Export & Actions:</span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <Button
          variant="outline"
          size="sm"
          onClick={handleCopy}
          className="h-8 rounded-lg text-xs gap-1.5"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied!" : "Copy Result"}
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={handleDownloadTxt}
          className="h-8 rounded-lg text-xs gap-1.5"
        >
          <FileText className="h-3.5 w-3.5 text-blue-500" />
          Download TXT
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={handleDownloadJson}
          className="h-8 rounded-lg text-xs gap-1.5"
        >
          <FileCode className="h-3.5 w-3.5 text-teal-600" />
          Export JSON
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={handlePrint}
          className="h-8 rounded-lg text-xs gap-1.5"
        >
          <Printer className="h-3.5 w-3.5 text-slate-500" />
          Print / PDF
        </Button>
      </div>
    </div>
  );
}
