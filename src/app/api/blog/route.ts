import { NextResponse } from "next/server";
import { blogArticles, type BlogArticle } from "@/lib/blog-data";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

const AUTHOR_COLORS = [
  "from-emerald-500 to-teal-500",
  "from-rose-500 to-pink-500",
  "from-amber-500 to-orange-500",
  "from-sky-500 to-blue-500",
  "from-violet-500 to-purple-500",
  "from-cyan-500 to-teal-500",
];

function formatPost(post: {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  readTime: string;
  category: string;
  tags: string[];
  publishedAt: Date;
}): BlogArticle {
  const staticMatch = blogArticles.find((a) => a.id === post.slug || a.id === post.id);
  const initials = post.author
    .split(/\s+/)
    .map((p) => p[0] ?? "")
    .join("")
    .slice(0, 2)
    .toUpperCase() || "TG";
  const parsedRead = parseInt(post.readTime, 10);
  const colorIdx = post.slug.length % AUTHOR_COLORS.length;

  return {
    id: post.slug || post.id,
    title: post.title,
    excerpt: post.excerpt,
    content: post.content,
    category: post.category,
    author: post.author,
    authorAvatar: staticMatch?.authorAvatar ?? initials,
    authorColor: staticMatch?.authorColor ?? AUTHOR_COLORS[colorIdx],
    date: post.publishedAt.toISOString().slice(0, 10),
    readTime: Number.isFinite(parsedRead) && parsedRead > 0 ? parsedRead : 5,
    tags: post.tags.length ? post.tags : ["Guide"],
    featured: staticMatch?.featured ?? false,
  };
}

export async function GET() {
  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ success: true, source: "static", articles: blogArticles });
  }

  try {
    const posts = await db.blogPost.findMany({
      orderBy: { publishedAt: "desc" },
      take: 100,
    });
    if (!posts.length) {
      return NextResponse.json({ success: true, source: "static", articles: blogArticles });
    }
    return NextResponse.json({
      success: true,
      source: "database",
      articles: posts.map(formatPost),
    });
  } catch (err) {
    console.error("[api] blog:get:", err);
    return NextResponse.json({ success: true, source: "static", articles: blogArticles });
  }
}
