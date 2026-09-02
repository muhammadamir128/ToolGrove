import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  const startTime = Date.now();
  try {
    // Run a fast ping query to Neon PostgreSQL
    const pingResult = await db.$queryRaw<Array<{ now: Date }>>`SELECT NOW() as now;`;
    const latencyMs = Date.now() - startTime;

    // Fetch counts from Neon
    const [categoriesCount, toolsCount, blogsCount, reviewsCount, usersCount, messagesCount] = await Promise.all([
      db.category.count(),
      db.tool.count(),
      db.blogPost.count(),
      db.review.count(),
      db.user.count(),
      db.contactMessage.count(),
    ]);

    // Fetch recent sync logs
    const recentLogs = await db.neonSyncLog.findMany({
      orderBy: { executedAt: "desc" },
      take: 5,
    });

    // Extract database host info from DATABASE_URL
    const dbUrl = process.env.DATABASE_URL || "";
    let host = "ep-autumn-bird-ay68hpjn-pooler.c-5.us-east-2.aws.neon.tech";
    let dbName = "neondb";
    try {
      if (dbUrl.includes("@")) {
        const afterAt = dbUrl.split("@")[1];
        host = afterAt.split("/")[0];
        const pathPart = afterAt.split("/")[1];
        if (pathPart) {
          dbName = pathPart.split("?")[0];
        }
      }
    } catch {
      // fallback
    }

    return NextResponse.json({
      connected: true,
      provider: "Neon Serverless PostgreSQL",
      host,
      database: dbName,
      region: "AWS us-east-2 (Ohio)",
      latencyMs,
      serverTime: pingResult[0]?.now || new Date(),
      counts: {
        categories: categoriesCount,
        tools: toolsCount,
        blogs: blogsCount,
        reviews: reviewsCount,
        users: usersCount,
        messages: messagesCount,
        totalRecords: categoriesCount + toolsCount + blogsCount + reviewsCount + usersCount + messagesCount,
      },
      recentLogs,
    });
  } catch (error: unknown) {
    const latencyMs = Date.now() - startTime;
    console.error("Neon Connection Error:", error);
    return NextResponse.json(
      {
        connected: false,
        provider: "Neon Serverless PostgreSQL",
        latencyMs,
        error: error instanceof Error ? error.message : "Failed to connect to Neon PostgreSQL",
      },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { action } = body;

    if (action === "ping") {
      const start = Date.now();
      await db.$queryRaw`SELECT 1;`;
      return NextResponse.json({ success: true, latencyMs: Date.now() - start });
    }

    if (action === "log_event") {
      const log = await db.neonSyncLog.create({
        data: {
          event: body.event || "CUSTOM_EVENT",
          status: "SUCCESS",
          details: body.details || "Action logged from client UI",
          recordCount: body.recordCount || 1,
        },
      });
      return NextResponse.json({ success: true, log });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error: unknown) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Action failed" },
      { status: 500 }
    );
  }
}
