import { NextResponse } from "next/server";
import { z } from "zod";
import { fail, isPrismaError, parseBody, requireAdmin, serverError } from "@/lib/api";
import { db } from "@/lib/db";

const updateSchema = z.object({
  id: z.string().trim().min(1, "ID is required.").max(120),
  status: z.enum(["PENDING", "PLANNED", "IN_PROGRESS", "BUILT", "DECLINED"]),
});

export async function GET() {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const requests = await db.toolRequest.findMany({
      orderBy: { createdAt: "desc" },
      take: 300,
    });
    return NextResponse.json({ success: true, requests });
  } catch (err) {
    return serverError("admin/tool-requests:get", err, "Failed to load tool requests.");
  }
}

export async function PUT(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  const { data, error } = await parseBody(req, updateSchema);
  if (error) return error;

  try {
    const updated = await db.toolRequest.update({
      where: { id: data.id },
      data: { status: data.status },
    });
    return NextResponse.json({
      success: true,
      request: updated,
      message: `Request marked as ${data.status}.`,
    });
  } catch (err) {
    if (isPrismaError(err, "P2025")) return fail("Tool request not found.", 404);
    return serverError("admin/tool-requests:put", err, "Failed to update tool request.");
  }
}

export async function DELETE(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  const id = new URL(req.url).searchParams.get("id")?.trim();
  if (!id) return fail("ID is required.");

  try {
    await db.toolRequest.delete({ where: { id } });
    return NextResponse.json({ success: true, message: "Tool request deleted." });
  } catch (err) {
    if (isPrismaError(err, "P2025")) return fail("Tool request not found.", 404);
    return serverError("admin/tool-requests:delete", err, "Failed to delete tool request.");
  }
}
