import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    // Run parallel queries against Neon PostgreSQL
    const [
      totalTools,
      totalCategories,
      totalUsers,
      totalMessages,
      totalReviews,
      totalBlogs,
      recentUsers,
      recentMessages,
      recentLogs,
    ] = await Promise.all([
      db.tool.count(),
      db.category.count(),
      db.user.count(),
      db.contactMessage.count(),
      db.review.count(),
      db.blogPost.count(),
      db.user.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        select: { id: true, name: true, email: true, role: true, avatar: true, createdAt: true },
      }),
      db.contactMessage.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
      }),
      db.neonSyncLog.findMany({
        take: 6,
        orderBy: { executedAt: "desc" },
      }),
    ]);

    const newMessagesCount = await db.contactMessage.count({
      where: { status: "NEW" },
    });

    return NextResponse.json({
      success: true,
      data: {
        counts: {
          tools: totalTools,
          categories: totalCategories,
          users: totalUsers,
          messages: totalMessages,
          newMessages: newMessagesCount,
          reviews: totalReviews,
          blogs: totalBlogs,
        },
        recentUsers,
        recentMessages,
        recentLogs,
        database: {
          provider: "Neon Serverless PostgreSQL",
          status: "CONNECTED",
          host: "ep-autumn-bird-ay68hpjn-pooler.c-5.us-east-2.aws.neon.tech",
        },
      },
    });
  } catch (error: unknown) {
    console.error("Admin stats error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Failed to load admin stats",
      },
      { status: 500 }
    );
  }
}
