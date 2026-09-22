import fs from "fs";
import path from "path";
import { hashPassword, generateAvatar } from "@/lib/auth-utils";

export interface UserRecord {
  id: string;
  email: string;
  name: string | null;
  password?: string | null;
  role: string;
  avatar: string | null;
  createdAt: string;
  updatedAt?: string;
}

const DB_DIR = path.join(process.cwd(), "db");
const USERS_FILE = path.join(DB_DIR, "users.json");

function getDefaultUsers(): UserRecord[] {
  const now = new Date().toISOString();
  return [
    {
      id: "usr_admin",
      email: "admin@toolsgrove.com",
      name: "ToolsGrove Admin",
      password: hashPassword("password123"),
      role: "ADMIN",
      avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=admin",
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "usr_user",
      email: "user@toolsgrove.com",
      name: "ToolsGrove User",
      password: hashPassword("password123"),
      role: "USER",
      avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=user1",
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "usr_demo",
      email: "demo.user@example.com",
      name: "Demo User",
      password: hashPassword("password123"),
      role: "USER",
      avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=demouser",
      createdAt: now,
      updatedAt: now,
    },
  ];
}

function readLocalUsers(): UserRecord[] {
  try {
    if (!fs.existsSync(DB_DIR)) {
      fs.mkdirSync(DB_DIR, { recursive: true });
    }
    if (!fs.existsSync(USERS_FILE)) {
      const defaults = getDefaultUsers();
      fs.writeFileSync(USERS_FILE, JSON.stringify(defaults, null, 2), "utf-8");
      return defaults;
    }
    const content = fs.readFileSync(USERS_FILE, "utf-8");
    const parsed = JSON.parse(content);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    const defaults = getDefaultUsers();
    fs.writeFileSync(USERS_FILE, JSON.stringify(defaults, null, 2), "utf-8");
    return defaults;
  } catch (err) {
    console.error("Error reading users.json:", err);
    return getDefaultUsers();
  }
}

function writeLocalUsers(users: UserRecord[]): void {
  try {
    if (!fs.existsSync(DB_DIR)) {
      fs.mkdirSync(DB_DIR, { recursive: true });
    }
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), "utf-8");
  } catch (err) {
    console.error("Error writing users.json:", err);
  }
}

export async function findUserByEmail(email: string): Promise<UserRecord | null> {
  const cleanEmail = email.trim().toLowerCase();

  // Try Prisma first if DATABASE_URL is configured
  if (process.env.DATABASE_URL && process.env.DATABASE_URL.trim() !== "") {
    try {
      const { db } = await import("@/lib/db");
      const user = await db.user.findUnique({
        where: { email: cleanEmail },
      });
      if (user) {
        return {
          id: user.id,
          email: user.email,
          name: user.name,
          password: user.password,
          role: user.role,
          avatar: user.avatar,
          createdAt: user.createdAt.toISOString(),
          updatedAt: user.updatedAt.toISOString(),
        };
      }
    } catch {
      // Prisma error or connection failure - fall back to local store
    }
  }

  // Fallback to local store
  const users = readLocalUsers();
  const match = users.find((u) => u.email.toLowerCase() === cleanEmail);
  return match || null;
}

export async function findUserById(id: string): Promise<UserRecord | null> {
  if (process.env.DATABASE_URL && process.env.DATABASE_URL.trim() !== "") {
    try {
      const { db } = await import("@/lib/db");
      const user = await db.user.findUnique({
        where: { id },
      });
      if (user) {
        return {
          id: user.id,
          email: user.email,
          name: user.name,
          password: user.password,
          role: user.role,
          avatar: user.avatar,
          createdAt: user.createdAt.toISOString(),
          updatedAt: user.updatedAt.toISOString(),
        };
      }
    } catch {
      // Fallback to local store
    }
  }

  const users = readLocalUsers();
  return users.find((u) => u.id === id) || null;
}

