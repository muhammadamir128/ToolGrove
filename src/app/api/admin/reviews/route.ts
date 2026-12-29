import { NextResponse } from "next/server";
import { z } from "zod";
import { fail, isPrismaError, parseBody, requireAdmin, serverError } from "@/lib/api";
import { db } from "@/lib/db";

const updateSchema = z.object({
  id: z.string().trim().min(1, "ID is required.").max(120),
  verified: z.boolean(),
});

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

  const { data, error } = await parseBody(req, updateSchema);
  if (error) return error;

  try {
    const updated = await db.review.update({
      where: { id: data.id },
      data: { verified: data.verified },
    });

    return NextResponse.json({ success: true, review: updated });
  } catch (err: unknown) {
    if (isPrismaError(err, "P2025")) return fail("Review not found.", 404);
    return serverError("admin/reviews", err, "Failed to update review.");
  }
}

export async function DELETE(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  const id = new URL(req.url).searchParams.get("id")?.trim();
  if (!id) return fail("ID is required.");

  try {
    await db.$transaction(async (tx) => {
      const deleted = await tx.review.delete({ where: { id } });
      const agg = await tx.review.aggregate({
        where: { toolId: deleted.toolId },
        _avg: { rating: true },
        _count: { _all: true },
      });
      await tx.tool.updateMany({
        where: { id: deleted.toolId },
        data: {
          rating: agg._avg.rating ? Number(agg._avg.rating.toFixed(1)) : 0,
          reviewsCount: agg._count._all,
        },
      });
    });

    return NextResponse.json({
      success: true,
      message: "Review removed successfully.",
    });
  } catch (err: unknown) {
    if (isPrismaError(err, "P2025")) return fail("Review not found.", 404);
    return serverError("admin/reviews", err, "Failed to delete review.");
  }
}
