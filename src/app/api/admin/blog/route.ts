import { NextResponse } from "next/server";
import { z } from "zod";
import { fail, isPrismaError, parseBody, requireAdmin, serverError, textSchema } from "@/lib/api";
import { db } from "@/lib/db";

const slugSchema = z
  .string()
  .trim()
  .toLowerCase()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must use lowercase letters, numbers, and hyphens.")
  .max(140);

const createSchema = z.object({
  slug: slugSchema.optional(),
  title: textSchema(180),
  excerpt: textSchema(500),
  content: textSchema(50000, 10),
  author: textSchema(80),
  readTime: z.string().trim().max(40).optional(),
  category: textSchema(60),
  tags: z.array(z.string().trim().max(40)).max(12).optional(),
});

const updateSchema = z.object({
  id: textSchema(140),
  title: textSchema(180).optional(),
  excerpt: textSchema(500).optional(),
  content: textSchema(50000, 10).optional(),
  author: textSchema(80).optional(),
  readTime: z.string().trim().max(40).optional(),
  category: textSchema(60).optional(),
  tags: z.array(z.string().trim().max(40)).max(12).optional(),
});

export async function GET() {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const posts = await db.blogPost.findMany({
      orderBy: { publishedAt: "desc" },
      take: 200,
    });
    return NextResponse.json({ success: true, posts });
  } catch (err) {
    return serverError("admin/blog:get", err, "Failed to load blog posts.");
  }
}

export async function POST(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  const { data, error } = await parseBody(req, createSchema);
  if (error) return error;

  const slug =
    data.slug ||
    data.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 120);

  if (!slug) return fail("Provide a valid title or slug.");

  try {
    const post = await db.blogPost.create({
      data: {
        id: slug,
        slug,
        title: data.title,
        excerpt: data.excerpt,
        content: data.content,
        author: data.author,
        readTime: data.readTime || "5 min read",
        category: data.category,
        tags: data.tags ?? [],
      },
    });
    return NextResponse.json({ success: true, post, message: "Article published!" });
  } catch (err) {
    if (isPrismaError(err, "P2002")) return fail("An article with this slug already exists.", 409);
    return serverError("admin/blog:post", err, "Failed to create blog post.");
  }
}

export async function PUT(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  const { data, error } = await parseBody(req, updateSchema);
  if (error) return error;

  try {
    const post = await db.blogPost.update({
      where: { id: data.id },
      data: {
        ...(data.title !== undefined ? { title: data.title } : {}),
        ...(data.excerpt !== undefined ? { excerpt: data.excerpt } : {}),
        ...(data.content !== undefined ? { content: data.content } : {}),
        ...(data.author !== undefined ? { author: data.author } : {}),
        ...(data.readTime !== undefined ? { readTime: data.readTime } : {}),
        ...(data.category !== undefined ? { category: data.category } : {}),
        ...(data.tags !== undefined ? { tags: data.tags } : {}),
      },
    });
    return NextResponse.json({ success: true, post, message: "Article updated!" });
  } catch (err) {
    if (isPrismaError(err, "P2025")) return fail("Article not found.", 404);
    return serverError("admin/blog:put", err, "Failed to update blog post.");
  }
}

export async function DELETE(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  const id = new URL(req.url).searchParams.get("id")?.trim();
  if (!id) return fail("Article ID is required.");

  try {
    await db.blogPost.delete({ where: { id } });
    return NextResponse.json({ success: true, message: "Article deleted." });
  } catch (err) {
    if (isPrismaError(err, "P2025")) return fail("Article not found.", 404);
    return serverError("admin/blog:delete", err, "Failed to delete article.");
  }
}
