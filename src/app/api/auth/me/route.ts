import { NextResponse } from "next/server";
import { getSession } from "@/lib/session";
import { generateAvatar } from "@/lib/auth-utils";
import { findUserByEmail, toPublicUser } from "@/lib/user-store";

const signedOut = () => NextResponse.json({ authenticated: false, user: null });

export async function GET() {
  const session = await getSession();
  if (!session) return signedOut();

  if (session.role === "ADMIN") {
    return NextResponse.json({
      authenticated: true,
      user: {
        id: session.uid,
        email: session.email,
        name: "Administrator",
        role: "ADMIN",
        avatar: generateAvatar("admin"),
      },
    });
  }

  try {
    const record = await findUserByEmail(session.email);
    return record && record.id === session.uid
      ? NextResponse.json({ authenticated: true, user: toPublicUser(record) })
      : signedOut();
  } catch (error) {
    console.error("[api] me:", error);
    return signedOut();
  }
}
