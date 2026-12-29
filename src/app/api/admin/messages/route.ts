import { NextResponse } from "next/server";
import { z } from "zod";
import { fail, isPrismaError, parseBody, requireAdmin, serverError } from "@/lib/api";
import { db } from "@/lib/db";

const updateSchema = z.object({
  id: z.string().trim().min(1, "ID is required.").max(120),
  status: z.enum(["NEW", "READ", "IN_PROGRESS", "RESOLVED", "REPLIED", "ARCHIVED"]),
});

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

  const { data, error } = await parseBody(req, updateSchema);
  if (error) return error;

  try {
    const updated = await db.contactMessage.update({
      where: { id: data.id },
      data: { status: data.status },
    });

    return NextResponse.json({
      success: true,
      message: `Message status updated to ${data.status}.`,
      contactMessage: updated,
    });
  } catch (err: unknown) {
    if (isPrismaError(err, "P2025")) return fail("Message not found.", 404);
    return serverError("admin/messages", err, "Failed to update message.");
  }
}

export async function DELETE(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  const id = new URL(req.url).searchParams.get("id")?.trim();
  if (!id) return fail("ID is required.");

  try {
    await db.contactMessage.delete({ where: { id } });

    return NextResponse.json({
      success: true,
      message: "Message deleted successfully.",
    });
  } catch (err: unknown) {
    if (isPrismaError(err, "P2025")) return fail("Message not found.", 404);
    return serverError("admin/messages", err, "Failed to delete message.");
  }
}
