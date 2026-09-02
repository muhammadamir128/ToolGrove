"use client";

import {
  TreePine, Twitter, Facebook, Linkedin, Youtube, Instagram, Github,
  Mail, ArrowUp, Heart, Keyboard,
} from "lucide-react";
import { categories } from "@/lib/tools-data";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";

const footerLinks = {
  Company: ["About Us", "Privacy Policy", "Terms of Service", "Contact Us", "Platform Stats"],
  Resources: ["Blog", "Request a Tool", "FAQ", "Help Center", "API Docs"],
  Tools: ["Popular Tools", "New Tools", "All Categories", "Compare Tools", "Sitemap"],
};

const socialLinks = [
  { icon: Twitter, label: "Twitter", href: "#" },
  { icon: Facebook, label: "Facebook", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
  { icon: Youtube, label: "YouTube", href: "#" },
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Github, label: "GitHub", href: "#" },
];

export function Footer() {
  const { openCategory, goHome, openStats, openBlog, openCompare, openContact, openRequestToolModal, setView } = useStore();

  const handleLinkClick = (link: string) => {
    if (link === "Platform Stats") openStats();
    else if (link === "Blog") openBlog();
    else if (link === "Compare Tools") openCompare();
    else if (link === "Contact Us") openContact();
    else if (link === "Request a Tool") openRequestToolModal();
    else if (link === "Popular Tools") { setView("home"); setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 100); }
    else if (link === "All Categories") { setView("home"); setTimeout(() => document.getElementById("categories-section")?.scrollIntoView({ behavior: "smooth" }), 100); }
  };

  return (
    <footer className="mt-auto border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      {/* Categories quick links */}
      <div className="border-b border-slate-100 dark:border-slate-900">
        <div className="mx-auto w-full max-w-[1720px] px-4 py-8 sm:px-6 lg:px-8 xl:px-12">
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Browse Categories
          </h3>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => openCategory(cat.id)}
                className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-emerald-800 dark:hover:bg-emerald-950/50 dark:hover:text-emerald-400"
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="mx-auto w-full max-w-[1720px] px-4 py-12 sm:px-6 lg:px-8 xl:px-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-2">
            <button onClick={goHome} className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 shadow-lg shadow-emerald-500/30">
                <TreePine className="h-6 w-6 text-white" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                  Tools<span className="text-emerald-600 dark:text-emerald-400">Grove</span>
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  Free Online Utility Tools
                </span>
              </div>
            </button>
            <p className="mt-4 max-w-sm text-sm text-slate-600 dark:text-slate-400">
              Your one-stop destination for 1000+ free online tools. PDF converters,
              calculators, developer utilities, SEO tools and much more. No signup
              required, instant access.
            </p>

            {/* Newsletter */}
            <div className="mt-5">
              <p className="mb-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
                Subscribe to updates
              </p>
              <form
                onSubmit={(e) => e.preventDefault()}
                className="flex max-w-sm items-center gap-2"
              >
                <div className="relative flex-1">
                  <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm outline-none transition-colors focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                </div>
                <Button type="submit" size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                  Subscribe
                </Button>
              </form>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                {title}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(link);
                      }}
                      className="text-sm text-slate-600 transition-colors hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Social + back to top */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-100 pt-6 dark:border-slate-900 sm:flex-row">
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                onClick={(e) => e.preventDefault()}
                aria-label={social.label}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition-all hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-emerald-800 dark:hover:bg-emerald-950/50"
              >
                <social.icon className="h-4 w-4" />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => window.dispatchEvent(new KeyboardEvent("keydown", { key: "?" }))}
              className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400"
              title="Keyboard Shortcuts (press ?)"
            >
              <Keyboard className="h-3.5 w-3.5" />
              Shortcuts
            </button>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Back to top
            </button>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-slate-100 dark:border-slate-900">
        <div className="mx-auto flex w-full max-w-[1720px] flex-col items-center justify-between gap-2 px-4 py-4 text-center text-xs text-slate-500 dark:text-slate-400 sm:flex-row sm:px-6 lg:px-8 xl:px-12 sm:text-left">
          <p>
            © {new Date().getFullYear()} ToolsGrove. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5">
            Made with <Heart className="h-3 w-3 fill-rose-500 text-rose-500" /> for everyone who loves free tools
          </p>
        </div>
      </div>
    </footer>
  );
}
