import { NextResponse } from "next/server";
import { requireAdmin, serverError } from "@/lib/api";
import { db } from "@/lib/db";

export async function GET() {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const messages = await db.contactMessage.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ success: true, messages });
  } catch (error: unknown) {
    return serverError("admin/messages", error, "Failed to fetch messages.");
  }
}

export async function PUT(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const body = await req.json();
    const { id, status } = body;

    if (!id || !["NEW", "READ", "IN_PROGRESS", "RESOLVED", "REPLIED", "ARCHIVED"].includes(status)) {
      return NextResponse.json({ success: false, error: "ID and status are required." }, { status: 400 });
    }

    const updated = await db.contactMessage.update({
      where: { id },
      data: { status },
    });

    return NextResponse.json({
      success: true,
      message: `Message status updated to ${status}.`,
      contactMessage: updated,
    });
  } catch (error: unknown) {
    return serverError("admin/messages", error, "Failed to update message.");
  }
}

export async function DELETE(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ success: false, error: "ID is required." }, { status: 400 });
    }

    await db.contactMessage.delete({ where: { id } });

    return NextResponse.json({
      success: true,
      message: "Message deleted successfully.",
    });
  } catch (error: unknown) {
    return serverError("admin/messages", error, "Failed to delete message.");
  }
}
