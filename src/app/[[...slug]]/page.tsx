import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { blogArticles } from "@/lib/blog-data";
import { PAGES, parsePath } from "@/lib/routes";
import { pageMeta, routePath } from "@/lib/seo";
import { SITE_NAME } from "@/lib/site";
import { allTools, categories } from "@/lib/tools-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    { slug: [] },
    ...PAGES.map((page) => ({ slug: [page] })),
    ...categories.map((cat) => ({ slug: ["category", cat.id] })),
    ...allTools.map((tool) => ({ slug: ["tools", tool.id] })),
    ...blogArticles.map((article) => ({ slug: ["blog", article.id] })),
  ];
}

interface PageProps {
  params: Promise<{ slug?: string[] }>;
}

async function getRoute(params: PageProps["params"]) {
  const { slug = [] } = await params;
  return parsePath(`/${slug.join("/")}`);
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const route = await getRoute(params);
  if (!route) return {};

  const { title, description } = pageMeta(route);
  const path = routePath(route);
  const isPrivate = [
    "admin",
    "search",
    "favorites",
    "recent",
    "login",
    "register",
    "logout",
    "forgot-password",
    "reset-password",
    "account",
  ].includes(route.view);

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: SITE_NAME, type: "website" },
    twitter: { card: "summary_large_image", title, description },
    ...(isPrivate && { robots: { index: false } }),
  };
}

export default async function Page({ params }: PageProps) {
  if (!(await getRoute(params))) notFound();
  return <AppShell />;
}
