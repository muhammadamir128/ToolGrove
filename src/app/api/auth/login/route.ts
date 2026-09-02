import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { verifyPassword } from "@/lib/auth-utils";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: "Email and password are required." },
        { status: 400 }
      );
    }

    const cleanEmail = email.trim().toLowerCase();

    // Query user directly from Neon DB
    const users = await db.$queryRaw<
      Array<{
        id: string;
        email: string;
        name: string | null;
        password: string | null;
        role: string;
        avatar: string | null;
        createdAt: Date;
      }>
    >`
      SELECT "id", "email", "name", "password", "role", "avatar", "createdAt"
      FROM "User"
      WHERE "email" = ${cleanEmail}
      LIMIT 1
    `;

    const user = users && users.length > 0 ? users[0] : null;

    if (!user) {
      return NextResponse.json(
        { success: false, error: "Invalid email or password. Please try again." },
        { status: 401 }
      );
    }

    // If user has no password set (e.g. seeded demo user), allow demo password
    let isValid = false;
    if (!user.password) {
      isValid = password.length >= 6;
    } else {
      isValid = verifyPassword(password, user.password);
    }

    if (!isValid) {
      return NextResponse.json(
        { success: false, error: "Invalid email or password. Please try again." },
        { status: 401 }
      );
    }

    // Return safe user object
    const safeUser = {
      id: user.id,
      email: user.email,
      name: user.name || user.email.split("@")[0],
      role: user.role,
      avatar: user.avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(user.email)}`,
      createdAt: user.createdAt,
    };

    return NextResponse.json({
      success: true,
      message: `Welcome back, ${safeUser.name}!`,
      user: safeUser,
    });
  } catch (error: unknown) {
    console.error("Login Error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Failed to sign in.",
      },
      { status: 500 }
    );
  }
}
