import { NextResponse } from "next/server";
import { z } from "zod";
import { emailSchema, fail, isPrismaError, parseBody, rateLimit, serverError } from "@/lib/api";
import { nameError, newPasswordError } from "@/lib/auth-validation";
import { adminEmail, setSession } from "@/lib/session";
import { createUser, findUserByEmail, toPublicUser } from "@/lib/user-store";

const checked = (check: (value: string) => string | undefined) =>
  z.string().superRefine((value, ctx) => {
    const message = check(value);
    if (message) ctx.addIssue({ code: "custom", message });
  });

const schema = z.object({
  name: checked(nameError).transform((name) => name.trim()),
  email: emailSchema,
  password: checked(newPasswordError),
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
    if (isPrismaError(err, "P2002")) return fail(TAKEN, 409);
    return serverError("register", err, "Failed to register account.");
  }
}
