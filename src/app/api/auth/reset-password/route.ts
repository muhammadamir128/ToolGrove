import crypto from "crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { fail, parseBody, rateLimit, serverError } from "@/lib/api";
import { hashPassword } from "@/lib/auth-utils";
import { newPasswordError } from "@/lib/auth-validation";
import { db } from "@/lib/db";

const schema = z.object({
  token: z.string().trim().min(20, "Invalid reset token.").max(200),
  password: z.string().superRefine((value, ctx) => {
    const message = newPasswordError(value);
    if (message) ctx.addIssue({ code: "custom", message });
  }),
});

export async function POST(req: Request) {
  const limited = rateLimit(req, "reset-password", 10, 15 * 60_000);
  if (limited) return limited;

  const { data, error } = await parseBody(req, schema);
  if (error) return error;

  const tokenHash = crypto.createHash("sha256").update(data.token).digest("hex");

  try {
    const record = await db.passwordResetToken.findUnique({ where: { tokenHash } });
    if (!record || record.usedAt || record.expiresAt.getTime() < Date.now()) {
      return fail("This reset link is invalid or has expired. Please request a new one.", 400);
    }

    await db.$transaction([
      db.user.update({
        where: { id: record.userId },
        data: { password: hashPassword(data.password) },
      }),
      db.passwordResetToken.update({
        where: { id: record.id },
        data: { usedAt: new Date() },
      }),
    ]);

    return NextResponse.json({
      success: true,
      message: "Password updated successfully. You can now sign in.",
    });
  } catch (err) {
    return serverError("auth/reset-password", err, "Failed to reset password.");
  }
}
