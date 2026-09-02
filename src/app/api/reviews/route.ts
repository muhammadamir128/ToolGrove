import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const toolId = searchParams.get("toolId");

    const where: any = {};
    if (toolId) {
      where.toolId = toolId;
    }

    const reviews = await db.review.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take: 50,
      include: {
        tool: {
          select: { name: true, categoryId: true },
        },
      },
    });

    return NextResponse.json({
      success: true,
      source: "Neon PostgreSQL Cloud",
      count: reviews.length,
      reviews,
    });
  } catch (error: unknown) {
    console.error("Error fetching reviews:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to fetch reviews" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { toolId, authorName, rating, comment } = body;

    if (!authorName || !comment) {
      return NextResponse.json({ error: "Author name and comment are required" }, { status: 400 });
    }

    const review = await db.review.create({
      data: {
        toolId: toolId || "general-feedback",
        authorName,
        rating: Number(rating) || 5,
        comment,
        verified: true,
      },
    });

    // Update tool reviewsCount if toolId exists
    if (toolId) {
      try {
        await db.tool.update({
          where: { id: toolId },
          data: {
            reviewsCount: { increment: 1 },
          },
        });
      } catch {
        // ignore if tool not in db
      }
    }

    await db.neonSyncLog.create({
      data: {
        event: "REVIEW_SUBMITTED",
        status: "SUCCESS",
        details: `New review by ${authorName} for ${toolId || "general"} (${rating}⭐)`,
        recordCount: 1,
      },
    });

    return NextResponse.json({ success: true, review });
  } catch (error: unknown) {
    console.error("Error saving review to Neon:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to save review" },
      { status: 500 }
    );
  }
}
