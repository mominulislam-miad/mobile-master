import type { Metadata } from "next";
import { STORE_CONFIG } from "@/config/store";

export const metadata: Metadata = {
  title: `Frequently Asked Questions | ${STORE_CONFIG.name}`,
  description:
    "Common questions about smartphone repair estimates, turnaround time, Cash on Delivery (COD), and warranties.",
  openGraph: {
    title: `FAQ | ${STORE_CONFIG.name}`,
    description:
      "Answers on mobile repair booking, ticket tracking, and COD accessory delivery in Bangladesh.",
    type: "website",
  },
};

const FAQ_ITEMS = [
  {
    q: "Do I need an account to book a repair or order accessories?",
    a: "No. Both repair bookings and accessory orders support Guest Checkout with just your name and Bangladesh mobile number.",
  },
  {
    q: "How does pricing work for Motherboard/IC or Water Damage repairs?",
    a: "Board-level and liquid damage repairs require physical inspection first. Our technician confirms the final quote in BDT (৳) before starting repair work.",
  },
  {
    q: "How can I track my repair or accessory order?",
    a: "Visit the Track page and enter your Repair Ticket ID (e.g., RPR-XXXXXX) or Order Number (e.g., ORD-XXXXXX) along with the phone number used during booking or checkout.",
  },
  {
    q: "What payment methods are accepted?",
    a: "Accessory orders are Cash on Delivery (COD) nationwide. Repair payments are settled at the shop after testing your repaired device.",
  },
  {
    q: "How long is the repair and accessory warranty?",
    a: `Repair service warranty is ${STORE_CONFIG.repairWarrantyDays} days on replaced parts (excluding physical impact or liquid damage). Accessory replacement warranty is ${STORE_CONFIG.accessoryReturnDays} days for manufacturing defects.`,
  },
] as const;

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
          Help Center
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
          Frequently Asked Questions
        </h1>
      </div>

      <div className="space-y-4">
        {FAQ_ITEMS.map((item) => (
          <div
            key={item.q}
            className="rounded-[16px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-5 sm:p-6"
          >
            <h2 className="text-base font-semibold text-[var(--text-primary)]">
              {item.q}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {item.a}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
