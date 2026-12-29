import { NextResponse } from "next/server";
import { fail, isPrismaError, requireAdmin, serverError } from "@/lib/api";
import { db } from "@/lib/db";

export async function GET() {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const subscribers = await db.subscriber.findMany({
      orderBy: { createdAt: "desc" },
      take: 500,
    });
    return NextResponse.json({ success: true, subscribers });
  } catch (err) {
    return serverError("admin/subscribers:get", err, "Failed to load subscribers.");
  }
}

export async function DELETE(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  const id = new URL(req.url).searchParams.get("id")?.trim();
  if (!id) return fail("Subscriber ID is required.");

  try {
    await db.subscriber.delete({ where: { id } });
    return NextResponse.json({ success: true, message: "Subscriber removed." });
  } catch (err) {
    if (isPrismaError(err, "P2025")) return fail("Subscriber not found.", 404);
    return serverError("admin/subscribers:delete", err, "Failed to remove subscriber.");
  }
}
