import { NextResponse } from "next/server";
import { z } from "zod";
import { emailSchema, fail, isPrismaError, parseBody, rateLimit, serverError } from "@/lib/api";
import { db } from "@/lib/db";

const subscribeSchema = z.object({
  email: emailSchema,
  source: z.enum(["footer", "blog", "cta", "other"]).optional().default("footer"),
});

export async function POST(req: Request) {
  const limited = rateLimit(req, "newsletter", 8, 10 * 60_000);
  if (limited) return limited;

  const { data, error } = await parseBody(req, subscribeSchema);
  if (error) return error;

  try {
    const existing = await db.subscriber.findUnique({ where: { email: data.email } });
    if (existing?.active) {
      return NextResponse.json({
        success: true,
        alreadySubscribed: true,
        message: "You're already subscribed to ToolsGrove updates.",
      });
    }

    await db.subscriber.upsert({
      where: { email: data.email },
      update: { active: true, source: data.source },
      create: { email: data.email, source: data.source, active: true },
    });

    return NextResponse.json({
      success: true,
      message: "Subscribed! We'll keep you posted on new tools and guides.",
    });
  } catch (err) {
    return serverError("newsletter:post", err, "Failed to subscribe right now.");
  }
}

export async function DELETE(req: Request) {
  const limited = rateLimit(req, "newsletter-unsub", 10, 10 * 60_000);
  if (limited) return limited;

  const urlEmail = new URL(req.url).searchParams.get("email");
  const parsed = emailSchema.safeParse(urlEmail ?? "");
  if (!parsed.success) return fail("Enter a valid email address.");

  try {
    await db.subscriber.update({
      where: { email: parsed.data },
      data: { active: false },
    });
    return NextResponse.json({ success: true, message: "You have been unsubscribed." });
  } catch (err) {
    if (isPrismaError(err, "P2025")) {
      return NextResponse.json({ success: true, message: "You have been unsubscribed." });
    }
    return serverError("newsletter:delete", err, "Failed to unsubscribe.");
  }
}
