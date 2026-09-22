import { NextResponse } from "next/server";
import { findUserByEmail } from "@/lib/user-store";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const email = searchParams.get("email");

    if (!email) {
      return NextResponse.json({ authenticated: false, user: null });
    }

    const user = await findUserByEmail(email.trim().toLowerCase());

    if (!user) {
      return NextResponse.json({ authenticated: false, user: null });
    }

    const safeUser = {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      avatar: user.avatar,
      createdAt: user.createdAt,
    };

    return NextResponse.json({ authenticated: true, user: safeUser });
  } catch (error: unknown) {
    return NextResponse.json({
      authenticated: false,
      error: error instanceof Error ? error.message : "Failed to fetch user session",
    });
  }
}
