import { NextResponse } from "next/server";
import { z } from "zod";
import { fail, parseBody, rateLimit, serverError } from "@/lib/api";
import { hashPassword, verifyPassword } from "@/lib/auth-utils";
import { newPasswordError } from "@/lib/auth-validation";
import { db } from "@/lib/db";
import { getSession } from "@/lib/session";

const schema = z.object({
  currentPassword: z.string().min(1, "Enter your current password.").max(200),
  newPassword: z.string().superRefine((value, ctx) => {
    const message = newPasswordError(value);
    if (message) ctx.addIssue({ code: "custom", message });
  }),
});

export async function POST(req: Request) {
  const limited = rateLimit(req, "password-change", 10, 15 * 60_000);
  if (limited) return limited;

  const session = await getSession();
  if (!session) return fail("Please sign in.", 401);
  if (session.role === "ADMIN") {
    return fail("The administrator password is managed via environment variables.", 403);
  }

  const { data, error } = await parseBody(req, schema);
  if (error) return error;

  try {
    const user = await db.user.findUnique({ where: { id: session.uid } });
    if (!user?.password || !verifyPassword(data.currentPassword, user.password)) {
      return fail("Current password is incorrect.", 401);
    }

    if (data.currentPassword === data.newPassword) {
      return fail("New password must be different from your current password.", 400);
    }

    await db.user.update({
      where: { id: session.uid },
      data: { password: hashPassword(data.newPassword) },
    });

    return NextResponse.json({
      success: true,
      message: "Password updated successfully.",
    });
  } catch (err) {
    return serverError("user/password", err, "Failed to update password.");
  }
}
