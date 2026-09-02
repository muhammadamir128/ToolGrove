import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = parseInt(searchParams.get("limit") || "20", 10);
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
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : "Failed to fetch tools" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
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
        rating: 4.9,
      },
      include: { category: true },
    });

    return NextResponse.json({
      success: true,
      message: "Tool added successfully to Neon Database!",
      tool: newTool,
    });
  } catch (error: unknown) {
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : "Failed to create tool" },
      { status: 500 }
    );
  }
}

export async function PUT(req: Request) {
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
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : "Failed to update tool" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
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
      message: "Tool deleted successfully from Neon Database.",
    });
  } catch (error: unknown) {
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : "Failed to delete tool" },
      { status: 500 }
    );
  }
}
