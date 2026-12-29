"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Share2, Twitter, Facebook, Linkedin, Link2, Mail, Check,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface SocialShareProps {
  toolName: string;
  toolDescription: string;
}

export function SocialShare({ toolName, toolDescription }: SocialShareProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const shareUrl = typeof window !== "undefined" ? window.location.href : "";
  const shareText = `Check out ${toolName} on ToolsGrove — ${toolDescription}`;
  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedText = encodeURIComponent(shareText);

  const shareOptions = [
    {
      name: "Twitter",
      icon: Twitter,
      color: "from-sky-400 to-blue-500",
      href: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
    },
    {
      name: "Facebook",
      icon: Facebook,
      color: "from-blue-500 to-blue-700",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      color: "from-blue-600 to-blue-800",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    },
    {
      name: "Email",
      icon: Mail,
      color: "from-emerald-500 to-teal-500",
      href: `mailto:?subject=${encodeURIComponent(toolName)}&body=${encodedText}`,
    },
  ];

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    toast.success("Link copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = (e: React.MouseEvent, href: string, name: string) => {
    e.preventDefault();
    window.open(href, "_blank", "width=600,height=400,scrollbars=yes");
    toast.success(`Sharing to ${name}...`);
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 shadow-xs transition-all hover:border-emerald-300 hover:bg-emerald-50/50 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-white/[0.2] dark:hover:bg-white/[0.08]"
      >
        <Share2 className="h-4 w-4 text-slate-500 dark:text-slate-400" />
        <span>Share Tool</span>
      </button>

      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <div
              className="fixed inset-0 z-40"
              onClick={() => setOpen(false)}
            />
            {/* Dropdown */}
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 top-full z-50 mt-2 w-64 overflow-hidden rounded-2xl border border-slate-200 bg-white/95 shadow-2xl backdrop-blur-xl dark:border-white/[0.1] dark:bg-[#0d1921]/95"
            >
              <div className="border-b border-slate-100 px-4 py-2.5 dark:border-white/[0.08]">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Share this tool</p>
              </div>
              <div className="p-2">
                {shareOptions.map((option) => (
                  <a
                    key={option.name}
                    href={option.href}
                    onClick={(e) => handleShare(e, option.href, option.name)}
                    className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <div className={cn("flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br text-white", option.color)}>
                      <option.icon className="h-4 w-4" />
                    </div>
                    {option.name}
                  </a>
                ))}
                <div className="my-1.5 border-t border-slate-100 dark:border-slate-800" />
                <button
                  onClick={handleCopyLink}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <div className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-lg text-white",
                    copied ? "bg-emerald-500" : "bg-gradient-to-br from-slate-500 to-slate-600"
                  )}>
                    {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
                  </div>
                  {copied ? "Copied!" : "Copy link"}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
