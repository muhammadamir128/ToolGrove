import { NextResponse } from "next/server";
import { z } from "zod";
import { fail, parseBody, serverError } from "@/lib/api";
import { db } from "@/lib/db";
import { getSession } from "@/lib/session";
import { getToolById } from "@/lib/tools-data";

const schema = z.object({ favorites: z.array(z.string().max(120)).max(500) });

export async function GET() {
  const session = await getSession();
  if (!session) return fail("Please sign in.", 401);

  if (session.role === "ADMIN") {
    return NextResponse.json({ success: true, favorites: [] });
  }

  try {
    const rows = await db.userFavorite.findMany({
      where: { userId: session.uid },
      orderBy: { createdAt: "asc" },
      select: { toolId: true },
    });
    const favorites = rows.map((r) => r.toolId).filter((id) => Boolean(getToolById(id)));
    return NextResponse.json({ success: true, favorites });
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

  // Environment-based admin has no User row in the database; keep favorites local on device.
  if (session.role === "ADMIN") {
    return NextResponse.json({ success: true, count: cleanFavorites.length });
  }

  try {
    await db.$transaction([
      db.userFavorite.deleteMany({ where: { userId: session.uid } }),
      ...(cleanFavorites.length
        ? [
            db.userFavorite.createMany({
              data: cleanFavorites.map((toolId) => ({ userId: session.uid, toolId })),
              skipDuplicates: true,
            }),
          ]
        : []),
    ]);
    return NextResponse.json({ success: true, count: cleanFavorites.length });
  } catch (err) {
    return serverError("favorites:save", err, "Failed to sync favorites.");
  }
}
