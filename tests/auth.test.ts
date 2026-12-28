import { test } from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import { hashPassword, verifyPassword } from "../src/lib/auth-utils";
import { createToken, readToken } from "../src/lib/session";
import { confirmError, emailError, nameError, newPasswordError } from "../src/lib/auth-validation";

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

test("registration needs a real name, email and strong password", () => {
  for (const name of ["", "  ", "A", "1234", "user@123"]) assert.ok(nameError(name), name);
  for (const name of ["Amir", "Muhammad Amir", "O'Brien-Smith Jr.", "محمد عامر"]) assert.equal(nameError(name), undefined, name);

  for (const email of ["", "amir", "amir@site", "a..b@site.com", "a b@site.com", ".a@site.com"]) assert.ok(emailError(email), email);
  assert.equal(emailError(" Amir.Ali+tools@mail.example.co "), undefined);

  for (const password of ["", "Ab1", "abcdefg1", "ABCDEFG1", "Abcdefgh"]) assert.ok(newPasswordError(password), password);
  assert.equal(newPasswordError("Abcdefg1"), undefined);

  assert.ok(confirmError("Abcdefg1", ""));
  assert.ok(confirmError("Abcdefg1", "Abcdefg2"));
  assert.equal(confirmError("Abcdefg1", "Abcdefg1"), undefined);
});
