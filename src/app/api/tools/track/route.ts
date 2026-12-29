import { NextResponse } from "next/server";
import { z } from "zod";
import { parseBody, rateLimit } from "@/lib/api";
import { db } from "@/lib/db";
import { getCategoryById, getToolById } from "@/lib/tools-data";

const schema = z.object({
  toolId: z.string().trim().min(1).max(120),
  action: z.enum(["view", "use"]).default("view"),
});

export async function POST(req: Request) {
  const limited = rateLimit(req, "tool-track", 60, 60_000);
  if (limited) return limited;

  const { data, error } = await parseBody(req, schema);
  if (error) return error;

  const tool = getToolById(data.toolId);
  const category = tool && getCategoryById(tool.categoryId);
  if (!tool || !category) return NextResponse.json({ success: true, tracked: false });

  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ success: true, tracked: false });
  }

  try {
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
      update: data.action === "use" ? { usesCount: { increment: 1 } } : { viewsCount: { increment: 1 } },
      create: {
        id: tool.id,
        name: tool.name,
        slug: tool.id,
        description: tool.description,
        categoryId: category.id,
        iconName: tool.iconName,
        rating: 0,
        viewsCount: data.action === "view" ? 1 : 0,
        usesCount: data.action === "use" ? 1 : 0,
      },
    });
    return NextResponse.json({ success: true, tracked: true });
  } catch {
    return NextResponse.json({ success: true, tracked: false });
  }
}
