import { getCategoryById, getToolById } from "@/lib/tools-data";

export const PAGES = [
  "search", "favorites", "recent", "stats", "blog", "compare", "contact", "admin",
  "login", "register", "logout", "account",
] as const;

export type View = "home" | "category" | "tool" | (typeof PAGES)[number];

export interface Route {
  view: View;
  categoryId: string | null;
  toolId: string | null;
}

const route = (view: View, categoryId: string | null = null, toolId: string | null = null): Route => ({
  view,
  categoryId,
  toolId,
});

/** Maps a pathname to what should be on screen; null means there is no such page. */
export function parsePath(pathname: string): Route | null {
  const [first, second, ...rest] = pathname.split("/").filter(Boolean);
  if (!first) return route("home");
  if (rest.length) return null;
  if (first === "tools") return second && getToolById(second) ? route("tool", null, second) : null;
  if (first === "category") return second && getCategoryById(second) ? route("category", second) : null;
  if (!second && (PAGES as readonly string[]).includes(first)) return route(first as View);
  return null;
}

/** These take over the whole screen, without the site header and footer. */
export const isAuthScreen = (view: View) => view === "login" || view === "register" || view === "logout";

/**
 * Checks a `?next=` value before sending someone there: only real pages of this site,
 * and never back to a sign-in screen.
 */
export function returnPath(next: string | null): string | null {
  if (!next?.startsWith("/") || next.startsWith("//")) return null;
  const target = parsePath(next.split(/[?#]/)[0]);
  return target && !isAuthScreen(target.view) ? next : null;
}

export const toolPath = (toolId: string) => `/tools/${toolId}`;
export const categoryPath = (categoryId: string) => `/category/${categoryId}`;

/** Every view lives in one page component, so moving between them only needs a history entry. */
export function navigate(path: string, { replace = false } = {}) {
  if (typeof window === "undefined") return;
  if (window.location.pathname + window.location.search !== path) {
    window.history[replace ? "replaceState" : "pushState"](null, "", path);
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/** Scrolls to a section that may still be mounting after a view change. */
export function scrollToSection(id: string, tries = 20) {
  const element = document.getElementById(id);
  if (element) element.scrollIntoView({ behavior: "smooth" });
  else if (tries > 0) setTimeout(() => scrollToSection(id, tries - 1), 50);
}
