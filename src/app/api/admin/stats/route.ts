import { NextResponse } from "next/server";
import { requireAdmin, serverError } from "@/lib/api";
import { db } from "@/lib/db";

export async function GET() {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    // Run the dashboard queries in parallel
    const [
      totalTools,
      totalCategories,
      totalUsers,
      totalMessages,
      totalReviews,
      totalBlogs,
      totalSubscribers,
      totalToolRequests,
      pendingToolRequests,
      recentUsers,
      recentMessages,
      recentLogs,
      ratings,
    ] = await Promise.all([
      db.tool.count(),
      db.category.count(),
      db.user.count(),
      db.contactMessage.count(),
      db.review.count(),
      db.blogPost.count(),
      db.subscriber.count({ where: { active: true } }),
      db.toolRequest.count(),
      db.toolRequest.count({ where: { status: "PENDING" } }),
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
      db.review.aggregate({ _avg: { rating: true } }),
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
          subscribers: totalSubscribers,
          toolRequests: totalToolRequests,
          pendingToolRequests,
          avgRating: ratings._avg.rating,
        },
        recentUsers,
        recentMessages,
        recentLogs,
      },
    });
  } catch (error: unknown) {
    return serverError("admin/stats", error, "Failed to load admin stats.");
  }
}
