import { NextResponse } from "next/server";
import {
  generateUnguessableRef,
  getDemoServerStore,
} from "@/lib/server-store";
import { createOrderSchema, DELIVERY_FEES_BDT } from "@/lib/validation";
import type { OrderItemRecord, OrderRecord } from "@/types/store";

export async function POST(request: Request) {
  try {
    const rawBody = await request.json();
    const parsed = createOrderSchema.safeParse(rawBody);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ??
            "Please check your checkout details.",
        },
        { status: 400 }
      );
    }

    const {
      customerName,
      customerPhone,
      deliveryArea,
      deliveryAddress,
      customerNote,
      paymentMethod,
      items,
    } = parsed.data;

    const store = getDemoServerStore();

    // Server-side price & stock verification (never trust client prices or totals)
    const verifiedItems: OrderItemRecord[] = [];
    const stockDeductions: Array<{ variantId: string; quantity: number }> = [];
    let subtotalBdt = 0;

    for (const reqItem of items) {
      let matchedProductName: string | null = null;
      let matchedVariant = null;

      for (const product of store.products) {
        if (!product.published) continue;
        const found = product.variants.find(
          (v) => v.id === reqItem.variantId && v.active
        );
        if (found) {
          matchedProductName = product.name;
          matchedVariant = found;
          break;
        }
      }

      if (!matchedVariant || !matchedProductName) {
        return NextResponse.json(
          { error: "One or more selected items are no longer available." },
          { status: 400 }
        );
      }

      if (matchedVariant.stockQuantity < reqItem.quantity) {
        return NextResponse.json(
          {
            error: `Insufficient stock for ${matchedProductName} (${matchedVariant.label}). Available: ${matchedVariant.stockQuantity}.`,
          },
          { status: 409 }
        );
      }

      const lineTotalBdt = matchedVariant.priceBdt * reqItem.quantity;
      subtotalBdt += lineTotalBdt;

      verifiedItems.push({
        id: `oi-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        variantId: matchedVariant.id,
        productNameSnapshot: matchedProductName,
        variantLabelSnapshot: matchedVariant.label,
        unitPriceBdt: matchedVariant.priceBdt,
        quantity: reqItem.quantity,
        lineTotalBdt,
      });

      stockDeductions.push({
        variantId: matchedVariant.id,
        quantity: reqItem.quantity,
      });
    }

    // Deduct stock after all items pass validation
    for (const deduction of stockDeductions) {
      for (const product of store.products) {
        const variant = product.variants.find(
          (v) => v.id === deduction.variantId
        );
        if (variant) {
          variant.stockQuantity -= deduction.quantity;
        }
      }
    }

    const deliveryFeeBdt = DELIVERY_FEES_BDT[deliveryArea];
    const grandTotalBdt = subtotalBdt + deliveryFeeBdt;
    const orderNumber = generateUnguessableRef("ORD");
    const now = new Date().toISOString();

    const order: OrderRecord = {
      id: `ord-${Date.now()}`,
      orderNumber,
      customerName,
      customerPhone,
      deliveryArea,
      deliveryAddress,
      customerNote: customerNote || null,
      subtotalBdt,
      deliveryFeeBdt,
      grandTotalBdt,
      paymentMethod,
      paymentStatus: "unpaid",
      orderStatus: "pending",
      courierName: null,
      trackingNumber: null,
      items: verifiedItems,
      createdAt: now,
      updatedAt: now,
    };

    store.orders.unshift(order);

    return NextResponse.json(
      {
        orderNumber: order.orderNumber,
        subtotalBdt: order.subtotalBdt,
        deliveryFeeBdt: order.deliveryFeeBdt,
        grandTotalBdt: order.grandTotalBdt,
        deliveryArea: order.deliveryArea,
        orderStatus: order.orderStatus,
        createdAt: order.createdAt,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid checkout request." },
      { status: 400 }
    );
  }
}
