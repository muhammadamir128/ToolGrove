import { NextResponse } from "next/server";
import type { Prisma } from "@prisma/client";
import { z } from "zod";
import { fail, isPrismaError, parseBody, requireAdmin, serverError, textSchema } from "@/lib/api";
import { db } from "@/lib/db";

const slugSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(1, "Slug is required.")
  .max(120)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers, and hyphens only.");

const createSchema = z.object({
  id: slugSchema.optional(),
  slug: slugSchema.optional(),
  name: textSchema(120),
  description: textSchema(500),
  longDescription: z.string().trim().max(5000).optional(),
  categoryId: textSchema(80),
  tags: z.array(z.string().trim().max(60)).max(20).optional(),
  popular: z.boolean().optional(),
  trending: z.boolean().optional(),
});

const updateSchema = z.object({
  id: textSchema(120),
  name: textSchema(120).optional(),
  description: textSchema(500).optional(),
  longDescription: z.string().trim().max(5000).optional(),
  categoryId: textSchema(80).optional(),
  tags: z.array(z.string().trim().max(60)).max(20).optional(),
  popular: z.boolean().optional(),
  trending: z.boolean().optional(),
  rating: z.number().min(0).max(5).optional(),
});

export async function GET(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const { searchParams } = new URL(req.url);
    const page = Math.max(parseInt(searchParams.get("page") || "1", 10) || 1, 1);
    const limit = Math.min(Math.max(parseInt(searchParams.get("limit") || "20", 10) || 20, 1), 100);
    const search = searchParams.get("search") || "";
    const categoryId = searchParams.get("category") || "";

    const where: Prisma.ToolWhereInput = {};
    if (categoryId && categoryId !== "all") {
      where.categoryId = categoryId;
    }
    if (search.trim()) {
      const q = search.trim();
      where.OR = [
        { name: { contains: q, mode: "insensitive" } },
        { description: { contains: q, mode: "insensitive" } },
        { slug: { contains: q, mode: "insensitive" } },
      ];
    }

    const [tools, total] = await Promise.all([
      db.tool.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { updatedAt: "desc" },
        include: { category: true },
      }),
      db.tool.count({ where }),
    ]);

    return NextResponse.json({
      success: true,
      tools,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.max(Math.ceil(total / limit), 1),
      },
    });
  } catch (error: unknown) {
    return serverError("admin/tools", error, "Failed to fetch tools.");
  }
}

export async function POST(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  const { data, error } = await parseBody(req, createSchema);
  if (error) return error;

  const derivedSlug = data.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  const toolSlug = data.slug || derivedSlug;
  const toolId = data.id || toolSlug;

  if (!toolSlug) return fail("Provide a valid slug or tool name.");

  try {
    const category = await db.category.findUnique({ where: { id: data.categoryId }, select: { id: true } });
    if (!category) return fail("Selected category does not exist.", 400);

    const newTool = await db.tool.create({
      data: {
        id: toolId,
        slug: toolSlug,
        name: data.name,
        description: data.description,
        longDescription: data.longDescription || data.description,
        categoryId: data.categoryId,
        tags: data.tags ?? [],
        popular: Boolean(data.popular),
        trending: Boolean(data.trending),
        rating: 0,
      },
      include: { category: true },
    });

    return NextResponse.json({
      success: true,
      message: "Tool added successfully!",
      tool: newTool,
    });
  } catch (err: unknown) {
    if (isPrismaError(err, "P2002")) return fail("A tool with this ID/slug already exists.", 409);
    if (isPrismaError(err, "P2003")) return fail("Selected category does not exist.", 400);
    return serverError("admin/tools", err, "Failed to create tool.");
  }
}

export async function PUT(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  const { data, error } = await parseBody(req, updateSchema);
  if (error) return error;

  try {
    if (data.categoryId) {
      const category = await db.category.findUnique({ where: { id: data.categoryId }, select: { id: true } });
      if (!category) return fail("Selected category does not exist.", 400);
    }

    const updated = await db.tool.update({
      where: { id: data.id },
      data: {
        ...(data.name !== undefined ? { name: data.name } : {}),
        ...(data.description !== undefined ? { description: data.description } : {}),
        ...(data.longDescription !== undefined ? { longDescription: data.longDescription } : {}),
        ...(data.categoryId !== undefined ? { categoryId: data.categoryId } : {}),
        ...(data.tags !== undefined ? { tags: data.tags } : {}),
        ...(data.popular !== undefined ? { popular: data.popular } : {}),
        ...(data.trending !== undefined ? { trending: data.trending } : {}),
        ...(data.rating !== undefined ? { rating: Number(data.rating.toFixed(1)) } : {}),
      },
      include: { category: true },
    });

    return NextResponse.json({
      success: true,
      message: "Tool updated successfully!",
      tool: updated,
    });
  } catch (err: unknown) {
    if (isPrismaError(err, "P2025")) return fail("Tool not found.", 404);
    if (isPrismaError(err, "P2003")) return fail("Selected category does not exist.", 400);
    return serverError("admin/tools", err, "Failed to update tool.");
  }
}

export async function DELETE(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  const id = new URL(req.url).searchParams.get("id")?.trim();
  if (!id) return fail("Tool ID is required.");

  try {
    await db.tool.delete({
      where: { id },
    });

    return NextResponse.json({
      success: true,
      message: "Tool deleted successfully.",
    });
  } catch (err: unknown) {
    if (isPrismaError(err, "P2025")) return fail("Tool not found.", 404);
    return serverError("admin/tools", err, "Failed to delete tool.");
  }
}
