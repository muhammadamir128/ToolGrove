"use client";

import { motion } from "framer-motion";
import {
  ArrowLeft, Star, Eye, Clock, Heart, Calendar, Share2,
  Bookmark, ChevronRight, Calculator, FileText, Repeat, Type,
  Globe, Code2, DollarSign, HeartPulse, GraduationCap, Sparkles,
  Clock as ClockIcon, Image as ImageIcon, ShieldCheck, BarChart3,
  Wrench, Home as HomeIcon, Lightbulb,
} from "lucide-react";
import { useStore } from "@/lib/store";
import {
  getToolById, getCategoryById, getToolsByCategory, getPopularTools,
} from "@/lib/tools-data";
import { ToolCard } from "./ToolCard";
import { getLazyToolComponent } from "./implementations";
import { Reviews } from "./Reviews";
import { RecentlyViewed } from "./RecentlyViewed";
import { SocialShare } from "./SocialShare";
import { ToolExportBar } from "./ToolExportBar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Calculator, FileText, Repeat, Type, Globe, Code2, DollarSign,
  HeartPulse, GraduationCap, Sparkles, Clock: ClockIcon, Image: ImageIcon,
  ShieldCheck, BarChart3, Wrench,
};

export function ToolRunner() {
  const { activeToolId, goHome, openCategory, toggleFavorite, favorites } = useStore();

  const tool = activeToolId ? getToolById(activeToolId) : null;

  if (!tool) return null;

  const category = getCategoryById(tool.categoryId);
  const Icon = iconMap[tool.iconName] || Wrench;
  const isFav = favorites.includes(tool.id);
  const related = getToolsByCategory(tool.categoryId)
    .filter((t) => t.id !== tool.id)
    .slice(0, 4);
  const popular = getPopularTools().filter((t) => t.id !== tool.id).slice(0, 4);

  const ToolComponent = tool.toolType
    ? getLazyToolComponent(tool.toolType)
    : null;

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      toast.success("Link copied to clipboard!");
    }
  };

  return (
    <div className="min-h-[60vh] bg-gradient-to-b from-emerald-50/30 to-white dark:from-emerald-950/10 dark:to-slate-950">
      {/* Breadcrumb */}
      <div className="border-b border-slate-200 bg-white/80 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/80">
        <div className="mx-auto w-full max-w-[1720px] px-4 py-3 sm:px-6 lg:px-8 xl:px-12">
          <div className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
            <button onClick={goHome} className="flex items-center gap-1 hover:text-emerald-600 dark:hover:text-emerald-400">
              <HomeIcon className="h-3.5 w-3.5" />
              Home
            </button>
            <ChevronRight className="h-3.5 w-3.5" />
            {category && (
              <button
                onClick={() => openCategory(category.id)}
                className="hover:text-emerald-600 dark:hover:text-emerald-400"
              >
                {category.name}
              </button>
            )}
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="truncate font-medium text-slate-700 dark:text-slate-300">
              {tool.name}
            </span>
          </div>
        </div>
      </div>

      {/* Tool header */}
      <div className="relative overflow-hidden border-b border-slate-200 dark:border-slate-800">
        <div className={cn("absolute inset-0 bg-gradient-to-br opacity-5", category?.color)} />
        <div className="absolute inset-0 bg-grid-pattern-sm opacity-40" />
        <div className="relative mx-auto w-full max-w-[1720px] px-4 py-8 sm:px-6 lg:px-8 xl:px-12">
          <button
            onClick={() => category && openCategory(category.id)}
            className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-emerald-600 dark:text-slate-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to {category?.name}
          </button>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              <motion.div
                initial={{ scale: 0, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                className={cn(
                  "flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg",
                  category?.color
                )}
              >
                <Icon className="h-7 w-7" />
              </motion.div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                  {tool.name}
                </h1>
                <p className="mt-1 max-w-2xl text-slate-600 dark:text-slate-400">
                  {tool.description}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    {tool.rating.toFixed(1)} rating
                  </span>
                  <span>·</span>
                  <span className="flex items-center gap-1">
                    <Eye className="h-3.5 w-3.5" />
                    {tool.views.toLocaleString()} views
                  </span>
                  <span>·</span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    Updated recently
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant={isFav ? "default" : "outline"}
                size="sm"
                onClick={() => toggleFavorite(tool.id)}
                className="gap-1.5"
              >
                <Heart className={cn("h-4 w-4", isFav && "fill-rose-500 text-rose-500")} />
                {isFav ? "Saved" : "Save"}
              </Button>
              <SocialShare toolName={tool.name} toolDescription={tool.description} />
            </div>
          </div>
        </div>
      </div>

      {/* Tool content */}
      <div className="mx-auto w-full max-w-[1720px] px-4 py-8 sm:px-6 lg:px-8 xl:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Main tool area */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900 sm:p-6"
            >
              <div id="tool-runner-content">
                {ToolComponent ? (
                  <ToolComponent />
                ) : (
                  <ComingSoon toolName={tool.name} />
                )}
              </div>

              {/* Export and Action toolbar */}
              <ToolExportBar toolName={tool.name} />
            </motion.div>

            {/* Help / How to use */}
            <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5 dark:border-emerald-900 dark:bg-emerald-950/20">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600 dark:bg-emerald-900/50 dark:text-emerald-400">
                  <Lightbulb className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white">
                    How to use {tool.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    Simply enter your data in the input fields above and the tool will
                    process it instantly in your browser. All calculations are done
                    locally — your data never leaves your device. Use the copy button
                    to copy results to your clipboard.
                  </p>
                </div>
              </div>
            </div>

            {/* Reviews & Ratings */}
            <Reviews toolId={tool.id} toolName={tool.name} baseRating={tool.rating} />

            {/* Recently Viewed carousel */}
            <RecentlyViewed currentToolId={tool.id} />
          </div>

          {/* Sidebar - related tools */}
          <div className="space-y-6">
            <div>
              <h3 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <ChevronRight className="h-4 w-4" />
                Related Tools
              </h3>
              <div className="space-y-3">
                {related.map((t) => (
                  <MiniToolCard key={t.id} toolId={t.id} name={t.name} desc={t.description} />
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <ChevronRight className="h-4 w-4" />
                Popular Tools
              </h3>
              <div className="space-y-3">
                {popular.map((t) => (
                  <MiniToolCard key={t.id} toolId={t.id} name={t.name} desc={t.description} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Related tools grid */}
        {related.length > 0 && (
          <div className="mt-12">
            <h2 className="mb-4 text-lg font-bold text-slate-900 dark:text-white">
              More in {category?.name}
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((t, idx) => (
                <ToolCard key={t.id} tool={t} index={idx} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function MiniToolCard({ toolId, name, desc }: { toolId: string; name: string; desc: string }) {
  const { openTool } = useStore();
  return (
    <button
      onClick={() => openTool(toolId)}
      className="group flex w-full items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 text-left transition-all hover:border-emerald-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600 transition-transform group-hover:scale-110 dark:bg-emerald-950/50 dark:text-emerald-400">
        <Bookmark className="h-4 w-4" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">{name}</p>
        <p className="truncate text-xs text-slate-500 dark:text-slate-400">{desc}</p>
      </div>
      <ChevronRight className="h-4 w-4 flex-shrink-0 text-slate-300 transition-transform group-hover:translate-x-1 group-hover:text-emerald-500" />
    </button>
  );
}

function ComingSoon({ toolName }: { toolName: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="relative mb-6">
        <div className="absolute inset-0 animate-pulse-ring rounded-full" />
        <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 shadow-xl">
          <Wrench className="h-10 w-10 text-white" />
        </div>
      </div>
      <h3 className="text-xl font-bold text-slate-900 dark:text-white">
        {toolName}
      </h3>
      <p className="mt-2 max-w-md text-sm text-slate-600 dark:text-slate-400">
        This tool is being prepared and will be available soon. In the meantime,
        explore our other fully functional tools.
      </p>
      <div className="mt-6 flex items-center gap-2 rounded-full bg-amber-50 px-4 py-2 text-sm text-amber-700 dark:bg-amber-950/30 dark:text-amber-400">
        <Clock className="h-4 w-4" />
        Coming Soon
      </div>
    </div>
  );
}

function formatNum(n: number): string {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
  if (n >= 1000) return (n / 1000).toFixed(1) + "K";
  return n.toString();
}
