import { NextResponse } from "next/server";
import { getDemoServerStore } from "@/lib/server-store";
import { normalizeBdPhone, trackLookupSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const rawBody = await request.json();
    const parsed = trackLookupSchema.safeParse(rawBody);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid lookup input." },
        { status: 400 }
      );
    }

    const { type, referenceNumber, phone } = parsed.data;
    const refNormalized = referenceNumber.trim().toUpperCase();
    const store = getDemoServerStore();

    if (type === "order") {
      const order = store.orders.find(
        (o) =>
          o.orderNumber.toUpperCase() === refNormalized &&
          normalizeBdPhone(o.customerPhone) === phone
      );

      if (!order) {
        return NextResponse.json(
          { error: "No matching order found for that Order Number and phone." },
          { status: 404 }
        );
      }

      // Return only safe public fields
      return NextResponse.json({
        type: "order",
        orderNumber: order.orderNumber,
        status: order.orderStatus,
        grandTotalBdt: order.grandTotalBdt,
        paymentMethod: order.paymentMethod,
        courierName: order.courierName,
        trackingNumber: order.trackingNumber,
        items: order.items.map((i) => ({
          productName: i.productNameSnapshot,
          variantLabel: i.variantLabelSnapshot,
          quantity: i.quantity,
        })),
        createdAt: order.createdAt,
        updatedAt: order.updatedAt,
      });
    }

    const booking = store.repairBookings.find(
      (b) =>
        b.ticketNumber.toUpperCase() === refNormalized &&
        normalizeBdPhone(b.phone) === phone
    );

    if (!booking) {
      return NextResponse.json(
        {
          error:
            "No matching repair ticket found for that Ticket Number and phone.",
        },
        { status: 404 }
      );
    }

    // Never return internalNotes or raw phone
    return NextResponse.json({
      type: "repair",
      ticketNumber: booking.ticketNumber,
      deviceBrand: booking.deviceBrand,
      deviceModel: booking.deviceModel,
      issueType: booking.issueType,
      status: booking.status,
      estimatedPriceBdt: booking.estimatedPriceBdt,
      finalQuoteBdt: booking.finalQuoteBdt,
      publicNotes: booking.publicNotes,
      createdAt: booking.createdAt,
      updatedAt: booking.updatedAt,
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid tracking request." },
      { status: 400 }
    );
  }
}
