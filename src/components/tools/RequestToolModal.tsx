"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { X, Lightbulb, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useStore } from "@/lib/store";
import { categories } from "@/lib/tools-data";
import { toast } from "sonner";

export function RequestToolModal() {
  const { requestToolModalOpen, closeRequestToolModal, user } = useStore();
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [categoryId, setCategoryId] = useState("calculators");
  const [description, setDescription] = useState("");
  const [useCase, setUseCase] = useState("");
  const [emailDraft, setEmailDraft] = useState<string | null>(null);
  const email = emailDraft ?? user?.email ?? "";

  useEffect(() => {
    if (!requestToolModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeRequestToolModal();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [requestToolModalOpen, closeRequestToolModal]);

  if (!requestToolModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !description.trim()) {
      toast.error("Please provide tool name and description.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/tools/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          categoryId,
          description: description.trim(),
          useCase: useCase.trim(),
          email: email.trim() || user?.email || "",
        }),
      });

      const data = await res.json();
      if (data.success) {
        toast.success("Tool suggestion submitted! Our team will review it.");
        closeRequestToolModal();
        setName("");
        setDescription("");
        setUseCase("");
      } else {
        toast.error(data.error || "Failed to submit request.");
      }
    } catch {
      toast.error("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
      onClick={closeRequestToolModal}
      role="dialog"
      aria-modal="true"
      aria-labelledby="request-tool-title"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900 sm:p-8"
      >
        <button
          type="button"
          onClick={closeRequestToolModal}
          aria-label="Close modal"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 text-white shadow-md">
            <Lightbulb className="h-6 w-6" />
          </div>
          <div>
            <h2 id="request-tool-title" className="text-xl font-bold text-slate-900 dark:text-white">
              Request a New Tool
            </h2>
            <p className="text-xs text-slate-500">
              Can&apos;t find what you need? Suggest a tool and we&apos;ll build it for you!
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label htmlFor="req-tool-name" className="mb-1 block font-semibold text-slate-700 dark:text-slate-300">
              Tool Name *
            </label>
            <Input
              id="req-tool-name"
              required
              maxLength={100}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Markdown Table to CSV Converter"
              className="rounded-xl"
            />
          </div>

          <div>
            <label htmlFor="req-tool-category" className="mb-1 block font-semibold text-slate-700 dark:text-slate-300">
              Category
            </label>
            <select
              id="req-tool-category"
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="req-tool-desc" className="mb-1 block font-semibold text-slate-700 dark:text-slate-300">
              What should this tool do? *
            </label>
            <textarea
              id="req-tool-desc"
              required
              rows={3}
              maxLength={2000}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe inputs, outputs, formula, or desired functionality..."
              className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs outline-none focus:border-emerald-500 dark:border-slate-800 dark:bg-slate-900"
            />
          </div>

          <div>
            <label htmlFor="req-tool-usecase" className="mb-1 block font-semibold text-slate-700 dark:text-slate-300">
              Use Case (optional)
            </label>
            <textarea
              id="req-tool-usecase"
              rows={2}
              maxLength={2000}
              value={useCase}
              onChange={(e) => setUseCase(e.target.value)}
              placeholder="How would this tool help your workflow?"
              className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs outline-none focus:border-emerald-500 dark:border-slate-800 dark:bg-slate-900"
            />
          </div>

          <div>
            <label htmlFor="req-tool-email" className="mb-1 block font-semibold text-slate-700 dark:text-slate-300">
              Your Email (optional - to notify you when it&apos;s live)
            </label>
            <Input
              id="req-tool-email"
              type="email"
              maxLength={200}
              value={email}
              onChange={(e) => setEmailDraft(e.target.value)}
              placeholder="you@example.com"
              className="rounded-xl"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={closeRequestToolModal}
              className="rounded-xl"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="gap-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md"
            >
              <Send className="h-3.5 w-3.5" />
              {loading ? "Submitting..." : "Submit Suggestion"}
            </Button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
