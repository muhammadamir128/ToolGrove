"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { BookOpen, Lightbulb, Mail, Plus, RefreshCw, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

interface SubscriberRow {
  id: string;
  email: string;
  source: string;
  active: boolean;
  createdAt: string;
}

interface ToolRequestRow {
  id: string;
  name: string;
  description: string;
  categoryId: string;
  email: string | null;
  useCase: string | null;
  status: string;
  createdAt: string;
}

interface BlogPostRow {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  readTime: string;
  category: string;
  tags: string[];
  publishedAt: string;
}

export function AdminSubscribersTab({ onStatsChange }: { onStatsChange: () => void }) {
  const [rows, setRows] = useState<SubscriberRow[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/subscribers");
      const data = await res.json();
      if (data.success) setRows(data.subscribers);
      else toast.error(data.error || "Failed to load subscribers");
    } catch {
      toast.error("Failed to load subscribers");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const id = setTimeout(() => void load(), 0);
    return () => clearTimeout(id);
  }, [load]);

  const remove = async (id: string) => {
    if (!confirm("Remove this subscriber?")) return;
    const res = await fetch(`/api/admin/subscribers?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    const data = await res.json();
    if (res.ok && data.success) {
      toast.success("Subscriber removed");
      void load();
      onStatsChange();
    } else {
      toast.error(data.error || "Failed to remove subscriber");
    }
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 dark:border-slate-800">
        <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
          <Mail className="h-4 w-4 text-emerald-600" />
          Newsletter Subscribers ({rows.length})
        </h2>
        <Button variant="outline" size="sm" onClick={() => void load()} className="h-8 gap-1.5 text-xs">
          <RefreshCw className="h-3.5 w-3.5" />
          Refresh
        </Button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-slate-800/50">
            <tr>
              <th className="px-5 py-3.5">Email</th>
              <th className="px-5 py-3.5">Source</th>
              <th className="px-5 py-3.5">Status</th>
              <th className="px-5 py-3.5">Subscribed</th>
              <th className="px-5 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {loading ? (
              <tr>
                <td colSpan={5} className="py-10 text-center text-slate-400">
                  <RefreshCw className="mx-auto mb-2 h-5 w-5 animate-spin text-emerald-500" />
                  Loading subscribers...
                </td>
              </tr>
            ) : rows.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-8 text-center text-slate-400">
                  No newsletter subscribers yet.
                </td>
              </tr>
            ) : (
              rows.map((s) => (
                <tr key={s.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                  <td className="px-5 py-3.5 font-mono font-medium text-slate-900 dark:text-white">{s.email}</td>
                  <td className="px-5 py-3.5 uppercase text-slate-500">{s.source}</td>
                  <td className="px-5 py-3.5">
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-0.5 text-[10px] font-bold",
                        s.active
                          ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                          : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                      )}
                    >
                      {s.active ? "ACTIVE" : "UNSUBSCRIBED"}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-slate-400">{new Date(s.createdAt).toLocaleDateString()}</td>
                  <td className="px-5 py-3.5 text-right">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => void remove(s.id)}
                      className="h-7 w-7 text-rose-500"
                      aria-label="Remove subscriber"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function AdminToolRequestsTab({ onStatsChange }: { onStatsChange: () => void }) {
  const [rows, setRows] = useState<ToolRequestRow[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/tool-requests");
      const data = await res.json();
      if (data.success) setRows(data.requests);
      else toast.error(data.error || "Failed to load tool requests");
    } catch {
      toast.error("Failed to load tool requests");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const id = setTimeout(() => void load(), 0);
    return () => clearTimeout(id);
  }, [load]);

  const updateStatus = async (id: string, status: string) => {
    const res = await fetch("/api/admin/tool-requests", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    const data = await res.json();
    if (res.ok && data.success) {
      toast.success(`Updated to ${status}`);
      void load();
      onStatsChange();
    } else {
      toast.error(data.error || "Failed to update request");
    }
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this tool request?")) return;
    const res = await fetch(`/api/admin/tool-requests?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    const data = await res.json();
    if (res.ok && data.success) {
      toast.success("Tool request deleted");
      void load();
      onStatsChange();
    } else {
      toast.error(data.error || "Failed to delete request");
    }
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 dark:border-slate-800">
        <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
          <Lightbulb className="h-4 w-4 text-amber-500" />
          Tool Requests ({rows.length})
        </h2>
        <Button variant="outline" size="sm" onClick={() => void load()} className="h-8 gap-1.5 text-xs">
          <RefreshCw className="h-3.5 w-3.5" />
          Refresh
        </Button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-slate-800/50">
            <tr>
              <th className="px-5 py-3.5">Tool &amp; Details</th>
              <th className="px-5 py-3.5">Category</th>
              <th className="px-5 py-3.5">Status</th>
              <th className="px-5 py-3.5">Submitted</th>
              <th className="px-5 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {loading ? (
              <tr>
                <td colSpan={5} className="py-10 text-center text-slate-400">
                  <RefreshCw className="mx-auto mb-2 h-5 w-5 animate-spin text-emerald-500" />
                  Loading tool requests...
                </td>
              </tr>
            ) : rows.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-8 text-center text-slate-400">
                  No tool requests submitted yet.
                </td>
              </tr>
            ) : (
              rows.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                  <td className="max-w-md px-5 py-3.5">
                    <div className="font-bold text-slate-900 dark:text-white">{r.name}</div>
                    <p className="mt-0.5 text-[11px] text-slate-500">{r.description}</p>
                    {r.email && <p className="mt-0.5 text-[10px] text-slate-400">From: {r.email}</p>}
                  </td>
                  <td className="px-5 py-3.5 text-slate-500">{r.categoryId}</td>
                  <td className="px-5 py-3.5">
                    <select
                      value={r.status}
                      onChange={(e) => void updateStatus(r.id, e.target.value)}
                      className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-bold text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                    >
                      <option value="PENDING">PENDING</option>
                      <option value="PLANNED">PLANNED</option>
                      <option value="IN_PROGRESS">IN_PROGRESS</option>
                      <option value="BUILT">BUILT</option>
                      <option value="DECLINED">DECLINED</option>
                    </select>
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-[11px] text-slate-400">
                    {new Date(r.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => void remove(r.id)}
                      className="h-7 w-7 text-rose-500"
                      aria-label="Delete tool request"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function AdminBlogTab({ onStatsChange }: { onStatsChange: () => void }) {
  const [posts, setPosts] = useState<BlogPostRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/blog");
      const data = await res.json();
      if (data.success) setPosts(data.posts);
      else toast.error(data.error || "Failed to load blog posts");
    } catch {
      toast.error("Failed to load blog posts");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const id = setTimeout(() => void load(), 0);
    return () => clearTimeout(id);
  }, [load]);

  const handlePublish = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const payload = {
      title: String(form.get("title") ?? "").trim(),
      slug: String(form.get("slug") ?? "").trim() || undefined,
      category: String(form.get("category") ?? "").trim(),
      author: String(form.get("author") ?? "").trim(),
      readTime: String(form.get("readTime") ?? "").trim() || "5 min read",
      excerpt: String(form.get("excerpt") ?? "").trim(),
      content: String(form.get("content") ?? "").trim(),
      tags: String(form.get("tags") ?? "")
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    };

    const res = await fetch("/api/admin/blog", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (res.ok && data.success) {
      toast.success("Article published!");
      setShowForm(false);
      void load();
      onStatsChange();
    } else {
      toast.error(data.error || "Failed to publish article");
    }
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this blog article?")) return;
    const res = await fetch(`/api/admin/blog?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    const data = await res.json();
    if (res.ok && data.success) {
      toast.success("Article deleted");
      void load();
      onStatsChange();
    } else {
      toast.error(data.error || "Failed to delete article");
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
          <BookOpen className="h-4 w-4 text-emerald-600" />
          Blog Posts ({posts.length})
        </h2>
        <Button
          size="sm"
          onClick={() => setShowForm((v) => !v)}
          className="h-8 gap-1.5 rounded-xl bg-emerald-600 text-xs text-white hover:bg-emerald-700"
        >
          {showForm ? <X className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
          {showForm ? "Cancel" : "New Article"}
        </Button>
      </div>

      {showForm && (
        <form
          onSubmit={handlePublish}
          className="space-y-3 rounded-3xl border border-slate-200 bg-white p-6 text-xs dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Input name="title" required placeholder="Article title" className="rounded-xl" />
            <Input name="slug" placeholder="Optional slug (e.g. pdf-tips)" className="rounded-xl" />
            <Input name="category" required placeholder="Category (e.g. PDF Tools)" className="rounded-xl" />
            <Input name="author" required placeholder="Author name" className="rounded-xl" />
            <Input name="readTime" placeholder="Read time (e.g. 6 min read)" className="rounded-xl" />
            <Input name="tags" placeholder="Tags comma-separated (e.g. PDF, Guide)" className="rounded-xl" />
          </div>
          <Textarea name="excerpt" required rows={2} placeholder="Short summary excerpt..." className="rounded-xl" />
          <Textarea name="content" required rows={6} placeholder="Markdown article content..." className="rounded-xl font-mono" />
          <Button type="submit" className="rounded-xl bg-emerald-600 text-white hover:bg-emerald-700">
            Publish Article
          </Button>
        </form>
      )}

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-slate-800/50">
              <tr>
                <th className="px-5 py-3.5">Title &amp; Slug</th>
                <th className="px-5 py-3.5">Category</th>
                <th className="px-5 py-3.5">Author</th>
                <th className="px-5 py-3.5">Published</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {loading ? (
                <tr>
                  <td colSpan={5} className="py-10 text-center text-slate-400">
                    <RefreshCw className="mx-auto mb-2 h-5 w-5 animate-spin text-emerald-500" />
                    Loading blog posts...
                  </td>
                </tr>
              ) : posts.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-slate-400">
                    No database blog posts yet. Run <code>npm run db:seed</code> or publish one above.
                  </td>
                </tr>
              ) : (
                posts.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                    <td className="px-5 py-3.5">
                      <div className="font-bold text-slate-900 dark:text-white">{p.title}</div>
                      <div className="font-mono text-[11px] text-slate-400">/blog/{p.slug}</div>
                    </td>
                    <td className="px-5 py-3.5 text-slate-600 dark:text-slate-300">{p.category}</td>
                    <td className="px-5 py-3.5 text-slate-500">{p.author}</td>
                    <td className="px-5 py-3.5 text-slate-400">{new Date(p.publishedAt).toLocaleDateString()}</td>
                    <td className="px-5 py-3.5 text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => void remove(p.id)}
                        className="h-7 w-7 text-rose-500"
                        aria-label="Delete article"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
