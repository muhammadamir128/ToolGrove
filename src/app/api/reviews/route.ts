import { NextResponse } from "next/server";
import { z } from "zod";
import { fail, parseBody, rateLimit, serverError, textSchema } from "@/lib/api";
import { db } from "@/lib/db";
import { getCategoryById, getToolById } from "@/lib/tools-data";

const schema = z.object({
  toolId: z.string().max(120),
  authorName: textSchema(60),
  rating: z.number().int().min(1).max(5),
  comment: textSchema(1000, 3),
});

export async function GET(req: Request) {
  const toolId = new URL(req.url).searchParams.get("toolId");
  if (!toolId) return fail("toolId is required.");

  try {
    const reviews = await db.review.findMany({
      where: { toolId },
      orderBy: { createdAt: "desc" },
      take: 50,
      select: { id: true, authorName: true, rating: true, comment: true, createdAt: true },
    });
    return NextResponse.json({ success: true, reviews });
  } catch (err) {
    return serverError("reviews:get", err, "Failed to fetch reviews.");
  }
}

export async function POST(req: Request) {
  const limited = rateLimit(req, "review", 5, 10 * 60_000);
  if (limited) return limited;

  const { data, error } = await parseBody(req, schema);
  if (error) return error;

  const tool = getToolById(data.toolId);
  const category = tool && getCategoryById(tool.categoryId);
  if (!tool || !category) return fail("Unknown tool.", 404);

  try {
    // Reviews reference a Tool row, so create/ensure category + tool and recompute rating atomically.
    const review = await db.$transaction(async (tx) => {
      await tx.category.upsert({
        where: { id: category.id },
        update: {},
        create: {
          id: category.id,
          name: category.name,
          description: category.description,
          iconName: category.iconName,
          color: category.color,
        },
      });
      await tx.tool.upsert({
        where: { id: tool.id },
        update: {},
        create: {
          id: tool.id,
          name: tool.name,
          slug: tool.id,
          description: tool.description,
          categoryId: category.id,
          iconName: tool.iconName,
          rating: 0,
          reviewsCount: 0,
        },
      });
      const created = await tx.review.create({
        data: { ...data, verified: false },
        select: { id: true, authorName: true, rating: true, comment: true, createdAt: true },
      });
      const agg = await tx.review.aggregate({
        where: { toolId: tool.id },
        _avg: { rating: true },
        _count: { _all: true },
      });
      await tx.tool.update({
        where: { id: tool.id },
        data: {
          rating: agg._avg.rating ? Number(agg._avg.rating.toFixed(1)) : 0,
          reviewsCount: agg._count._all,
        },
      });
      return created;
    });
    return NextResponse.json({ success: true, review });
  } catch (err) {
    return serverError("reviews:post", err, "Failed to save review.");
  }
}
