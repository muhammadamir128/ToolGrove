import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, categoryId, description, email, useCase } = body;

    if (!name || !description) {
      return NextResponse.json(
        { success: false, error: "Tool name and description are required." },
        { status: 400 }
      );
    }

    const messageContent = `[TOOL REQUEST]\nCategory: ${categoryId || "General"}\nDescription: ${description}\nUse Case: ${useCase || "N/A"}\nRequested By: ${email || "Anonymous"}`;

    // Save as a ContactMessage in Neon DB with special status
    const message = await db.contactMessage.create({
      data: {
        name: email ? email.split("@")[0] : "Tool Requester",
        email: email || "requester@toolsgrove.com",
        subject: `Tool Request: ${name}`,
        message: messageContent,
        status: "NEW",
      },
    });

    try {
      await db.neonSyncLog.create({
        data: {
          event: "TOOL_REQUESTED",
          status: "SUCCESS",
          details: `New tool requested: ${name} (${categoryId})`,
          recordCount: 1,
        },
      });
    } catch {
      // non-blocking
    }

    return NextResponse.json({
      success: true,
      message: "Thank you! Your tool suggestion has been submitted to the admin team.",
      data: message,
    });
  } catch (error: unknown) {
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : "Failed to submit tool request." },
      { status: 500 }
    );
  }
}
