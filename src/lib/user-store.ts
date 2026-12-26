import "server-only";
import type { User } from "@prisma/client";
import { db } from "@/lib/db";
import { generateAvatar, hashPassword } from "@/lib/auth-utils";

/** The only shape of a user that may leave the server (never includes the password hash). */
export function toPublicUser(user: User, role: string = "USER") {
  return {
    id: user.id,
    email: user.email,
    name: user.name || user.email.split("@")[0],
    role,
    avatar: user.avatar || generateAvatar(user.email),
    createdAt: user.createdAt.toISOString(),
  };
}

export function findUserByEmail(email: string) {
  return db.user.findUnique({ where: { email: email.trim().toLowerCase() } });
}

export function createUser(data: { name?: string; email: string; password: string }) {
  const email = data.email.trim().toLowerCase();
  const name = data.name?.trim() || email.split("@")[0];
  return db.user.create({
    data: { email, name, password: hashPassword(data.password), role: "USER", avatar: generateAvatar(name) },
  });
}
