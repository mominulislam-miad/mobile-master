import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/admin-auth";
import {
  getDemoServerStore,
  updateDemoOrderStatus,
} from "@/lib/server-store";

const updateOrderSchema = z.object({
  id: z.string().min(1),
  orderStatus: z
    .enum([
      "pending",
      "confirmed",
      "processing",
      "shipped",
      "delivered",
      "cancelled",
    ])
    .optional(),
  courierName: z.string().trim().max(80).nullable().optional(),
  trackingNumber: z.string().trim().max(80).nullable().optional(),
});

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const store = getDemoServerStore();
  return NextResponse.json({ orders: store.orders });
}

export async function PATCH(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const raw = await request.json();
    const parsed = updateOrderSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid order update." },
        { status: 400 }
      );
    }

    const updated = updateDemoOrderStatus(parsed.data.id, {
      orderStatus: parsed.data.orderStatus,
      courierName: parsed.data.courierName,
      trackingNumber: parsed.data.trackingNumber,
    });

    if (!updated) {
      return NextResponse.json({ error: "Order not found." }, { status: 404 });
    }

    return NextResponse.json({ order: updated });
  } catch {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  }
}
