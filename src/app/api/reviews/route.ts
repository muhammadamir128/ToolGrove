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
    // Reviews reference a Tool row, so make sure one exists for this tool.
    await db.category.upsert({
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
    await db.tool.upsert({
      where: { id: tool.id },
      update: { reviewsCount: { increment: 1 } },
      create: {
        id: tool.id,
        name: tool.name,
        slug: tool.id,
        description: tool.description,
        categoryId: category.id,
        iconName: tool.iconName,
        rating: 0,
        reviewsCount: 1,
      },
    });
    const review = await db.review.create({
      data: { ...data, verified: false },
      select: { id: true, authorName: true, rating: true, comment: true, createdAt: true },
    });
    return NextResponse.json({ success: true, review });
  } catch (err) {
    return serverError("reviews:post", err, "Failed to save review.");
  }
}
