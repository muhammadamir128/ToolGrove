"use client";

import { usePathname } from "next/navigation";
import { parsePath, type Route } from "@/lib/routes";

export function useRoute(): Route {
  return parsePath(usePathname()) ?? { view: "home", categoryId: null, toolId: null, blogSlug: null };
}
