import { NextResponse } from "next/server";
import { z } from "zod";
import { fail, parseBody, rateLimit, serverError } from "@/lib/api";
import { verifyPassword } from "@/lib/auth-utils";
import { db } from "@/lib/db";
import { clearSession, getSession } from "@/lib/session";

const schema = z.object({
  password: z.string().min(1, "Enter your password to confirm deletion.").max(200),
});

export async function DELETE(req: Request) {
  const limited = rateLimit(req, "account-delete", 5, 15 * 60_000);
  if (limited) return limited;

  const session = await getSession();
  if (!session) return fail("Please sign in.", 401);
  if (session.role === "ADMIN") {
    return fail("The administrator account cannot be deleted from here.", 403);
  }

  const { data, error } = await parseBody(req, schema);
  if (error) return error;

  try {
    const user = await db.user.findUnique({ where: { id: session.uid } });
    if (!user?.password || !verifyPassword(data.password, user.password)) {
      return fail("Incorrect password. Account was not deleted.", 401);
    }

    await db.$transaction([
      db.user.deleteMany({ where: { id: session.uid } }),
      db.neonSyncLog.deleteMany({ where: { event: `FAVORITES_SYNC_${session.uid}` } }),
    ]);
    await clearSession();

    return NextResponse.json({
      success: true,
      message: "Your account has been permanently deleted.",
    });
  } catch (err) {
    return serverError("user/account", err, "Failed to delete account.");
  }
}
