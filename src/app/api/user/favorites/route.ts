import { NextResponse } from "next/server";
import { z } from "zod";
import { fail, parseBody, serverError } from "@/lib/api";
import { db } from "@/lib/db";
import { getSession } from "@/lib/session";
import { getToolById } from "@/lib/tools-data";

const schema = z.object({ favorites: z.array(z.string().max(120)).max(500) });

// Favorites are stored as one row per user in the sync log table.
const eventFor = (uid: string) => `FAVORITES_SYNC_${uid}`;

function parseFavoritesList(raw: string | null | undefined): string[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return Array.from(
      new Set(parsed.filter((id): id is string => typeof id === "string" && Boolean(getToolById(id))))
    );
  } catch {
    return [];
  }
}

export async function GET() {
  const session = await getSession();
  if (!session) return fail("Please sign in.", 401);

  try {
    const record = await db.neonSyncLog.findFirst({
      where: { event: eventFor(session.uid) },
      orderBy: { executedAt: "desc" },
    });
    return NextResponse.json({ success: true, favorites: parseFavoritesList(record?.details) });
  } catch (err) {
    return serverError("favorites:get", err, "Failed to fetch favorites.");
  }
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return fail("Please sign in.", 401);

  const { data, error } = await parseBody(req, schema);
  if (error) return error;

  const cleanFavorites = Array.from(
    new Set(data.favorites.filter((id) => Boolean(getToolById(id))))
  );

  try {
    const event = eventFor(session.uid);
    await db.$transaction([
      db.neonSyncLog.deleteMany({ where: { event } }),
      db.neonSyncLog.create({
        data: {
          event,
          status: "SUCCESS",
          details: JSON.stringify(cleanFavorites),
          recordCount: cleanFavorites.length,
        },
      }),
    ]);
    return NextResponse.json({ success: true, count: cleanFavorites.length });
  } catch (err) {
    return serverError("favorites:save", err, "Failed to sync favorites.");
  }
}
