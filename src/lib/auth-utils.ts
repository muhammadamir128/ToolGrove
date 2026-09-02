import crypto from "crypto";

/**
 * Hashes a plaintext password with a random salt using PBKDF2.
 */
export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto
    .pbkdf2Sync(password, salt, 10000, 64, "sha512")
    .toString("hex");
  return `${salt}:${hash}`;
}

/**
 * Verifies a plaintext password against a stored salt:hash string.
 */
export function verifyPassword(password: string, storedHash: string): boolean {
  if (!storedHash || !storedHash.includes(":")) return false;
  const [salt, originalHash] = storedHash.split(":");
  const hash = crypto
    .pbkdf2Sync(password, salt, 10000, 64, "sha512")
    .toString("hex");
  return crypto.timingSafeEqual(
    Buffer.from(hash, "hex"),
    Buffer.from(originalHash, "hex")
  );
}

/**
 * Generates an avatar URL using DiceBear based on name or email.
 */
export function generateAvatar(seed: string): string {
  const clean = encodeURIComponent(seed.trim().toLowerCase());
  return `https://api.dicebear.com/7.x/bottts/svg?seed=${clean}`;
}
