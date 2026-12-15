import type { Metadata } from "next";
import { RepairEstimatorClient } from "@/components/repair/RepairEstimatorClient";
import { getRepairServices } from "@/lib/catalog";
import { STORE_CONFIG } from "@/config/store";
import { DataLoadError } from "@/components/ui/DataLoadError";

export const metadata: Metadata = {
  title: `Mobile Repair & Phone Unlock | ${STORE_CONFIG.name}`,
  description:
    "Mobile phone repair estimates, repair booking, and country, FRP, and network unlock enquiries in Khulna.",
  openGraph: {
    title: `Mobile Repair & Phone Unlock | ${STORE_CONFIG.name}`,
    description:
      "Explore mobile repair and phone unlock services at MOBILE MASTER in Khalishpur, Khulna.",
    type: "website",
  },
};

export const dynamic = "force-dynamic";

export default async function RepairPage() {
  const { services, isDemoMode, error } = await getRepairServices();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div className="mb-8 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
          Mobile Repair Desk
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
          Mobile Repair & Phone Unlock
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
          Get help with display, battery, charging port, and motherboard/IC faults, or ask about country, FRP, and network unlocking. Estimates and turnaround are confirmed against your exact device.
        </p>
      </div>
      {error&&<DataLoadError message={error} />}
      <div className="mb-8 grid gap-4 md:grid-cols-2">
        <section className="rounded-[16px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent)]">01 · Mobile Repair</p>
          <h2 className="mt-1 text-lg font-semibold">Repair your phone</h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">Display replacement, battery replacement, charging port repair, and motherboard/IC diagnosis.</p>
        </section>
        <section id="phone-unlock" className="scroll-mt-24 rounded-[16px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent)]">02 · Phone Unlock</p>
          <h2 className="mt-1 text-lg font-semibold">Country, FRP & network unlock</h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">Ask about country/region restrictions, FRP lock, and carrier/network unlock. Device ownership and eligibility checks may apply; quote and timing are confirmed after checking the device.</p>
          <a href={STORE_CONFIG.whatsappUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex text-sm font-semibold text-[var(--accent)] hover:underline">Ask about phone unlock on WhatsApp ↗</a>
        </section>
      </div>

      <RepairEstimatorClient services={services} isDemoMode={isDemoMode} />
    </div>
  );
}
