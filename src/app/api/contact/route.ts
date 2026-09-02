import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const messages = await db.contactMessage.findMany({
      orderBy: { createdAt: "desc" },
      take: 20,
    });
    return NextResponse.json({ success: true, messages });
  } catch (error: unknown) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to fetch messages" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, subject, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Name, email and message are required" }, { status: 400 });
    }

    const savedMessage = await db.contactMessage.create({
      data: {
        name,
        email,
        subject: subject || "General Inquiry",
        message,
        status: "NEW",
      },
    });

    await db.neonSyncLog.create({
      data: {
        event: "CONTACT_MESSAGE_RECEIVED",
        status: "SUCCESS",
        details: `Message from ${name} (${email}): ${subject || "General"}`,
        recordCount: 1,
      },
    });

    return NextResponse.json({ success: true, message: savedMessage });
  } catch (error: unknown) {
    console.error("Error saving contact message in Neon:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to save message" },
      { status: 500 }
    );
  }
}