export async function createUser(data: {
  name: string;
  email: string;
  password?: string;
  role?: string;
  avatar?: string;
}): Promise<UserRecord> {
  const cleanEmail = data.email.trim().toLowerCase();
  const cleanName = (data.name || cleanEmail.split("@")[0]).trim();
  const hashedPassword = data.password ? hashPassword(data.password) : hashPassword("password123");
  const avatar = data.avatar || generateAvatar(cleanName || cleanEmail);
  const role = data.role || "USER";
  const now = new Date().toISOString();
  const id = `usr_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;

  const newUser: UserRecord = {
    id,
    email: cleanEmail,
    name: cleanName,
    password: hashedPassword,
    role,
    avatar,
    createdAt: now,
    updatedAt: now,
  };

  if (process.env.DATABASE_URL && process.env.DATABASE_URL.trim() !== "") {
    try {
      const { db } = await import("@/lib/db");
      const created = await db.user.create({
        data: {
          id,
          email: cleanEmail,
          name: cleanName,
          password: hashedPassword,
          role,
          avatar,
        },
      });
      return {
        id: created.id,
        email: created.email,
        name: created.name,
        password: created.password,
        role: created.role,
        avatar: created.avatar,
        createdAt: created.createdAt.toISOString(),
        updatedAt: created.updatedAt.toISOString(),
      };
    } catch {
      // fallback to local file
    }
  }

  const users = readLocalUsers();
  users.push(newUser);
  writeLocalUsers(users);

  return newUser;
}

export async function getAllUsers(search?: string): Promise<UserRecord[]> {
  if (process.env.DATABASE_URL && process.env.DATABASE_URL.trim() !== "") {
    try {
      const { db } = await import("@/lib/db");
      const where = search?.trim()
        ? {
            OR: [
              { name: { contains: search.trim(), mode: "insensitive" as const } },
              { email: { contains: search.trim(), mode: "insensitive" as const } },
            ],
          }
        : {};
      const users = await db.user.findMany({
        where,
        orderBy: { createdAt: "desc" },
      });
      return users.map((u) => ({
        id: u.id,
        email: u.email,
        name: u.name,
        password: u.password,
        role: u.role,
        avatar: u.avatar,
        createdAt: u.createdAt.toISOString(),
        updatedAt: u.updatedAt.toISOString(),
      }));
    } catch {
      // fallback to local file
    }
  }

  let users = readLocalUsers();
  if (search?.trim()) {
    const q = search.trim().toLowerCase();
    users = users.filter(
      (u) =>
        u.email.toLowerCase().includes(q) ||
        (u.name && u.name.toLowerCase().includes(q))
    );
  }
  return users;
}

export async function updateUser(
  id: string,
  data: { role?: string; name?: string }
): Promise<UserRecord | null> {
  if (process.env.DATABASE_URL && process.env.DATABASE_URL.trim() !== "") {
    try {
      const { db } = await import("@/lib/db");
      const updated = await db.user.update({
        where: { id },
        data,
      });
      return {
        id: updated.id,
        email: updated.email,
        name: updated.name,
        password: updated.password,
        role: updated.role,
        avatar: updated.avatar,
        createdAt: updated.createdAt.toISOString(),
        updatedAt: updated.updatedAt.toISOString(),
      };
    } catch {
      // fallback to local file
    }
  }

  const users = readLocalUsers();
  const idx = users.findIndex((u) => u.id === id);
  if (idx === -1) return null;

  users[idx] = {
    ...users[idx],
    ...(data.role ? { role: data.role } : {}),
    ...(data.name ? { name: data.name } : {}),
    updatedAt: new Date().toISOString(),
  };
  writeLocalUsers(users);
  return users[idx];
}

export async function deleteUser(id: string): Promise<boolean> {
  if (process.env.DATABASE_URL && process.env.DATABASE_URL.trim() !== "") {
    try {
      const { db } = await import("@/lib/db");
      await db.user.delete({ where: { id } });
      return true;
    } catch {
      // fallback to local file
    }
  }

  const users = readLocalUsers();
  const filtered = users.filter((u) => u.id !== id);
  if (filtered.length === users.length) return false;
  writeLocalUsers(filtered);
  return true;
}
