import { NextResponse } from "next/server";
import { z } from "zod";
import { emailSchema, fail, parseBody, rateLimit, serverError } from "@/lib/api";
import { adminEmail, setSession } from "@/lib/session";
import { createUser, findUserByEmail, toPublicUser } from "@/lib/user-store";

const schema = z.object({
  name: z.string().trim().max(80).optional(),
  email: emailSchema,
  password: z.string().min(8, "Password must be at least 8 characters long.").max(200),
});

const TAKEN = "An account with this email already exists. Please sign in.";

export async function POST(req: Request) {
  const limited = rateLimit(req, "register", 5, 60 * 60_000);
  if (limited) return limited;

  const { data, error } = await parseBody(req, schema);
  if (error) return error;

  try {
    if (data.email === adminEmail() || (await findUserByEmail(data.email))) return fail(TAKEN, 409);

    const record = await createUser(data);
    await setSession({ uid: record.id, email: record.email, role: "USER" });
    return NextResponse.json({
      success: true,
      message: "Account created successfully!",
      user: toPublicUser(record),
    });
  } catch (err) {
    return serverError("register", err, "Failed to register account.");
  }
}
