import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const email = searchParams.get("email");

    if (!email) {
      return NextResponse.json({ success: false, error: "Email required" }, { status: 400 });
    }

    // Check if user exists
    const user = await db.user.findUnique({
      where: { email: email.trim().toLowerCase() },
    });

    if (!user) {
      return NextResponse.json({ success: false, error: "User not found" }, { status: 404 });
    }

    // Retrieve user sync log for favorites or favorites record
    const syncLog = await db.neonSyncLog.findFirst({
      where: { event: `FAVORITES_SYNC_${user.id}` },
      orderBy: { executedAt: "desc" },
    });

    const favorites = syncLog?.details ? JSON.parse(syncLog.details) : [];

    return NextResponse.json({
      success: true,
      favorites,
    });
  } catch (error: unknown) {
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : "Failed to fetch favorites" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, favorites } = body;

    if (!email || !Array.isArray(favorites)) {
      return NextResponse.json({ success: false, error: "Email and favorites array required" }, { status: 400 });
    }

    const user = await db.user.findUnique({
      where: { email: email.trim().toLowerCase() },
    });

    if (!user) {
      return NextResponse.json({ success: false, error: "User not found" }, { status: 404 });
    }

    // Save/update sync log record in Neon DB
    await db.neonSyncLog.create({
      data: {
        event: `FAVORITES_SYNC_${user.id}`,
        status: "SUCCESS",
        details: JSON.stringify(favorites),
        recordCount: favorites.length,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Cloud favorites synchronized with Neon PostgreSQL!",
      count: favorites.length,
    });
  } catch (error: unknown) {
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : "Failed to sync favorites" },
      { status: 500 }
    );
  }
}
