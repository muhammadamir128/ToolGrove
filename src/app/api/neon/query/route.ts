import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const table = searchParams.get("table") || "Tool";
    const limit = Math.min(parseInt(searchParams.get("limit") || "25", 10), 100);

    let data: any[] = [];
    let count = 0;

    switch (table.toLowerCase()) {
      case "category":
        [data, count] = await Promise.all([
          db.category.findMany({ take: limit, orderBy: { order: "asc" } }),
          db.category.count(),
        ]);
        break;
      case "blogpost":
      case "blog":
        [data, count] = await Promise.all([
          db.blogPost.findMany({ take: limit, orderBy: { publishedAt: "desc" } }),
          db.blogPost.count(),
        ]);
        break;
      case "review":
        [data, count] = await Promise.all([
          db.review.findMany({ take: limit, orderBy: { createdAt: "desc" } }),
          db.review.count(),
        ]);
        break;
      case "user":
        [data, count] = await Promise.all([
          db.user.findMany({ take: limit, orderBy: { createdAt: "desc" } }),
          db.user.count(),
        ]);
        break;
      case "contactmessage":
      case "contact":
        [data, count] = await Promise.all([
          db.contactMessage.findMany({ take: limit, orderBy: { createdAt: "desc" } }),
          db.contactMessage.count(),
        ]);
        break;
      case "neonsynclog":
      case "log":
        [data, count] = await Promise.all([
          db.neonSyncLog.findMany({ take: limit, orderBy: { executedAt: "desc" } }),
          db.neonSyncLog.count(),
        ]);
        break;
      case "tool":
      default:
        [data, count] = await Promise.all([
          db.tool.findMany({ take: limit, orderBy: { viewsCount: "desc" } }),
          db.tool.count(),
        ]);
        break;
    }

    return NextResponse.json({
      success: true,
      table,
      totalCount: count,
      returnedCount: data.length,
      data,
    });
  } catch (error: unknown) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Query failed" },
      { status: 500 }
    );
  }
}
