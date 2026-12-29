import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ success: true, ratings: {} });
  }

  try {
    const tools = await db.tool.findMany({
      where: { reviewsCount: { gt: 0 } },
      select: { id: true, rating: true, reviewsCount: true },
    });
    const ratings: Record<string, { rating: number; count: number }> = {};
    for (const tool of tools) {
      ratings[tool.id] = {
        rating: Number(tool.rating.toFixed(1)),
        count: tool.reviewsCount,
      };
    }
    return NextResponse.json({ success: true, ratings });
  } catch {
    return NextResponse.json({ success: true, ratings: {} });
  }
}
