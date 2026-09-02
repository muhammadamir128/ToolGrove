import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const categoryId = searchParams.get("category");
    const popular = searchParams.get("popular");
    const search = searchParams.get("search");
    const limit = parseInt(searchParams.get("limit") || "100", 10);

    const where: any = {};
    if (categoryId) {
      where.categoryId = categoryId;
    }
    if (popular === "true") {
      where.popular = true;
    }
    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
      ];
    }

    const tools = await db.tool.findMany({
      where,
      include: {
        category: true,
        reviews: {
          take: 3,
          orderBy: { createdAt: "desc" },
        },
      },
      take: limit,
      orderBy: { viewsCount: "desc" },
    });

    const total = await db.tool.count({ where });

    return NextResponse.json({
      success: true,
      source: "Neon PostgreSQL Cloud",
      total,
      count: tools.length,
      tools,
    });
  } catch (error: unknown) {
    console.error("Error fetching tools from Neon:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to fetch tools" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, description, categoryId, iconName, tags, popular } = body;

    if (!name || !categoryId) {
      return NextResponse.json({ error: "Name and Category ID are required" }, { status: 400 });
    }

    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const id = `${categoryId}-${slug}-${Date.now().toString().slice(-4)}`;

    const newTool = await db.tool.create({
      data: {
        id,
        name,
        slug,
        description: description || `${name} - utility tool`,
        categoryId,
        iconName: iconName || "Wrench",
        tags: tags || [categoryId, "custom"],
        popular: !!popular,
        viewsCount: 1,
        usesCount: 0,
        rating: 5.0,
        reviewsCount: 0,
      },
    });

    await db.neonSyncLog.create({
      data: {
        event: "TOOL_CREATED",
        status: "SUCCESS",
        details: `Created new tool '${name}' in category '${categoryId}'`,
        recordCount: 1,
      },
    });

    return NextResponse.json({ success: true, tool: newTool });
  } catch (error: unknown) {
    console.error("Error creating tool in Neon:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to create tool" },
      { status: 500 }
    );
  }
}
