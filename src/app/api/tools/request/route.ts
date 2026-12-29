import { NextResponse } from "next/server";
import { z } from "zod";
import { emailSchema, parseBody, rateLimit, serverError, textSchema } from "@/lib/api";
import { db } from "@/lib/db";

const schema = z.object({
  name: textSchema(100),
  description: textSchema(2000, 5),
  categoryId: z.string().trim().max(60).optional(),
  email: emailSchema.or(z.literal("")).optional(),
  useCase: z.string().trim().max(2000).optional(),
});

export async function POST(req: Request) {
  const limited = rateLimit(req, "tool-request", 5, 10 * 60_000);
  if (limited) return limited;

  const { data, error } = await parseBody(req, schema);
  if (error) return error;

  try {
    const request = await db.toolRequest.create({
      data: {
        name: data.name,
        description: data.description,
        categoryId: data.categoryId || "misc-tools",
        email: data.email || null,
        useCase: data.useCase || null,
        status: "PENDING",
      },
      select: { id: true, name: true, status: true, createdAt: true },
    });

    return NextResponse.json({
      success: true,
      request,
      message: "Thank you! Your tool suggestion has been submitted to the admin team.",
    });
  } catch (err) {
    return serverError("tool-request", err, "Failed to submit tool request.");
  }
}
