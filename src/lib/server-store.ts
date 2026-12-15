import crypto from "crypto";
import {
  DEMO_CATEGORIES,
  DEMO_PRODUCTS,
  DEMO_REPAIR_SERVICES,
} from "@/data/demo-seed";
import type {
  Category,
  OrderRecord,
  OrderStatus,
  ProductWithDetails,
  RepairBookingRecord,
  RepairStatus,
} from "@/types/store";

interface DemoServerState {
  categories: Category[];
  products: ProductWithDetails[];
  orders: OrderRecord[];
  repairBookings: RepairBookingRecord[];
}

const globalForStore = globalThis as unknown as {
  __mobileStoreDemoState?: DemoServerState;
};

function createInitialState(): DemoServerState {
  const now = new Date().toISOString();
  return {
    categories: structuredClone(DEMO_CATEGORIES),
    products: structuredClone(DEMO_PRODUCTS),
    orders: [
      {
        id: "ord-demo-1",
        orderNumber: "ORD-SAMPLE1001",
        customerName: "Sample Customer",
        customerPhone: "01700000001",
        deliveryArea: "inside_dhaka",
        deliveryAddress: "Sample Address, Khulna",
        customerNote: "Call before delivery",
        subtotalBdt: 1450,
        deliveryFeeBdt: 70,
        grandTotalBdt: 1520,
        paymentMethod: "cod",
        paymentStatus: "unpaid",
        orderStatus: "confirmed",
        courierName: null,
        trackingNumber: null,
        items: [
          {
            id: "oi-demo-1",
            variantId: "var-20w-white",
            productNameSnapshot: "20W USB-C PD Wall Charger",
            variantLabelSnapshot: "20W / White (UK/BD 3-Pin)",
            unitPriceBdt: 1450,
            quantity: 1,
            lineTotalBdt: 1450,
          },
        ],
        createdAt: now,
        updatedAt: now,
      },
    ],
    repairBookings: [
      {
        id: "rpr-demo-1",
        ticketNumber: "RPR-SAMPLE2001",
        customerName: "Sample Repair Customer",
        phone: "01700000002",
        deviceBrand: "Apple",
        deviceModel: "iPhone 13",
        issueType: "Battery",
        issueNotes: "Battery drains quickly below 20%",
        estimatedPriceBdt: 4800,
        finalQuoteBdt: 4800,
        publicNotes: "Battery replacement in progress; testing charge cycle.",
        internalNotes: "Sample internal technician note (never exposed publicly).",
        status: "repairing",
        createdAt: now,
        updatedAt: now,
      },
    ],
  };
}

export function getDemoServerStore(): DemoServerState {
  if (!globalForStore.__mobileStoreDemoState) {
    globalForStore.__mobileStoreDemoState = createInitialState();
  }
  return globalForStore.__mobileStoreDemoState;
}

export function generateUnguessableRef(prefix: "ORD" | "RPR"): string {
  const token = crypto.randomBytes(4).toString("hex").toUpperCase();
  return `${prefix}-${token}`;
}

export function getDemoRepairServices() {
  return DEMO_REPAIR_SERVICES.filter((s) => s.active);
}

export function updateDemoOrderStatus(
  id: string,
  updates: {
    orderStatus?: OrderStatus;
    courierName?: string | null;
    trackingNumber?: string | null;
  }
): OrderRecord | null {
  const store = getDemoServerStore();
  const order = store.orders.find((o) => o.id === id);
  if (!order) return null;

  if (updates.orderStatus) order.orderStatus = updates.orderStatus;
  if (updates.courierName !== undefined) order.courierName = updates.courierName;
  if (updates.trackingNumber !== undefined) {
    order.trackingNumber = updates.trackingNumber;
  }
  order.updatedAt = new Date().toISOString();
  return order;
}

export function updateDemoRepairBooking(
  id: string,
  updates: {
    status?: RepairStatus;
    finalQuoteBdt?: number | null;
    publicNotes?: string | null;
    internalNotes?: string | null;
  }
): RepairBookingRecord | null {
  const store = getDemoServerStore();
  const booking = store.repairBookings.find((b) => b.id === id);
  if (!booking) return null;

  if (updates.status) booking.status = updates.status;
  if (updates.finalQuoteBdt !== undefined) {
    booking.finalQuoteBdt = updates.finalQuoteBdt;
  }
  if (updates.publicNotes !== undefined) {
    booking.publicNotes = updates.publicNotes;
  }
  if (updates.internalNotes !== undefined) {
    booking.internalNotes = updates.internalNotes;
  }
  booking.updatedAt = new Date().toISOString();
  return booking;
}
