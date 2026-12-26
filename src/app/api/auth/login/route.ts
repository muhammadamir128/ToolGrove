import { NextResponse } from "next/server";
import { z } from "zod";
import { emailSchema, fail, parseBody, rateLimit, serverError } from "@/lib/api";
import { generateAvatar, verifyPassword } from "@/lib/auth-utils";
import { adminEmail, safeEqual, setSession } from "@/lib/session";
import { findUserByEmail, toPublicUser } from "@/lib/user-store";

const schema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Password is required.").max(200),
});

const INVALID = "Invalid email or password. Please try again.";

export async function POST(req: Request) {
  const limited = rateLimit(req, "login", 10, 10 * 60_000);
  if (limited) return limited;

  const { data, error } = await parseBody(req, schema);
  if (error) return error;
  const { email, password } = data;

  try {
    // The administrator signs in against environment variables only.
    if (email === adminEmail()) {
      if (!safeEqual(password, process.env.ADMIN_PASSWORD!)) return fail(INVALID, 401);
      const user = {
        id: "admin",
        email,
        name: "Administrator",
        role: "ADMIN" as const,
        avatar: generateAvatar("admin"),
        createdAt: new Date(0).toISOString(),
      };
      await setSession({ uid: user.id, email, role: "ADMIN" });
      return NextResponse.json({ success: true, message: "Welcome back, Administrator!", user });
    }

    const record = await findUserByEmail(email);
    if (!record?.password || !verifyPassword(password, record.password)) return fail(INVALID, 401);

    const user = toPublicUser(record);
    await setSession({ uid: record.id, email: record.email, role: "USER" });
    return NextResponse.json({ success: true, message: `Welcome back, ${user.name}!`, user });
  } catch (err) {
    return serverError("login", err, "Failed to sign in.");
  }
}
