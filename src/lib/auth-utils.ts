import crypto from "crypto";

const ITERATIONS = 210_000;
// Hashes created before the iteration count was stored in the string.
const LEGACY_ITERATIONS = 10_000;

function derive(password: string, salt: string, iterations: number): Buffer {
  return crypto.pbkdf2Sync(password, salt, iterations, 64, "sha512");
}

/**
 * Hashes a plaintext password with a random salt using PBKDF2.
 * Format: iterations:salt:hash
 */
export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  return `${ITERATIONS}:${salt}:${derive(password, salt, ITERATIONS).toString("hex")}`;
}

/**
 * Verifies a plaintext password against a stored hash (current or legacy salt:hash).
 */
export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash?.split(":") ?? [];
  const [iterations, salt, hash] =
    parts.length === 3 ? [Number(parts[0]), parts[1], parts[2]] : [LEGACY_ITERATIONS, parts[0], parts[1]];
  if (!salt || !hash || !Number.isInteger(iterations)) return false;

  const expected = Buffer.from(hash, "hex");
  const actual = derive(password, salt, iterations);
  return expected.length === actual.length && crypto.timingSafeEqual(actual, expected);
}

/**
 * Generates an avatar URL using DiceBear based on name or email.
 */
export function generateAvatar(seed: string): string {
  const clean = encodeURIComponent(seed.trim().toLowerCase());
  return `https://api.dicebear.com/7.x/bottts/svg?seed=${clean}`;
}
