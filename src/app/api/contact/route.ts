import { NextResponse } from "next/server";
import { z } from "zod";
import { emailSchema, parseBody, rateLimit, serverError, textSchema } from "@/lib/api";
import { db } from "@/lib/db";

const schema = z.object({
  name: textSchema(80),
  email: emailSchema,
  subject: z.string().trim().max(150).optional(),
  message: textSchema(5000, 5),
});

export async function POST(req: Request) {
  const limited = rateLimit(req, "contact", 5, 10 * 60_000);
  if (limited) return limited;

  const { data, error } = await parseBody(req, schema);
  if (error) return error;

  try {
    await db.contactMessage.create({
      data: { ...data, subject: data.subject || "General Inquiry", status: "NEW" },
    });
    return NextResponse.json({ success: true });
  } catch (err) {
    return serverError("contact", err, "Failed to send your message.");
  }
}
