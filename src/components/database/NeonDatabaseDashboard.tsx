"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Database,
  Server,
  Activity,
  CheckCircle2,
  RefreshCw,
  Layers,
  Wrench,
  Newspaper,
  Star,
  Mail,
  ShieldCheck,
  Search,
  Plus,
  ExternalLink,
  Zap,
  ArrowRight,
  Clock,
  Sparkles,
  Check,
  AlertCircle,
  Copy,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useStore } from "@/lib/store";
import { toast } from "sonner";

interface NeonStatus {
  connected: boolean;
  provider: string;
  host: string;
  database: string;
  region: string;
  latencyMs: number;
  serverTime?: string;
  counts?: {
    categories: number;
    tools: number;
    blogs: number;
    reviews: number;
    users: number;
    messages: number;
    totalRecords: number;
  };
  recentLogs?: Array<{
    id: string;
    event: string;
    status: string;
    details: string | null;
    recordCount: number;
    executedAt: string;
  }>;
  error?: string;
}

export function NeonDatabaseDashboard() {
  const { goHome } = useStore();
  const [status, setStatus] = useState<NeonStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [pinging, setPinging] = useState(false);
  const [pingLatency, setPingLatency] = useState<number | null>(null);
  const [activeTable, setActiveTable] = useState<string>("Tool");
  const [tableData, setTableData] = useState<any[]>([]);
  const [tableLoading, setTableLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [copied, setCopied] = useState(false);

  // New tool creation state
  const [showAddModal, setShowAddModal] = useState(false);
  const [newToolName, setNewToolName] = useState("");
  const [newToolCategory, setNewToolCategory] = useState("developer-tools");
  const [newToolDesc, setNewToolDesc] = useState("");
  const [addingTool, setAddingTool] = useState(false);

  // Fetch Neon status
  const fetchStatus = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/neon");
      const data = await res.json();
      setStatus(data);
      if (data.latencyMs) setPingLatency(data.latencyMs);
    } catch (err) {
      console.error("Failed to fetch Neon status:", err);
      toast.error("Failed to connect to Neon PostgreSQL");
    } finally {
      setLoading(false);
    }
  };

  // Fetch Table Data
  const fetchTableData = async (table: string) => {
    try {
      setTableLoading(true);
      const res = await fetch(`/api/neon/query?table=${table}&limit=50`);
      const result = await res.json();
      if (result.success) {
        setTableData(result.data || []);
      }
    } catch (err) {
      console.error("Failed to fetch table data:", err);
    } finally {
      setTableLoading(false);
    }
  };

  useEffect(() => {
    fetchStatus();
    fetchTableData(activeTable);
  }, []);

  const handleTableChange = (table: string) => {
    setActiveTable(table);
    fetchTableData(table);
  };

  // Test Ping
  const handlePing = async () => {
    try {
      setPinging(true);
      const start = Date.now();
      const res = await fetch("/api/neon", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "ping" }),
      });
      const data = await res.json();
      const latency = data.latencyMs || Date.now() - start;
      setPingLatency(latency);
      toast.success(`Neon PostgreSQL Ping: ${latency}ms`);
    } catch {
      toast.error("Neon Ping failed");
    } finally {
      setPinging(false);
    }
  };

  // Seed / Push Data to Neon
  const handleSeedData = async () => {
    try {
      setSyncing(true);
      toast.info("Pushing data to Neon PostgreSQL Cloud...");
      const res = await fetch("/api/neon/seed", { method: "POST" });
      const result = await res.json();
      if (result.success) {
        toast.success(`Synced ${result.counts.total} records to Neon PostgreSQL in ${result.durationMs}ms!`);
        await fetchStatus();
        await fetchTableData(activeTable);
      } else {
        toast.error("Failed to push data: " + result.error);
      }
    } catch (err: any) {
      toast.error("Error during sync: " + err.message);
    } finally {
      setSyncing(false);
    }
  };

  // Create new record in Neon
  const handleCreateTool = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newToolName.trim()) return;
    try {
      setAddingTool(true);
      const res = await fetch("/api/tools", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newToolName,
          description: newToolDesc || `${newToolName} - powered by ToolsGrove`,
          categoryId: newToolCategory,
          popular: true,
        }),
      });
      const data = await res.json();
      if (data.success) {
        toast.success(`Tool "${newToolName}" created in Neon PostgreSQL!`);
        setShowAddModal(false);
        setNewToolName("");
        setNewToolDesc("");
        fetchStatus();
        fetchTableData(activeTable);
      } else {
        toast.error(data.error || "Failed to create tool");
      }
    } catch {
      toast.error("Failed to create tool in Neon");
    } finally {
      setAddingTool(false);
    }
  };

  const filteredData = tableData.filter((row) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return JSON.stringify(row).toLowerCase().includes(q);
  });

  const copyHost = () => {
    if (status?.host) {
      navigator.clipboard.writeText(status.host);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast.success("Host copied to clipboard");
    }
  };

  return (
    <div className="mx-auto w-full max-w-[1720px] px-4 py-8 sm:px-6 lg:px-8 xl:px-12">
      {/* Top Breadcrumb / Return */}
      <div className="mb-6 flex items-center justify-between">
        <button
          onClick={goHome}
          className="flex items-center gap-2 text-sm font-medium text-emerald-600 hover:text-emerald-700 dark:text-emerald-400"
        >
          ← Back to Tools
        </button>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="border-emerald-500/30 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400">
            <span className="mr-1.5 inline-block h-2 w-2 animate-ping rounded-full bg-emerald-500" />
            Neon PostgreSQL Serverless
          </Badge>
        </div>
      </div>

      {/* Hero Banner with Neon Glow */}
      <div className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-950 p-6 text-white shadow-2xl ring-1 ring-emerald-500/20 sm:p-10">
        <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 h-72 w-72 rounded-full bg-teal-500/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/20 px-3.5 py-1 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-500/30">
              <Database className="h-3.5 w-3.5" />
              Live Cloud Database Connected
            </div>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Neon PostgreSQL Database Hub
            </h1>
            <p className="mt-2 text-sm text-slate-300 sm:text-base">
              Real-time synchronization between ToolsGrove and Neon Cloud Serverless PostgreSQL database. Manage tables, inspect records, and push data live.
            </p>

            {/* Connection pills */}
            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
              <div
                onClick={copyHost}
                className="flex cursor-pointer items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 font-mono text-emerald-200 transition-colors hover:bg-white/20"
                title="Click to copy host"
              >
                <Server className="h-3.5 w-3.5 text-emerald-400" />
                <span>{status?.host || "ep-autumn-bird...neon.tech"}</span>
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5 opacity-60" />}
              </div>
              <span className="rounded-lg bg-white/10 px-3 py-1.5 text-slate-300">
                Region: <strong className="text-white">AWS us-east-2</strong>
              </span>
              <span className="rounded-lg bg-white/10 px-3 py-1.5 text-slate-300">
                SSL: <strong className="text-emerald-400">Required</strong>
              </span>
              {pingLatency !== null && (
                <span className="rounded-lg bg-emerald-500/20 px-3 py-1.5 font-mono text-emerald-300">
                  Latency: <strong>{pingLatency}ms</strong>
                </span>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <Button
              onClick={handlePing}
              disabled={pinging}
              variant="outline"
              className="border-emerald-500/40 bg-slate-800/80 text-emerald-300 hover:bg-slate-700"
            >
              <Activity className={`mr-2 h-4 w-4 ${pinging ? "animate-spin" : ""}`} />
              {pinging ? "Pinging..." : "Ping Neon"}
            </Button>

            <Button
              onClick={handleSeedData}
              disabled={syncing}
              className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50"
            >
              <RefreshCw className={`mr-2 h-4 w-4 ${syncing ? "animate-spin" : ""}`} />
              {syncing ? "Pushing Data..." : "Push / Sync Data to Neon"}
            </Button>

            <Button
              onClick={() => setShowAddModal(true)}
              className="bg-slate-800 text-white hover:bg-slate-700 border border-slate-700"
            >
              <Plus className="mr-2 h-4 w-4 text-emerald-400" />
              Add Record
            </Button>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-semibold uppercase">Total Neon Records</span>
            <Database className="h-4 w-4 text-emerald-500" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
            {status?.counts?.totalRecords ?? "..."}
          </p>
          <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
            Active in PostgreSQL
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-semibold uppercase">Tools Table</span>
            <Wrench className="h-4 w-4 text-teal-500" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
            {status?.counts?.tools ?? "..."}
          </p>
          <span className="text-[11px] text-slate-500">Online Utilities</span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-semibold uppercase">Categories</span>
            <Layers className="h-4 w-4 text-blue-500" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
            {status?.counts?.categories ?? "..."}
          </p>
          <span className="text-[11px] text-slate-500">15 Hubs</span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-semibold uppercase">Blog Posts</span>
            <Newspaper className="h-4 w-4 text-purple-500" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
            {status?.counts?.blogs ?? "..."}
          </p>
          <span className="text-[11px] text-slate-500">Articles in DB</span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-semibold uppercase">Reviews</span>
            <Star className="h-4 w-4 text-amber-500" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
            {status?.counts?.reviews ?? "..."}
          </p>
          <span className="text-[11px] text-slate-500">Verified Ratings</span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-semibold uppercase">Inquiries</span>
            <Mail className="h-4 w-4 text-rose-500" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
            {status?.counts?.messages ?? "..."}
          </p>
          <span className="text-[11px] text-slate-500">Messages in DB</span>
        </div>
      </div>

      {/* Main Database Explorer */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-slate-100 pb-5 dark:border-slate-800">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Database className="h-5 w-5 text-emerald-500" />
              Live Neon PostgreSQL Table Explorer
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Select a table below to query and inspect active rows stored inside Neon Cloud.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Search filter in table */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search table rows..."
                className="pl-9 h-9 w-48 sm:w-64 text-xs"
              />
            </div>

            <Button
              size="sm"
              variant="outline"
              onClick={() => fetchTableData(activeTable)}
              disabled={tableLoading}
            >
              <RefreshCw className={`h-3.5 w-3.5 mr-1.5 ${tableLoading ? "animate-spin" : ""}`} />
              Refresh
            </Button>
          </div>
        </div>

        {/* Table Selector Tabs */}
        <div className="mt-4 flex flex-wrap gap-2">
          {[
            { id: "Tool", label: "Tools", count: status?.counts?.tools },
            { id: "Category", label: "Categories", count: status?.counts?.categories },
            { id: "BlogPost", label: "Blog Posts", count: status?.counts?.blogs },
            { id: "Review", label: "Reviews", count: status?.counts?.reviews },
            { id: "User", label: "Users", count: status?.counts?.users },
            { id: "ContactMessage", label: "Contact Inquiries", count: status?.counts?.messages },
            { id: "NeonSyncLog", label: "Sync Logs", count: status?.recentLogs?.length },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTableChange(tab.id)}
              className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
                activeTable === tab.id
                  ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              }`}
            >
              <span>{tab.label}</span>
              {typeof tab.count === "number" && (
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] ${
                    activeTable === tab.id
                      ? "bg-emerald-800/60 text-white"
                      : "bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300"
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Data Table */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="max-h-[500px] overflow-auto">
            {tableLoading ? (
              <div className="flex h-48 items-center justify-center">
                <div className="flex flex-col items-center gap-2">
                  <RefreshCw className="h-6 w-6 animate-spin text-emerald-500" />
                  <span className="text-xs text-slate-500">Querying Neon Database...</span>
                </div>
              </div>
            ) : filteredData.length === 0 ? (
              <div className="flex h-48 flex-col items-center justify-center text-center p-4">
                <AlertCircle className="h-8 w-8 text-amber-500 mb-2" />
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  No records found in {activeTable} table
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Click "Push / Sync Data to Neon" above to populate records automatically.
                </p>
              </div>
            ) : (
              <table className="w-full text-left text-xs">
                <thead className="sticky top-0 bg-slate-100 dark:bg-slate-800 font-semibold text-slate-700 dark:text-slate-200">
                  <tr>
                    {Object.keys(filteredData[0] || {}).map((col) => (
                      <th key={col} className="px-4 py-3 border-b border-slate-200 dark:border-slate-700 font-mono">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-slate-900">
                  {filteredData.map((row, idx) => (
                    <tr key={idx} className="hover:bg-emerald-50/50 dark:hover:bg-emerald-950/20 transition-colors">
                      {Object.entries(row).map(([key, val]: any, colIdx) => (
                        <td key={colIdx} className="px-4 py-3 max-w-[280px] truncate text-slate-600 dark:text-slate-300">
                          {val === null || val === undefined ? (
                            <span className="italic text-slate-400">null</span>
                          ) : typeof val === "boolean" ? (
                            <Badge variant={val ? "default" : "secondary"} className="text-[10px]">
                              {val ? "true" : "false"}
                            </Badge>
                          ) : typeof val === "object" ? (
                            <span className="font-mono text-[11px] text-slate-500">{JSON.stringify(val)}</span>
                          ) : (
                            <span>{String(val)}</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* Sync History / Audit Logs */}
        {status?.recentLogs && status.recentLogs.length > 0 && (
          <div className="mt-8 border-t border-slate-100 pt-6 dark:border-slate-800">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-3">
              <Clock className="h-4 w-4 text-emerald-500" />
              Recent Neon Sync Events
            </h3>
            <div className="space-y-2">
              {status.recentLogs.map((log) => (
                <div
                  key={log.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between rounded-xl bg-slate-50 p-3 text-xs dark:bg-slate-800/60"
                >
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                    <div>
                      <span className="font-bold text-slate-900 dark:text-white">{log.event}</span>
                      <p className="text-slate-500 dark:text-slate-400 mt-0.5">{log.details}</p>
                    </div>
                  </div>
                  <div className="mt-2 sm:mt-0 flex items-center gap-3 text-slate-400">
                    <Badge variant="outline" className="border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-[10px]">
                      {log.recordCount} Records
                    </Badge>
                    <span>{new Date(log.executedAt).toLocaleTimeString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Add Record Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl dark:bg-slate-900 dark:border dark:border-slate-800"
            >
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Plus className="h-5 w-5 text-emerald-500" />
                Add New Tool to Neon DB
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                This will write directly into your Neon PostgreSQL database table.
              </p>

              <form onSubmit={handleCreateTool} className="mt-5 space-y-4">
                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Tool Name</label>
                  <Input
                    required
                    value={newToolName}
                    onChange={(e) => setNewToolName(e.target.value)}
                    placeholder="e.g. AI Prompt Enhancer"
                    className="mt-1"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Category</label>
                  <select
                    value={newToolCategory}
                    onChange={(e) => setNewToolCategory(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs dark:border-slate-700 dark:bg-slate-800"
                  >
                    <option value="developer-tools">Developer Tools</option>
                    <option value="calculators">Calculators</option>
                    <option value="pdf-tools">PDF Tools</option>
                    <option value="converters">Converters</option>
                    <option value="text-tools">Text Utilities</option>
                    <option value="web-seo-tools">Web & SEO</option>
                    <option value="finance-tools">Finance & Business</option>
                    <option value="security-tools">Security & Crypto</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Description</label>
                  <Input
                    value={newToolDesc}
                    onChange={(e) => setNewToolDesc(e.target.value)}
                    placeholder="Short description of what the tool does"
                    className="mt-1"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowAddModal(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    size="sm"
                    disabled={addingTool}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white"
                  >
                    {addingTool ? "Saving..." : "Save to Neon"}
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
