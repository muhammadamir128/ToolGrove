import "server-only";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getSession, type Session } from "./session";

export function fail(error: string, status = 400) {
  return NextResponse.json({ success: false, error }, { status });
}

export function isPrismaError(error: unknown, code: string): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code?: unknown }).code === code
  );
}

/** Logs the real cause on the server and returns a message that leaks nothing. */
export function serverError(context: string, error: unknown, message: string) {
  console.error(`[api] ${context}:`, error);
  if (!process.env.DATABASE_URL) {
    return fail("This feature is temporarily unavailable.", 503);
  }
  return fail(message, 500);
}

export async function parseBody<T extends z.ZodType>(
  req: Request,
  schema: T
): Promise<{ data: z.infer<T>; error?: never } | { data?: never; error: NextResponse }> {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return { error: fail("Invalid request body.") };
  }
  const result = schema.safeParse(body);
  if (!result.success) {
    const issue = result.error.issues[0];
    const field = issue.path.join(".");
    return { error: fail(field ? `${field}: ${issue.message}` : issue.message) };
  }
  return { data: result.data };
}

export async function requireAdmin(): Promise<
  { session: Session; error?: never } | { session?: never; error: NextResponse }
> {
  const session = await getSession();
  if (!session) return { error: fail("Please sign in.", 401) };
  if (session.role !== "ADMIN") return { error: fail("Administrator access required.", 403) };
  return { session };
}

// Best-effort, per server instance. Enough to stop casual floods and password guessing.
const hits = new Map<string, { count: number; reset: number }>();

export function rateLimit(req: Request, bucket: string, limit: number, windowMs: number) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const key = `${bucket}:${ip}`;
  const now = Date.now();
  const entry = hits.get(key);

  if (!entry || entry.reset < now) {
    if (hits.size > 5000) {
      for (const [k, v] of hits) {
        if (v.reset < now) hits.delete(k);
      }
      if (hits.size > 5000) hits.clear();
    }
    hits.set(key, { count: 1, reset: now + windowMs });
    return null;
  }
  entry.count += 1;
  return entry.count > limit ? fail("Too many requests. Please try again in a few minutes.", 429) : null;
}

export const emailSchema = z.string().trim().toLowerCase().pipe(z.email("Enter a valid email address.")).pipe(z.string().max(200));

export function textSchema(max: number, min = 1) {
  return z
    .string()
    .trim()
    .min(min, min > 1 ? `Must be at least ${min} characters.` : "This field is required.")
    .max(max, `Must be at most ${max} characters.`);
}
