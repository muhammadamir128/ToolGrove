"use client";

import { useState, type FormEvent } from "react";
import { ArrowLeft, CheckCircle2, Lightbulb, Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useStore } from "@/lib/store";
import { categories } from "@/lib/tools-data";

export function RequestToolView() {
  const { goHome, user } = useStore();
  const [name, setName] = useState("");
  const [categoryId, setCategoryId] = useState("calculators");
  const [description, setDescription] = useState("");
  const [useCase, setUseCase] = useState("");
  const [emailDraft, setEmailDraft] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const email = emailDraft ?? user?.email ?? "";

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !description.trim()) {
      toast.error("Please provide a tool name and description.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/tools/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          categoryId,
          description: description.trim(),
          useCase: useCase.trim(),
          email: email.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        toast.error(data.error || "Could not submit your request.");
        return;
      }
      setSubmitted(true);
      setName("");
      setDescription("");
      setUseCase("");
      toast.success("Tool request submitted! Thank you.");
    } catch {
      toast.error("Could not reach the server. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[70vh] bg-slate-50/70 pb-16 dark:bg-[#071016]">
      <section className="relative -mt-[84px] overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-emerald-50/80 via-emerald-50/25 to-slate-50/70 pt-[84px] dark:border-white/[0.07] dark:from-[#081d18] dark:via-[#071618] dark:to-[#071016]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_48%_75%_at_12%_65%,rgb(16_185_129/0.12),transparent_70%)] dark:bg-[radial-gradient(ellipse_48%_80%_at_12%_65%,rgb(16_185_129/0.16),transparent_70%)]"
        />
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid-pattern-sm opacity-45 dark:opacity-25" />
        <div className="relative mx-auto w-full max-w-4xl px-4 pb-8 pt-6 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={goHome}
            className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-emerald-700 dark:text-slate-400 dark:hover:text-emerald-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </button>

          <div className="flex items-center gap-4">
            <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-lg sm:h-14 sm:w-14">
              <Lightbulb className="h-6 w-6 sm:h-7 sm:w-7" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                Request a New Tool
              </h1>
              <p className="mt-0.5 text-sm text-slate-600 sm:text-[15px] dark:text-slate-400">
                Missing a utility you use often? Suggest it and help shape the ToolsGrove roadmap.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-4xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8 dark:border-white/[0.08] dark:bg-[#0d1822]">
          {submitted ? (
            <div className="flex flex-col items-center py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
                Suggestion Received!
              </h2>
              <p className="mt-1 max-w-md text-sm text-slate-600 dark:text-slate-400">
                Our team reviews every tool request and prioritizes the most helpful ones.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <Button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="rounded-xl bg-emerald-600 text-white hover:bg-emerald-700"
                >
                  Suggest Another Tool
                </Button>
                <Button type="button" variant="outline" onClick={goHome} className="rounded-xl">
                  Back to Home
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="page-req-name">
                    Tool Name <span className="text-rose-500">*</span>
                  </Label>
                  <Input
                    id="page-req-name"
                    required
                    maxLength={100}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Markdown Table to CSV"
                    className="rounded-xl"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="page-req-category">Category</Label>
                  <select
                    id="page-req-category"
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                    className="flex h-9 w-full rounded-xl border border-input bg-transparent px-3 text-sm outline-none focus:border-emerald-500 dark:bg-input/30"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="page-req-desc">
                  What should this tool do? <span className="text-rose-500">*</span>
                </Label>
                <Textarea
                  id="page-req-desc"
                  required
                  rows={4}
                  maxLength={2000}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe inputs, outputs, formulas, or options you need..."
                  className="rounded-xl"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="page-req-usecase">Use Case (optional)</Label>
                <Textarea
                  id="page-req-usecase"
                  rows={3}
                  maxLength={2000}
                  value={useCase}
                  onChange={(e) => setUseCase(e.target.value)}
                  placeholder="How would this tool help your daily workflow?"
                  className="rounded-xl"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="page-req-email">Your Email (optional)</Label>
                <Input
                  id="page-req-email"
                  type="email"
                  maxLength={200}
                  value={email}
                  onChange={(e) => setEmailDraft(e.target.value)}
                  placeholder="you@example.com"
                  className="rounded-xl"
                />
              </div>

              <Button
                type="submit"
                disabled={submitting}
                className="h-11 gap-2 rounded-xl bg-emerald-600 px-6 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                {submitting ? "Submitting..." : "Submit Tool Request"}
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
