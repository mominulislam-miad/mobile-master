import type { Metadata } from "next";
import { RepairEstimatorClient } from "@/components/repair/RepairEstimatorClient";
import { getRepairServices } from "@/lib/catalog";
import { STORE_CONFIG } from "@/config/store";

export const metadata: Metadata = {
  title: `Mobile Repair Estimator & Booking | ${STORE_CONFIG.name}`,
  description:
    "Check smartphone repair estimates in BDT (৳), turnaround times, and book a repair ticket online.",
  openGraph: {
    title: `Mobile Repair Estimator & Booking | ${STORE_CONFIG.name}`,
    description:
      "Select your phone brand, model, and issue for transparent repair estimates and online ticket booking.",
    type: "website",
  },
};

export default async function RepairPage() {
  const { services, isDemoMode } = await getRepairServices();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div className="mb-8 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
          Mobile Repair Desk
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
          Repair Estimate & Booking
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
          Select your device brand, model, and issue to see transparent estimated pricing in BDT ({STORE_CONFIG.currencySymbol}) and turnaround time before booking.
        </p>
      </div>

      <RepairEstimatorClient services={services} isDemoMode={isDemoMode} />
    </div>
  );
}
