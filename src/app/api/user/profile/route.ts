import { NextResponse } from "next/server";
import { z } from "zod";
import { fail, parseBody, rateLimit, serverError } from "@/lib/api";
import { generateAvatar } from "@/lib/auth-utils";
import { nameError } from "@/lib/auth-validation";
import { db } from "@/lib/db";
import { getSession } from "@/lib/session";
import { toPublicUser } from "@/lib/user-store";

const schema = z.object({
  name: z
    .string()
    .superRefine((value, ctx) => {
      const message = nameError(value);
      if (message) ctx.addIssue({ code: "custom", message });
    })
    .transform((value) => value.trim()),
});

export async function PATCH(req: Request) {
  const limited = rateLimit(req, "profile-update", 20, 10 * 60_000);
  if (limited) return limited;

  const session = await getSession();
  if (!session) return fail("Please sign in.", 401);
  if (session.role === "ADMIN") {
    return fail("The administrator profile is managed via environment variables.", 403);
  }

  const { data, error } = await parseBody(req, schema);
  if (error) return error;

  try {
    const updated = await db.user.update({
      where: { id: session.uid },
      data: {
        name: data.name,
        avatar: generateAvatar(data.name),
      },
    });
    return NextResponse.json({
      success: true,
      message: "Profile updated.",
      user: toPublicUser(updated),
    });
  } catch (err) {
    return serverError("user/profile", err, "Failed to update profile.");
  }
}
