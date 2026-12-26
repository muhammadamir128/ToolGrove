import { test } from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import { hashPassword, verifyPassword } from "../src/lib/auth-utils";
import { createToken, readToken } from "../src/lib/session";

process.env.AUTH_SECRET = "test-secret";
process.env.ADMIN_EMAIL = "admin@site.test";
process.env.ADMIN_PASSWORD = "a-long-admin-password";

test("passwords verify against their own hash only", () => {
  const stored = hashPassword("correct horse battery");
  assert.ok(verifyPassword("correct horse battery", stored));
  assert.ok(!verifyPassword("wrong", stored));
  assert.ok(!verifyPassword("anything", ""));
});

test("legacy salt:hash passwords still work", () => {
  const salt = "abc123";
  const hash = crypto.pbkdf2Sync("old-password", salt, 10_000, 64, "sha512").toString("hex");
  assert.ok(verifyPassword("old-password", `${salt}:${hash}`));
});

test("a session cookie cannot be edited", () => {
  const token = createToken({ uid: "u1", email: "user@site.test", role: "USER" });
  assert.equal(readToken(token)?.role, "USER");

  const [payload, signature] = token.split(".");
  const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf-8"));
  const forged = Buffer.from(JSON.stringify({ ...session, role: "ADMIN" })).toString("base64url");
  assert.equal(readToken(`${forged}.${signature}`), null);
  assert.equal(readToken(undefined), null);
});

test("admin rights end when the configured admin changes", () => {
  const token = createToken({ uid: "admin", email: "admin@site.test", role: "ADMIN" });
  assert.equal(readToken(token)?.role, "ADMIN");
  process.env.ADMIN_EMAIL = "someone-else@site.test";
  assert.equal(readToken(token), null);
  process.env.ADMIN_EMAIL = "admin@site.test";
});
