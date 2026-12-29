import { NextResponse } from "next/server";
import { requireAdmin, serverError } from "@/lib/api";
import { db } from "@/lib/db";
import { toPublicUser } from "@/lib/user-store";

export async function GET(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search") || "";

    const users = await db.user.findMany({
      where: search.trim()
        ? {
            OR: [
              { name: { contains: search.trim(), mode: "insensitive" } },
              { email: { contains: search.trim(), mode: "insensitive" } },
            ],
          }
        : {},
      orderBy: { createdAt: "desc" },
      take: 200,
    });

    // Administrator rights come from the environment, so stored accounts are always users.
    return NextResponse.json({ success: true, users: users.map((u) => toPublicUser(u)) });
  } catch (error: unknown) {
    return serverError("admin/users", error, "Failed to fetch users.");
  }
}

export async function DELETE(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id")?.trim();

    if (!id) {
      return NextResponse.json({ success: false, error: "User ID is required." }, { status: 400 });
    }

    const [deleted] = await db.$transaction([
      db.user.deleteMany({ where: { id } }),
      db.neonSyncLog.deleteMany({ where: { event: `FAVORITES_SYNC_${id}` } }),
    ]);

    if (deleted.count === 0) {
      return NextResponse.json({ success: false, error: "User not found." }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      message: "User deleted successfully.",
    });
  } catch (error: unknown) {
    return serverError("admin/users", error, "Failed to delete user.");
  }
}
