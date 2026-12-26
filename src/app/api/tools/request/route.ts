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
  const { name, description, categoryId, email, useCase } = data;

  try {
    // Saved as a contact message so it shows up in the admin inbox.
    await db.contactMessage.create({
      data: {
        name: email ? email.split("@")[0] : "Tool Requester",
        email: email || "not-provided",
        subject: `Tool Request: ${name}`,
        message: `[TOOL REQUEST]\nCategory: ${categoryId || "General"}\nDescription: ${description}\nUse Case: ${useCase || "N/A"}\nRequested By: ${email || "Anonymous"}`,
        status: "NEW",
      },
    });
    return NextResponse.json({
      success: true,
      message: "Thank you! Your tool suggestion has been submitted to the admin team.",
    });
  } catch (err) {
    return serverError("tool-request", err, "Failed to submit tool request.");
  }
}
