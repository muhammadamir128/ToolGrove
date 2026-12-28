import { categoryPath, toolPath, type Route } from "@/lib/routes";
import { SITE_NAME } from "@/lib/site";
import { getCategoryById, getToolById, totalToolCount } from "@/lib/tools-data";

export const DEFAULT_TITLE = `${SITE_NAME} - ${totalToolCount} Free Online Tools`;
export const DEFAULT_DESCRIPTION =
  "Free online tools for PDF, calculators, finance, text, SEO, developer tasks and more. No signup required.";

export function routePath({ view, categoryId, toolId }: Route): string {
  if (view === "home") return "/";
  if (view === "tool" && toolId) return toolPath(toolId);
  if (view === "category" && categoryId) return categoryPath(categoryId);
  return `/${view}`;
}

/** Title and description for a view, shared by server metadata and client navigation. */
export function pageMeta({ view, categoryId, toolId }: Route): { title: string; description: string } {
  const page = (title: string, description: string) => ({ title: `${title} | ${SITE_NAME}`, description });

  switch (view) {
    case "tool": {
      const tool = toolId ? getToolById(toolId) : undefined;
      if (!tool) break;
      return page(`${tool.name} - Free Online Tool`, `${tool.description}. Free, no signup required.`);
    }
    case "category": {
      const category = categoryId ? getCategoryById(categoryId) : undefined;
      if (!category) break;
      return page(`${category.name} - Free Online Tools`, `${category.description}. Free, no signup required.`);
    }
    case "search":
      return page("Search Tools", `Search ${totalToolCount} free online tools.`);
    case "favorites":
      return page("Your Favorites", "Your saved tools.");
    case "recent":
      return page("Recently Used Tools", "The tools you opened recently.");
    case "stats":
      return page("Statistics", "What is in the catalogue and how you use it.");
    case "blog":
      return page("Blog - Guides & Tutorials", "Guides, tutorials and tips to get the most from our tools.");
    case "compare":
      return page("Compare Tools", "Compare tools side by side.");
    case "contact":
      return page("Contact Us", "Send us a question, a bug report or a tool request.");
    case "admin":
      return page("Admin", "Administrator dashboard.");
    case "login":
      return page("Sign In", "Sign in to keep your favorite tools on every device.");
    case "register":
      return page("Create Account", "Create a free account and save your favorite tools.");
    case "logout":
      return page("Sign Out", "End your session on this device.");
    case "account":
      return page("Your Account", "Your profile, saved tools and recent activity.");
  }
  return { title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION };
}
