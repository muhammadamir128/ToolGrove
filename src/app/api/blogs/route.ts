import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const limit = parseInt(searchParams.get("limit") || "20", 10);

    const where: any = {};
    if (category) {
      where.category = category;
    }

    const blogs = await db.blogPost.findMany({
      where,
      orderBy: { publishedAt: "desc" },
      take: limit,
    });

    return NextResponse.json({
      success: true,
      source: "Neon PostgreSQL Cloud",
      count: blogs.length,
      blogs,
    });
  } catch (error: unknown) {
    console.error("Error fetching blogs from Neon:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to fetch blogs" },
      { status: 500 }
    );
  }
}
