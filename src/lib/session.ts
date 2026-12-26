import "server-only";
import crypto from "crypto";
import { cookies } from "next/headers";

/**
 * Stateless signed-cookie sessions.
 *
 * The administrator is defined only by the ADMIN_EMAIL / ADMIN_PASSWORD
 * environment variables — never by anything a visitor can write to.
 */

const COOKIE = "tg_session";
const MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

export interface Session {
  uid: string;
  email: string;
  role: "ADMIN" | "USER";
  exp: number;
}

// Only used when no server secret is configured (local development).
const fallbackSecret = crypto.randomBytes(32).toString("hex");

function secret(): string {
  const base =
    process.env.AUTH_SECRET || process.env.DATABASE_URL || process.env.ADMIN_PASSWORD || fallbackSecret;
  return crypto.createHash("sha256").update(`toolsgrove-session:${base}`).digest("hex");
}

function sign(payload: string): string {
  return crypto.createHmac("sha256", secret()).update(payload).digest("base64url");
}

export function safeEqual(a: string, b: string): boolean {
  const ha = crypto.createHash("sha256").update(a).digest();
  const hb = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(ha, hb);
}

export function adminEmail(): string | null {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  return email && process.env.ADMIN_PASSWORD ? email : null;
}

export function createToken(data: Omit<Session, "exp">): string {
  const session: Session = { ...data, exp: Date.now() + MAX_AGE_SECONDS * 1000 };
  const payload = Buffer.from(JSON.stringify(session)).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function readToken(token: string | undefined): Session | null {
  if (!token) return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature || !safeEqual(signature, sign(payload))) return null;
  try {
    const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf-8")) as Session;
    if (!session.exp || session.exp < Date.now()) return null;
    // Admin rights lapse as soon as the configured admin changes.
    if (session.role === "ADMIN" && session.email !== adminEmail()) return null;
    return session;
  } catch {
    return null;
  }
}

export async function setSession(data: Omit<Session, "exp">): Promise<void> {
  (await cookies()).set(COOKIE, createToken(data), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE_SECONDS,
  });
}

export async function clearSession(): Promise<void> {
  (await cookies()).delete(COOKIE);
}

export async function getSession(): Promise<Session | null> {
  return readToken((await cookies()).get(COOKIE)?.value);
}
