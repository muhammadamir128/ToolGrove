import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { hashPassword, generateAvatar } from "@/lib/auth-utils";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, password } = body;

    // Validation
    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!password || password.length < 6) {
      return NextResponse.json(
        { success: false, error: "Password must be at least 6 characters long." },
        { status: 400 }
      );
    }

    const cleanEmail = email.trim().toLowerCase();
    const cleanName = (name || cleanEmail.split("@")[0]).trim();

    // Check if user already exists in Neon DB
    const existingUsers = await db.$queryRaw<Array<{ id: string }>>`
      SELECT "id" FROM "User" WHERE "email" = ${cleanEmail} LIMIT 1
    `;

    if (existingUsers && existingUsers.length > 0) {
      return NextResponse.json(
        { success: false, error: "An account with this email already exists. Please sign in." },
        { status: 409 }
      );
    }

    // Hash password & generate avatar
    const hashedPassword = hashPassword(password);
    const avatar = generateAvatar(cleanName || cleanEmail);
    const id = `usr_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;

    // Insert directly into Neon PostgreSQL
    await db.$executeRaw`
      INSERT INTO "User" ("id", "email", "name", "password", "role", "avatar", "createdAt", "updatedAt")
      VALUES (${id}, ${cleanEmail}, ${cleanName}, ${hashedPassword}, 'USER', ${avatar}, NOW(), NOW())
    `;

    const newUser = {
      id,
      email: cleanEmail,
      name: cleanName,
      role: "USER",
      avatar,
      createdAt: new Date(),
    };

    // Log registration event to Neon
    try {
      await db.neonSyncLog.create({
        data: {
          event: "USER_REGISTERED",
          status: "SUCCESS",
          details: `New user registered: ${cleanEmail}`,
          recordCount: 1,
        },
      });
    } catch {
      // non-blocking
    }

    return NextResponse.json({
      success: true,
      message: "Account created successfully!",
      user: newUser,
    });
  } catch (error: unknown) {
    console.error("Register Error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Failed to register account.",
      },
      { status: 500 }
    );
  }
}
