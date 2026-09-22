import { NextResponse } from "next/server";
import { findUserByEmail, createUser } from "@/lib/user-store";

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

    // Check if user already exists
    const existing = await findUserByEmail(cleanEmail);
    if (existing) {
      return NextResponse.json(
        { success: false, error: "An account with this email already exists. Please sign in." },
        { status: 409 }
      );
    }

    // Create new user (automatically handles DB or local JSON storage)
    const newUser = await createUser({
      name: cleanName,
      email: cleanEmail,
      password,
      role: "USER",
    });

    const safeUser = {
      id: newUser.id,
      email: newUser.email,
      name: newUser.name,
      role: newUser.role,
      avatar: newUser.avatar,
      createdAt: newUser.createdAt,
    };

    return NextResponse.json({
      success: true,
      message: "Account created successfully!",
      user: safeUser,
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
