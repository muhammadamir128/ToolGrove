import { NextResponse } from "next/server";
import { requireAdmin, serverError } from "@/lib/api";
import { db } from "@/lib/db";

export async function GET() {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const reviews = await db.review.findMany({
      orderBy: { createdAt: "desc" },
      include: { tool: { select: { id: true, name: true } } },
    });
    return NextResponse.json({ success: true, reviews });
  } catch (error: unknown) {
    return serverError("admin/reviews", error, "Failed to fetch reviews.");
  }
}

export async function PUT(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const body = await req.json();
    const { id, verified } = body;

    if (!id) {
      return NextResponse.json({ success: false, error: "ID is required." }, { status: 400 });
    }

    const updated = await db.review.update({
      where: { id },
      data: { verified: Boolean(verified) },
    });

    return NextResponse.json({ success: true, review: updated });
  } catch (error: unknown) {
    return serverError("admin/reviews", error, "Failed to update review.");
  }
}

export async function DELETE(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ success: false, error: "ID is required." }, { status: 400 });
    }

    await db.review.delete({ where: { id } });

    return NextResponse.json({
      success: true,
      message: "Review removed successfully.",
    });
  } catch (error: unknown) {
    return serverError("admin/reviews", error, "Failed to delete review.");
  }
}
