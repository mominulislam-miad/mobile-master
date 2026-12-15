import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/admin-auth";
import {
  getDemoServerStore,
  updateDemoRepairBooking,
} from "@/lib/server-store";

const updateRepairSchema = z.object({
  id: z.string().min(1),
  status: z
    .enum([
      "received",
      "diagnosing",
      "repairing",
      "ready",
      "delivered",
      "cancelled",
    ])
    .optional(),
  finalQuoteBdt: z.number().int().min(0).nullable().optional(),
  publicNotes: z.string().trim().max(300).nullable().optional(),
  internalNotes: z.string().trim().max(500).nullable().optional(),
});

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const store = getDemoServerStore();
  return NextResponse.json({ repairs: store.repairBookings });
}

export async function PATCH(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const raw = await request.json();
    const parsed = updateRepairSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid repair update." },
        { status: 400 }
      );
    }

    const updated = updateDemoRepairBooking(parsed.data.id, {
      status: parsed.data.status,
      finalQuoteBdt: parsed.data.finalQuoteBdt,
      publicNotes: parsed.data.publicNotes,
      internalNotes: parsed.data.internalNotes,
    });

    if (!updated) {
      return NextResponse.json(
        { error: "Repair booking not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ repair: updated });
  } catch {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  }
}
