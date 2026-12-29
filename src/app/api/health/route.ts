import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { categories, totalToolCount } from "@/lib/tools-data";

export const dynamic = "force-dynamic";

export async function GET() {
  const configured = Boolean(process.env.DATABASE_URL);
  let database: "connected" | "unconfigured" | "unavailable" = configured ? "unavailable" : "unconfigured";

  if (configured) {
    try {
      await db.$queryRaw`SELECT 1`;
      database = "connected";
    } catch {
      database = "unavailable";
    }
  }

  return NextResponse.json({
    status: "ok",
    database,
    catalogue: {
      tools: totalToolCount,
      categories: categories.length,
    },
    timestamp: new Date().toISOString(),
  });
}
