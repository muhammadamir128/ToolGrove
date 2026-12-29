"use client";

import { useEffect, useRef } from "react";
import { useStore } from "@/lib/store";
import { useTheme } from "next-themes";

export function KeyboardNav() {
  const {
    goHome, openFavorites, openRecent, openStats, openBlog, openCompare,
  } = useStore();
  const { setTheme, resolvedTheme } = useTheme();
  const lastKeyRef = useRef<string>("");
  const lastKeyTimeRef = useRef<number>(0);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      // Don't trigger when typing in inputs
      const target = e.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT" ||
        target.isContentEditable
      ) {
        return;
      }
      // Don't trigger with modifiers (except for our specific shortcuts)
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const now = Date.now();
      const key = e.key.toLowerCase();
      const isGPressed = lastKeyRef.current === "g" && now - lastKeyTimeRef.current < 800;

      // Two-key sequences (G + letter)
      if (isGPressed) {
        if (key === "h") { e.preventDefault(); goHome(); }
        else if (key === "f") { e.preventDefault(); openFavorites(); }
        else if (key === "r") { e.preventDefault(); openRecent(); }
        else if (key === "s") { e.preventDefault(); openStats(); }
        else if (key === "b") { e.preventDefault(); openBlog(); }
        else if (key === "c") { e.preventDefault(); openCompare(); }
        lastKeyRef.current = "";
        return;
      }

      // Single key shortcuts
      if (key === "g") {
        lastKeyRef.current = "g";
        lastKeyTimeRef.current = now;
        return;
      }

      if (key === "t") {
        e.preventDefault();
        setTheme(resolvedTheme === "dark" ? "light" : "dark");
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [goHome, openFavorites, openRecent, openStats, openBlog, openCompare, setTheme, resolvedTheme]);

  return null;
}
