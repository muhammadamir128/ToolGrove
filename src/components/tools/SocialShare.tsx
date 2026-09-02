"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Share2, Twitter, Facebook, Linkedin, Link2, Mail, Check, X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface SocialShareProps {
  toolName: string;
  toolDescription: string;
}

export function SocialShare({ toolName, toolDescription }: SocialShareProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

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
      <Button
        variant="outline"
        size="sm"
        onClick={() => setOpen(!open)}
        className="gap-1.5"
      >
        <Share2 className="h-4 w-4" />
        Share
      </Button>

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
              className="absolute right-0 top-full z-50 mt-2 w-64 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"
            >
              <div className="border-b border-slate-100 px-4 py-2.5 dark:border-slate-800">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">Share this tool</p>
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
