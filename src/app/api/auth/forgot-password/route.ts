import crypto from "crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { emailSchema, parseBody, rateLimit, serverError } from "@/lib/api";
import { db } from "@/lib/db";
import { adminEmail } from "@/lib/session";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const schema = z.object({
  email: emailSchema,
});

const GENERIC_OK =
  "If an account exists for that email, a password reset link has been sent. Please check your inbox.";

async function sendResetEmail(to: string, resetUrl: string): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;
  const from = process.env.EMAIL_FROM || `${SITE_NAME} <noreply@toolsgrove.app>`;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject: `Reset your ${SITE_NAME} password`,
      text: `You requested a password reset for your ${SITE_NAME} account.\n\nOpen this link within 1 hour to choose a new password:\n${resetUrl}\n\nIf you did not request this, you can safely ignore this email.`,
    }),
  });
  return res.ok;
}

export async function POST(req: Request) {
  const limited = rateLimit(req, "forgot-password", 5, 15 * 60_000);
  if (limited) return limited;

  const { data, error } = await parseBody(req, schema);
  if (error) return error;

  try {
    if (data.email === adminEmail()) {
      return NextResponse.json({ success: true, message: GENERIC_OK });
    }

    const user = await db.user.findUnique({ where: { email: data.email } });
    if (!user) {
      return NextResponse.json({ success: true, message: GENERIC_OK });
    }

    const rawToken = crypto.randomBytes(32).toString("hex");
    const tokenHash = crypto.createHash("sha256").update(rawToken).digest("hex");
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000);

    await db.$transaction([
      db.passwordResetToken.deleteMany({
        where: { userId: user.id, usedAt: null },
      }),
      db.passwordResetToken.create({
        data: { userId: user.id, tokenHash, expiresAt },
      }),
    ]);

    const origin = req.headers.get("origin") || SITE_URL;
    const resetUrl = `${origin.replace(/\/$/, "")}/reset-password?token=${encodeURIComponent(rawToken)}`;
    const sent = await sendResetEmail(user.email, resetUrl);

    if (!sent && process.env.NODE_ENV !== "production") {
      console.info(`[auth] Password reset link for ${user.email}: ${resetUrl}`);
    }

    return NextResponse.json({ success: true, message: GENERIC_OK });
  } catch (err) {
    return serverError("auth/forgot-password", err, "Failed to process password reset.");
  }
}
