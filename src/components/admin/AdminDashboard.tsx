"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  LayoutDashboard,
  Wrench,
  Users,
  MessageSquare,
  Star,
  Database,
  Search,
  Plus,
  Trash2,
  Edit3,
  RefreshCw,
  Lock,
  ArrowLeft,
  FolderTree,
  X,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Lightbulb,
  Mail,
} from "lucide-react";
import { AdminBlogTab, AdminSubscribersTab, AdminToolRequestsTab } from "@/components/admin/AdminExtraTabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useStore } from "@/lib/store";
import { categories } from "@/lib/tools-data";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

type AdminTab = "overview" | "tools" | "users" | "messages" | "reviews" | "requests" | "subscribers" | "blog";

export function AdminDashboard() {
  const { user, goHome, openAuth } = useStore();
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [statsError, setStatsError] = useState("");

  // Tools state
  const [toolsList, setToolsList] = useState<any[]>([]);
  const [toolsPage, setToolsPage] = useState(1);
  const [toolsTotalPages, setToolsTotalPages] = useState(1);
  const [toolsTotal, setToolsTotal] = useState(0);
  const [toolsSearch, setToolsSearch] = useState("");
  const [toolsCategory, setToolsCategory] = useState("all");
  const [toolsLoading, setToolsLoading] = useState(false);
  const [toolModalOpen, setToolModalOpen] = useState(false);
  const [editingTool, setEditingTool] = useState<any | null>(null);

  // Users state
  const [usersList, setUsersList] = useState<any[]>([]);
  const [usersSearch, setUsersSearch] = useState("");
  const [usersLoading, setUsersLoading] = useState(false);

  // Messages state
  const [messagesList, setMessagesList] = useState<any[]>([]);
  const [messagesLoading, setMessagesLoading] = useState(false);

  // Reviews state
  const [reviewsList, setReviewsList] = useState<any[]>([]);
  const [reviewsLoading, setReviewsLoading] = useState(false);

  const toolsDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const usersDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Fetch stats
  const fetchStats = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/stats");
      const data = await res.json();
      if (data.success) {
        setStats(data.data);
        setStatsError("");
      } else {
        setStats(null);
        setStatsError(data.error || "Failed to load admin stats.");
      }
    } catch {
      setStats(null);
      setStatsError("Could not reach the server.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  // Fetch tools
  const fetchTools = useCallback(async (page = 1, search = "", cat = "all") => {
    setToolsLoading(true);
    try {
      const res = await fetch(
        `/api/admin/tools?page=${page}&limit=15&search=${encodeURIComponent(search)}&category=${encodeURIComponent(cat)}`
      );
      const data = await res.json();
      if (data.success) {
        setToolsList(data.tools);
        setToolsPage(data.pagination.page);
        setToolsTotalPages(data.pagination.totalPages);
        setToolsTotal(data.pagination.total);
      } else {
        toast.error(data.error || "Failed to load tools");
      }
    } catch {
      toast.error("Failed to load tools");
    } finally {
      setToolsLoading(false);
    }
  }, []);

  // Fetch users
  const fetchUsers = useCallback(async (search = "") => {
    setUsersLoading(true);
    try {
      const res = await fetch(`/api/admin/users?search=${encodeURIComponent(search)}`);
      const data = await res.json();
      if (data.success) {
        setUsersList(data.users);
      } else {
        toast.error(data.error || "Failed to load users");
      }
    } catch {
      toast.error("Failed to load users");
    } finally {
      setUsersLoading(false);
    }
  }, []);

  // Fetch messages
  const fetchMessages = useCallback(async () => {
    setMessagesLoading(true);
    try {
      const res = await fetch("/api/admin/messages");
      const data = await res.json();
      if (data.success) {
        setMessagesList(data.messages);
      } else {
        toast.error(data.error || "Failed to load messages");
      }
    } catch {
      toast.error("Failed to load messages");
    } finally {
      setMessagesLoading(false);
    }
  }, []);

  // Fetch reviews
  const fetchReviews = useCallback(async () => {
    setReviewsLoading(true);
    try {
      const res = await fetch("/api/admin/reviews");
      const data = await res.json();
      if (data.success) {
        setReviewsList(data.reviews);
      } else {
        toast.error(data.error || "Failed to load reviews");
      }
    } catch {
      toast.error("Failed to load reviews");
    } finally {
      setReviewsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (user?.role !== "ADMIN") return;
    const id = setTimeout(() => {
      void fetchStats();
    }, 0);
    return () => clearTimeout(id);
  }, [user?.role, fetchStats]);

  useEffect(() => {
    if (user?.role !== "ADMIN") return;
    const id = setTimeout(() => {
      if (activeTab === "tools") void fetchTools(1, toolsSearch, toolsCategory);
      if (activeTab === "users") void fetchUsers(usersSearch);
      if (activeTab === "messages") void fetchMessages();
      if (activeTab === "reviews") void fetchReviews();
    }, 0);
    return () => clearTimeout(id);
    // Load tab data when switching tabs; searches trigger debounced fetches directly.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.role, activeTab]);

  useEffect(() => {
    if (!toolModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setToolModalOpen(false);
        setEditingTool(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [toolModalOpen]);

  useEffect(() => {
    return () => {
      if (toolsDebounceRef.current) clearTimeout(toolsDebounceRef.current);
      if (usersDebounceRef.current) clearTimeout(usersDebounceRef.current);
    };
  }, []);

  // Handle Tool Save (Create / Update)
  const handleSaveTool = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const payload = editingTool
      ? {
          id: editingTool.id,
          name: (formData.get("name") as string).trim(),
          categoryId: formData.get("categoryId") as string,
          description: (formData.get("description") as string).trim(),
          longDescription: (formData.get("longDescription") as string).trim(),
          popular: formData.get("popular") === "on",
          trending: formData.get("trending") === "on",
        }
      : {
          slug: (formData.get("slug") as string).trim(),
          name: (formData.get("name") as string).trim(),
          categoryId: formData.get("categoryId") as string,
          description: (formData.get("description") as string).trim(),
          longDescription: (formData.get("longDescription") as string).trim(),
          popular: formData.get("popular") === "on",
          trending: formData.get("trending") === "on",
        };

    try {
      const res = await fetch("/api/admin/tools", {
        method: editingTool ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success) {
        toast.success(editingTool ? "Tool updated successfully!" : "Tool created successfully!");
        setToolModalOpen(false);
        setEditingTool(null);
        fetchTools(toolsPage, toolsSearch, toolsCategory);
        fetchStats();
      } else {
        toast.error(data.error || "Failed to save tool");
      }
    } catch {
      toast.error("Error saving tool");
    }
  };

  // Handle Tool Delete
  const handleDeleteTool = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete "${name}" from the database?`)) return;
    try {
      const res = await fetch(`/api/admin/tools?id=${encodeURIComponent(id)}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        toast.success(`Tool "${name}" deleted.`);
        fetchTools(toolsPage, toolsSearch, toolsCategory);
        fetchStats();
      } else {
        toast.error(data.error || "Failed to delete");
      }
    } catch {
      toast.error("Error deleting tool");
    }
  };

  // Toggle Tool Popular / Trending
  const handleToggleToolBadge = async (tool: any, field: "popular" | "trending") => {
    try {
      const res = await fetch("/api/admin/tools", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: tool.id, [field]: !tool[field] }),
      });
      const data = await res.json();
      if (data.success) {
        toast.success(`Updated ${tool.name} ${field} status`);
        fetchTools(toolsPage, toolsSearch, toolsCategory);
      } else {
        toast.error(data.error || "Failed to toggle badge");
      }
    } catch {
      toast.error("Failed to toggle badge");
    }
  };

  // Delete User
  const handleDeleteUser = async (id: string, email: string) => {
    if (!confirm(`Delete user ${email}?`)) return;
    try {
      const res = await fetch(`/api/admin/users?id=${encodeURIComponent(id)}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        toast.success("User deleted");
        fetchUsers(usersSearch);
        fetchStats();
      } else {
        toast.error(data.error || "Failed to delete user");
      }
    } catch {
      toast.error("Failed to delete user");
    }
  };

  // Update Message Status
  const handleUpdateMessageStatus = async (id: string, status: string) => {
    try {
      const res = await fetch("/api/admin/messages", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      const data = await res.json();
      if (data.success) {
        toast.success(`Status updated to ${status}`);
        fetchMessages();
        fetchStats();
      } else {
        toast.error(data.error || "Failed to update status");
      }
    } catch {
      toast.error("Failed to update status");
    }
  };

  // Delete Message
  const handleDeleteMessage = async (id: string) => {
    try {
      const res = await fetch(`/api/admin/messages?id=${encodeURIComponent(id)}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        toast.success("Message removed");
        fetchMessages();
        fetchStats();
      } else {
        toast.error(data.error || "Failed to delete message");
      }
    } catch {
      toast.error("Failed to delete message");
    }
  };

  // Access Control Guard
  if (!user || user.role !== "ADMIN") {
    return (
      <div className="flex min-h-[75vh] items-center justify-center p-4 bg-slate-50 dark:bg-slate-950">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-xl dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-100 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400">
            <Lock className="h-8 w-8" />
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Admin Access Restricted
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            You must be logged in as an <strong>Administrator</strong> with role <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs font-bold text-amber-700 dark:bg-slate-800 dark:text-amber-400">ADMIN</code> to view and manage the ToolsGrove Control Panel.
          </p>

          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
            <Button
              onClick={() => openAuth("login")}
              className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md hover:shadow-lg rounded-xl"
            >
              <ShieldCheck className="mr-2 h-4 w-4" />
              Sign In as Admin
            </Button>
            <Button
              variant="outline"
              onClick={goHome}
              className="rounded-xl"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Return to Home
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/70 pb-16 dark:bg-slate-950">
      {/* Top Admin Header */}
      <div className="sticky top-16 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/90">
        <div className="mx-auto flex w-full max-w-[1720px] flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8 xl:px-12">
          <div className="flex items-center gap-3">
            <button
              onClick={goHome}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
              title="Return to user view"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                  Admin Control Panel
                </h1>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                  <ShieldCheck className="h-3.5 w-3.5" /> Full Access
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Logged in as <strong>{user.name}</strong> ({user.email})
              </p>
            </div>
          </div>

          {/* Admin Navigation Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 rounded-2xl bg-slate-100 p-1 dark:bg-slate-800/70">
            <button
              onClick={() => setActiveTab("overview")}
              className={cn(
                "flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all",
                activeTab === "overview"
                  ? "bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              )}
            >
              <LayoutDashboard className="h-3.5 w-3.5 text-emerald-600" />
              Overview
            </button>
            <button
              onClick={() => setActiveTab("tools")}
              className={cn(
                "flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all",
                activeTab === "tools"
                  ? "bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              )}
            >
              <Wrench className="h-3.5 w-3.5 text-teal-600" />
              Tools {stats ? `(${stats.counts.tools})` : ""}
            </button>
            <button
              onClick={() => setActiveTab("users")}
              className={cn(
                "flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all",
                activeTab === "users"
                  ? "bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              )}
            >
              <Users className="h-3.5 w-3.5 text-blue-600" />
              Users {stats ? `(${stats.counts.users})` : ""}
            </button>
            <button
              onClick={() => setActiveTab("messages")}
              className={cn(
                "flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all",
                activeTab === "messages"
                  ? "bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              )}
            >
              <MessageSquare className="h-3.5 w-3.5 text-amber-600" />
              Inquiries {stats?.counts?.newMessages ? `(${stats.counts.newMessages} new)` : ""}
            </button>
            <button
              onClick={() => setActiveTab("reviews")}
              className={cn(
                "flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all",
                activeTab === "reviews"
                  ? "bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              )}
            >
              <Star className="h-3.5 w-3.5 text-yellow-500" />
              Reviews
            </button>
            <button
              onClick={() => setActiveTab("requests")}
              className={cn(
                "flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all",
                activeTab === "requests"
                  ? "bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              )}
            >
              <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
              Requests {stats?.counts?.pendingToolRequests ? `(${stats.counts.pendingToolRequests})` : ""}
            </button>
            <button
              onClick={() => setActiveTab("subscribers")}
              className={cn(
                "flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all",
                activeTab === "subscribers"
                  ? "bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              )}
            >
              <Mail className="h-3.5 w-3.5 text-emerald-500" />
              Subscribers
            </button>
            <button
              onClick={() => setActiveTab("blog")}
              className={cn(
                "flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all",
                activeTab === "blog"
                  ? "bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              )}
            >
              <BookOpen className="h-3.5 w-3.5 text-sky-500" />
              Blog
            </button>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => {
                setRefreshing(true);
                fetchStats();
              }}
              className="h-8 w-8 rounded-lg"
              title="Refresh Stats"
            >
              <RefreshCw className={cn("h-3.5 w-3.5", refreshing && "animate-spin")} />
            </Button>
          </div>
        </div>
      </div>

      {/* Main Admin Content */}
      <div className="mx-auto w-full max-w-[1720px] px-4 py-8 sm:px-6 lg:px-8 xl:px-12">
        {/* TAB 1: OVERVIEW */}
        {activeTab === "overview" && (
          <div className="space-y-8">
            {statsError && (
              <div role="alert" className="rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-800 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300">
                <strong>Dashboard data is unavailable.</strong> {statsError}
              </div>
            )}

            {/* KPI Metric Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Tools</span>
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
                    <Wrench className="h-4 w-4" />
                  </div>
                </div>
                <div className="mt-3 text-2xl font-black text-slate-900 dark:text-white">
                  {stats?.counts?.tools ?? "—"}
                </div>
                <p className="mt-1 text-[11px] text-emerald-600 font-medium">In the database</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Categories</span>
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-100 text-teal-600 dark:bg-teal-950/60 dark:text-teal-400">
                    <FolderTree className="h-4 w-4" />
                  </div>
                </div>
                <div className="mt-3 text-2xl font-black text-slate-900 dark:text-white">
                  {stats?.counts?.categories ?? "—"}
                </div>
                <p className="mt-1 text-[11px] text-teal-600 font-medium">In the database</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Registered Users</span>
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                    <Users className="h-4 w-4" />
                  </div>
                </div>
                <div className="mt-3 text-2xl font-black text-slate-900 dark:text-white">
                  {stats?.counts?.users ?? "—"}
                </div>
                <p className="mt-1 text-[11px] text-blue-600 font-medium">In the database</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Inquiries</span>
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400">
                    <MessageSquare className="h-4 w-4" />
                  </div>
                </div>
                <div className="mt-3 text-2xl font-black text-slate-900 dark:text-white">
                  {stats?.counts?.messages ?? "—"}
                </div>
                <p className="mt-1 text-[11px] text-amber-600 font-medium">
                  {stats?.counts?.newMessages || 0} unread
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Reviews</span>
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-yellow-100 text-yellow-600 dark:bg-yellow-950/60 dark:text-yellow-400">
                    <Star className="h-4 w-4" />
                  </div>
                </div>
                <div className="mt-3 text-2xl font-black text-slate-900 dark:text-white">
                  {stats?.counts?.reviews ?? "—"}
                </div>
                <p className="mt-1 text-[11px] text-yellow-600 font-medium">
                  {stats?.counts?.avgRating ? `Avg rating: ${stats.counts.avgRating.toFixed(1)}★` : "No ratings yet"}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">DB Status</span>
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
                    <Database className="h-4 w-4" />
                  </div>
                </div>
                <div className={cn(
                  "mt-3 text-xl font-bold flex items-center gap-1.5",
                  stats ? "text-emerald-600" : statsError ? "text-rose-600" : "text-slate-400"
                )}>
                  <span className={cn(
                    "h-2.5 w-2.5 rounded-full",
                    stats ? "bg-emerald-500 animate-pulse" : statsError ? "bg-rose-500" : "bg-slate-300"
                  )} />
                  {stats ? "ONLINE" : statsError ? "OFFLINE" : loading ? "CHECKING" : "OFFLINE"}
                </div>
                <p className="mt-1 text-[11px] text-slate-500 truncate">PostgreSQL</p>
              </div>
            </div>

            {/* Two Column Layout: Recent Users & Recent Messages */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* Recent Users */}
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Users className="h-4 w-4 text-blue-600" /> Recent User Registrations
                  </h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setActiveTab("users")}
                    className="text-xs font-semibold text-emerald-600"
                  >
                    View All →
                  </Button>
                </div>
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {stats?.recentUsers?.map((u: any) => (
                    <div key={u.id} className="flex items-center justify-between py-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={u.avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${u.email}`}
                          alt={u.name}
                          className="h-8 w-8 rounded-lg bg-slate-100 dark:bg-slate-800 object-cover"
                        />
                        <div>
                          <div className="text-xs font-bold text-slate-900 dark:text-white">
                            {u.name || "User"}
                          </div>
                          <div className="text-[11px] text-slate-500">{u.email}</div>
                        </div>
                      </div>
                      <span className={cn(
                        "rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase",
                        u.role === "ADMIN"
                          ? "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-400"
                          : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      )}>
                        {u.role}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Inquiries */}
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <MessageSquare className="h-4 w-4 text-amber-600" /> Latest Inquiries & Messages
                  </h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setActiveTab("messages")}
                    className="text-xs font-semibold text-emerald-600"
                  >
                    Manage →
                  </Button>
                </div>
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {stats?.recentMessages?.length === 0 && (
                    <div className="py-6 text-center text-xs text-slate-400">
                      No customer inquiries received yet.
                    </div>
                  )}
                  {stats?.recentMessages?.map((m: any) => (
                    <div key={m.id} className="py-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-900 dark:text-white">{m.name}</span>
                        <span className="text-[10px] rounded-full bg-emerald-50 px-2 py-0.5 text-emerald-700 font-bold border border-emerald-200">
                          {m.status}
                        </span>
                      </div>
                      <div className="text-xs font-medium text-slate-600 dark:text-slate-300 mt-0.5">
                        {m.subject}
                      </div>
                      <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">{m.message}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: TOOLS MANAGEMENT */}
        {activeTab === "tools" && (
          <div className="space-y-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-1 items-center gap-3">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <Input
                    placeholder="Search tools by name, slug or description..."
                    value={toolsSearch}
                    onChange={(e) => {
                      const val = e.target.value;
                      setToolsSearch(val);
                      if (toolsDebounceRef.current) clearTimeout(toolsDebounceRef.current);
                      toolsDebounceRef.current = setTimeout(() => {
                        void fetchTools(1, val, toolsCategory);
                      }, 250);
                    }}
                    className="pl-10 rounded-xl"
                  />
                </div>

                <select
                  value={toolsCategory}
                  onChange={(e) => {
                    setToolsCategory(e.target.value);
                    fetchTools(1, toolsSearch, e.target.value);
                  }}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                >
                  <option value="all">All Categories</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <Button
                onClick={() => {
                  setEditingTool(null);
                  setToolModalOpen(true);
                }}
                className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl shadow-md text-xs font-semibold"
              >
                <Plus className="mr-1.5 h-4 w-4" />
                Add New Tool
              </Button>
            </div>

            <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200">
              These records live in the database only. The public catalogue is built from <code>src/lib/tools-data.ts</code>.
            </p>

            {/* Tools Table */}
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-slate-800/50">
                    <tr>
                      <th className="px-5 py-3.5">Tool Name & Slug</th>
                      <th className="px-5 py-3.5">Category</th>
                      <th className="px-5 py-3.5">Rating</th>
                      <th className="px-5 py-3.5">Badges</th>
                      <th className="px-5 py-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {toolsLoading ? (
                      <tr>
                        <td colSpan={5} className="py-12 text-center text-slate-400">
                          <RefreshCw className="mx-auto h-6 w-6 animate-spin text-emerald-500 mb-2" />
                          Loading tools...
                        </td>
                      </tr>
                    ) : toolsList.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="py-8 text-center text-slate-400">
                          No tools found matching your query.
                        </td>
                      </tr>
                    ) : (
                      toolsList.map((t) => (
                        <tr key={t.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                          <td className="px-5 py-3.5">
                            <div className="font-bold text-slate-900 dark:text-white">{t.name}</div>
                            <div className="text-[11px] text-slate-400 font-mono">{t.slug}</div>
                            <p className="mt-0.5 text-[11px] text-slate-500 line-clamp-1 max-w-sm">
                              {t.description}
                            </p>
                          </td>
                          <td className="px-5 py-3.5">
                            <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400">
                              {t.category?.name || t.categoryId}
                            </span>
                          </td>
                          <td className="px-5 py-3.5 font-bold text-amber-500">
                            {t.rating ? `★ ${t.rating}` : "—"}
                          </td>
                          <td className="px-5 py-3.5">
                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={() => handleToggleToolBadge(t, "popular")}
                                className={cn(
                                  "rounded-md px-2 py-0.5 text-[10px] font-bold uppercase transition-all",
                                  t.popular
                                    ? "bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-400"
                                    : "bg-slate-100 text-slate-400 hover:text-slate-600 dark:bg-slate-800"
                                )}
                              >
                                {t.popular ? "★ Popular" : "Make Popular"}
                              </button>
                              <button
                                onClick={() => handleToggleToolBadge(t, "trending")}
                                className={cn(
                                  "rounded-md px-2 py-0.5 text-[10px] font-bold uppercase transition-all",
                                  t.trending
                                    ? "bg-teal-100 text-teal-700 dark:bg-teal-950/60 dark:text-teal-400"
                                    : "bg-slate-100 text-slate-400 hover:text-slate-600 dark:bg-slate-800"
                                )}
                              >
                                {t.trending ? "⚡ Trending" : "Make Trending"}
                              </button>
                            </div>
                          </td>
                          <td className="px-5 py-3.5 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => {
                                  setEditingTool(t);
                                  setToolModalOpen(true);
                                }}
                                className="h-8 w-8 text-slate-600 hover:text-emerald-600"
                              >
                                <Edit3 className="h-3.5 w-3.5" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleDeleteTool(t.id, t.name)}
                                className="h-8 w-8 text-rose-500 hover:bg-rose-50"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-between border-t border-slate-100 px-5 py-3.5 dark:border-slate-800">
                <span className="text-xs text-slate-500">
                  Showing page <strong>{toolsPage}</strong> of <strong>{toolsTotalPages}</strong> ({toolsTotal} total tools)
                </span>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={toolsPage <= 1}
                    onClick={() => fetchTools(toolsPage - 1, toolsSearch, toolsCategory)}
                    className="h-8 rounded-lg text-xs"
                  >
                    <ChevronLeft className="h-3.5 w-3.5 mr-1" /> Previous
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={toolsPage >= toolsTotalPages}
                    onClick={() => fetchTools(toolsPage + 1, toolsSearch, toolsCategory)}
                    className="h-8 rounded-lg text-xs"
                  >
                    Next <ChevronRight className="h-3.5 w-3.5 ml-1" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: USERS MANAGEMENT */}
        {activeTab === "users" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  placeholder="Search users by name or email..."
                  value={usersSearch}
                  onChange={(e) => {
                    const val = e.target.value;
                    setUsersSearch(val);
                    if (usersDebounceRef.current) clearTimeout(usersDebounceRef.current);
                    usersDebounceRef.current = setTimeout(() => {
                      void fetchUsers(val);
                    }, 250);
                  }}
                  className="pl-10 rounded-xl"
                />
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
              <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-slate-800/50">
                  <tr>
                    <th className="px-5 py-3.5">User</th>
                    <th className="px-5 py-3.5">Email</th>
                    <th className="px-5 py-3.5">Role</th>
                    <th className="px-5 py-3.5">Joined</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {usersLoading ? (
                    <tr>
                      <td colSpan={5} className="py-10 text-center text-slate-400">
                        <RefreshCw className="mx-auto mb-2 h-5 w-5 animate-spin text-emerald-500" />
                        Loading users...
                      </td>
                    </tr>
                  ) : usersList.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-slate-400">
                        No users found.
                      </td>
                    </tr>
                  ) : usersList.map((u) => (
                    <tr key={u.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <img
                            src={u.avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${u.email}`}
                            alt={u.name}
                            className="h-8 w-8 rounded-lg bg-slate-100 object-cover"
                          />
                          <span className="font-bold text-slate-900 dark:text-white">{u.name || "User"}</span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-slate-600 dark:text-slate-300 font-mono">
                        {u.email}
                      </td>
                      <td className="px-5 py-3.5">
                        <span className={cn(
                          "rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase",
                          u.role === "ADMIN"
                            ? "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-400"
                            : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                        )}>
                          {u.role}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-slate-400">
                        {new Date(u.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDeleteUser(u.id, u.email)}
                            className="h-7 w-7 text-rose-500"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: MESSAGES & INQUIRIES */}
        {activeTab === "messages" && (
          <div className="space-y-6">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
              <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-slate-800/50">
                  <tr>
                    <th className="px-5 py-3.5">Sender</th>
                    <th className="px-5 py-3.5">Subject & Message</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5">Received</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {messagesLoading ? (
                    <tr>
                      <td colSpan={5} className="py-10 text-center text-slate-400">
                        <RefreshCw className="mx-auto mb-2 h-5 w-5 animate-spin text-emerald-500" />
                        Loading messages...
                      </td>
                    </tr>
                  ) : messagesList.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-slate-400">
                        No contact messages found.
                      </td>
                    </tr>
                  ) : (
                    messagesList.map((m) => (
                      <tr key={m.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                        <td className="px-5 py-3.5">
                          <div className="font-bold text-slate-900 dark:text-white">{m.name}</div>
                          <div className="text-[11px] text-slate-400">{m.email}</div>
                        </td>
                        <td className="px-5 py-3.5 max-w-md">
                          <div className="font-semibold text-slate-800 dark:text-slate-200">{m.subject}</div>
                          <p className="text-[11px] text-slate-500 mt-0.5 whitespace-pre-wrap">{m.message}</p>
                        </td>
                        <td className="px-5 py-3.5">
                          <select
                            value={m.status}
                            onChange={(e) => handleUpdateMessageStatus(m.id, e.target.value)}
                            className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-bold text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                          >
                            <option value="NEW">NEW</option>
                            <option value="READ">READ</option>
                            <option value="IN_PROGRESS">IN_PROGRESS</option>
                            <option value="REPLIED">REPLIED</option>
                            <option value="RESOLVED">RESOLVED</option>
                            <option value="ARCHIVED">ARCHIVED</option>
                          </select>
                        </td>
                        <td className="px-5 py-3.5 text-slate-400 text-[11px] whitespace-nowrap">
                          {new Date(m.createdAt).toLocaleString()}
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDeleteMessage(m.id)}
                            className="h-7 w-7 text-rose-500"
                            aria-label="Delete message"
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
        )}

        {/* TAB 5: REVIEWS MODERATION */}
        {activeTab === "reviews" && (
          <div className="space-y-6">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
              <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-slate-800/50">
                  <tr>
                    <th className="px-5 py-3.5">Tool & Author</th>
                    <th className="px-5 py-3.5">Rating & Review</th>
                    <th className="px-5 py-3.5">Verified</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {reviewsLoading ? (
                    <tr>
                      <td colSpan={4} className="py-10 text-center text-slate-400">
                        <RefreshCw className="mx-auto mb-2 h-5 w-5 animate-spin text-emerald-500" />
                        Loading reviews...
                      </td>
                    </tr>
                  ) : reviewsList.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="py-8 text-center text-slate-400">
                        No reviews submitted yet.
                      </td>
                    </tr>
                  ) : reviewsList.map((r) => (
                    <tr key={r.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                      <td className="px-5 py-3.5">
                        <div className="font-bold text-slate-900 dark:text-white">{r.tool?.name || r.toolId}</div>
                        <div className="text-[11px] text-slate-400">By {r.authorName}</div>
                      </td>
                      <td className="px-5 py-3.5 max-w-md">
                        <div className="font-bold text-amber-500">{"★".repeat(r.rating)}</div>
                        <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">{r.comment}</p>
                      </td>
                      <td className="px-5 py-3.5">
                        <button
                          type="button"
                          onClick={async () => {
                            try {
                              const res = await fetch("/api/admin/reviews", {
                                method: "PUT",
                                headers: { "Content-Type": "application/json" },
                                body: JSON.stringify({ id: r.id, verified: !r.verified }),
                              });
                              const data = await res.json();
                              if (!res.ok || !data.success) throw new Error(data.error);
                              toast.success(r.verified ? "Review marked unverified" : "Review verified");
                              void fetchReviews();
                            } catch {
                              toast.error("Failed to update review");
                            }
                          }}
                          className={cn(
                            "rounded-full px-2.5 py-0.5 text-[10px] font-bold transition-colors",
                            r.verified
                              ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300"
                              : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                          )}
                        >
                          {r.verified ? "Verified ✓" : "Mark Verified"}
                        </button>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={async () => {
                            if (!confirm("Delete review?")) return;
                            const res = await fetch(`/api/admin/reviews?id=${encodeURIComponent(r.id)}`, { method: "DELETE" });
                            if (res.ok) toast.success("Review deleted");
                            else toast.error("Failed to delete review");
                            void fetchReviews();
                            void fetchStats();
                          }}
                          className="h-7 w-7 text-rose-500"
                          aria-label="Delete review"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              </div>
            </div>
          </div>
        )}
        {/* TAB 6: TOOL REQUESTS */}
        {activeTab === "requests" && (
          <AdminToolRequestsTab onStatsChange={() => void fetchStats()} />
        )}

        {/* TAB 7: NEWSLETTER SUBSCRIBERS */}
        {activeTab === "subscribers" && (
          <AdminSubscribersTab onStatsChange={() => void fetchStats()} />
        )}

        {/* TAB 8: BLOG MANAGEMENT */}
        {activeTab === "blog" && (
          <AdminBlogTab onStatsChange={() => void fetchStats()} />
        )}
      </div>


      {/* Tool Create / Edit Modal */}
      {toolModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900 sm:p-8"
          >
            <button
              onClick={() => {
                setToolModalOpen(false);
                setEditingTool(null);
              }}
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="h-4 w-4" />
            </button>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
              {editingTool ? `Edit "${editingTool.name}"` : "Add New Utility Tool"}
            </h2>
            <p className="text-xs text-slate-500 mb-6">
              {editingTool
                ? "Update tool properties ."
                : "Register a new tool record."}
            </p>

            <form onSubmit={handleSaveTool} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Tool Name *
                </label>
                <Input
                  name="name"
                  required
                  defaultValue={editingTool?.name || ""}
                  placeholder="e.g. Advanced PDF Merger Pro"
                  className="rounded-xl"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Slug / Unique ID *
                  </label>
                  <Input
                    name="slug"
                    required
                    disabled={Boolean(editingTool)}
                    defaultValue={editingTool?.slug || ""}
                    placeholder="e.g. pdf-merger-pro"
                    className="rounded-xl"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Category *
                  </label>
                  <select
                    name="categoryId"
                    required
                    defaultValue={editingTool?.categoryId || "calculators"}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Short Description *
                </label>
                <textarea
                  name="description"
                  required
                  rows={2}
                  defaultValue={editingTool?.description || ""}
                  placeholder="Brief 1-sentence overview for tool card."
                  className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs outline-none focus:border-emerald-500 dark:border-slate-800 dark:bg-slate-900"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Long Detailed Description / Instructions
                </label>
                <textarea
                  name="longDescription"
                  rows={3}
                  defaultValue={editingTool?.longDescription || ""}
                  placeholder="Full description, use cases, and tips."
                  className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs outline-none focus:border-emerald-500 dark:border-slate-800 dark:bg-slate-900"
                />
              </div>

              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    name="popular"
                    defaultChecked={editingTool?.popular || false}
                    className="h-4 w-4 rounded text-emerald-600"
                  />
                  <span className="font-semibold text-slate-800 dark:text-slate-200">Mark as Popular ★</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    name="trending"
                    defaultChecked={editingTool?.trending || false}
                    className="h-4 w-4 rounded text-teal-600"
                  />
                  <span className="font-semibold text-slate-800 dark:text-slate-200">Mark as Trending ⚡</span>
                </label>
              </div>

              <div className="flex items-center justify-end gap-2 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setToolModalOpen(false);
                    setEditingTool(null);
                  }}
                  className="rounded-xl"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl shadow-md"
                >
                  {editingTool ? "Update Tool" : "Save Tool"}
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
