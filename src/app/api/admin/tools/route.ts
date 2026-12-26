import { NextResponse } from "next/server";
import { requireAdmin, serverError } from "@/lib/api";
import { db } from "@/lib/db";

export async function GET(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const { searchParams } = new URL(req.url);
    const page = Math.max(parseInt(searchParams.get("page") || "1", 10) || 1, 1);
    const limit = Math.min(Math.max(parseInt(searchParams.get("limit") || "20", 10) || 20, 1), 100);
    const search = searchParams.get("search") || "";
    const categoryId = searchParams.get("category") || "";

    const where: any = {};
    if (categoryId && categoryId !== "all") {
      where.categoryId = categoryId;
    }
    if (search.trim()) {
      where.OR = [
        { name: { contains: search.trim(), mode: "insensitive" } },
        { description: { contains: search.trim(), mode: "insensitive" } },
        { slug: { contains: search.trim(), mode: "insensitive" } },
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
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error: unknown) {
    return serverError("admin/tools", error, "Failed to fetch tools.");
  }
}

export async function POST(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const body = await req.json();
    const { id, name, slug, description, longDescription, categoryId, tags, popular, trending } = body;

    if (!name || !categoryId || !description) {
      return NextResponse.json(
        { success: false, error: "Name, category, and description are required." },
        { status: 400 }
      );
    }

    const toolSlug = slug || name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    const toolId = id || toolSlug;

    // Check existing
    const existing = await db.tool.findUnique({ where: { id: toolId } });
    if (existing) {
      return NextResponse.json(
        { success: false, error: "A tool with this ID/slug already exists." },
        { status: 409 }
      );
    }

    const newTool = await db.tool.create({
      data: {
        id: toolId,
        slug: toolSlug,
        name,
        description,
        longDescription: longDescription || description,
        categoryId,
        tags: Array.isArray(tags) ? tags : [],
        popular: Boolean(popular),
        trending: Boolean(trending),
        rating: 0,
      },
      include: { category: true },
    });

    return NextResponse.json({
      success: true,
      message: "Tool added successfully!",
      tool: newTool,
    });
  } catch (error: unknown) {
    return serverError("admin/tools", error, "Failed to create tool.");
  }
}

export async function PUT(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const body = await req.json();
    const { id, name, description, longDescription, categoryId, tags, popular, trending, rating } = body;

    if (!id) {
      return NextResponse.json({ success: false, error: "Tool ID is required." }, { status: 400 });
    }

    const updated = await db.tool.update({
      where: { id },
      data: {
        ...(name ? { name } : {}),
        ...(description ? { description } : {}),
        ...(longDescription !== undefined ? { longDescription } : {}),
        ...(categoryId ? { categoryId } : {}),
        ...(tags ? { tags } : {}),
        ...(popular !== undefined ? { popular: Boolean(popular) } : {}),
        ...(trending !== undefined ? { trending: Boolean(trending) } : {}),
        ...(rating !== undefined ? { rating: parseFloat(rating) } : {}),
      },
      include: { category: true },
    });

    return NextResponse.json({
      success: true,
      message: "Tool updated successfully!",
      tool: updated,
    });
  } catch (error: unknown) {
    return serverError("admin/tools", error, "Failed to update tool.");
  }
}

export async function DELETE(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ success: false, error: "Tool ID is required." }, { status: 400 });
    }

    await db.tool.delete({
      where: { id },
    });

    return NextResponse.json({
      success: true,
      message: "Tool deleted successfully.",
    });
  } catch (error: unknown) {
    return serverError("admin/tools", error, "Failed to delete tool.");
  }
}
