import { NextResponse } from "next/server";
import { z } from "zod";
import { fail, parseBody, serverError } from "@/lib/api";
import { db } from "@/lib/db";
import { getSession } from "@/lib/session";

const schema = z.object({ favorites: z.array(z.string().max(120)).max(500) });

// Favorites are stored as one row per user in the sync log table.
const eventFor = (uid: string) => `FAVORITES_SYNC_${uid}`;

export async function GET() {
  const session = await getSession();
  if (!session) return fail("Please sign in.", 401);

  try {
    const record = await db.neonSyncLog.findFirst({
      where: { event: eventFor(session.uid) },
      orderBy: { executedAt: "desc" },
    });
    return NextResponse.json({ success: true, favorites: record?.details ? JSON.parse(record.details) : [] });
  } catch (err) {
    return serverError("favorites:get", err, "Failed to fetch favorites.");
  }
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return fail("Please sign in.", 401);

  const { data, error } = await parseBody(req, schema);
  if (error) return error;

  try {
    const event = eventFor(session.uid);
    await db.$transaction([
      db.neonSyncLog.deleteMany({ where: { event } }),
      db.neonSyncLog.create({
        data: {
          event,
          status: "SUCCESS",
          details: JSON.stringify(data.favorites),
          recordCount: data.favorites.length,
        },
      }),
    ]);
    return NextResponse.json({ success: true, count: data.favorites.length });
  } catch (err) {
    return serverError("favorites:save", err, "Failed to sync favorites.");
  }
}
