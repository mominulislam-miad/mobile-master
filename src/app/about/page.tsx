import type { Metadata } from "next";
import Link from "next/link";
import { STORE_CONFIG } from "@/config/store";

export const metadata: Metadata = {
  title: `About Us | ${STORE_CONFIG.name}`,
  description: `Learn about ${STORE_CONFIG.name} — mobile repair services and tested mobile accessories in Bangladesh.`,
  openGraph: {
    title: `About Us | ${STORE_CONFIG.name}`,
    description: `Mobile repair services and tested accessories in Bangladesh (${STORE_CONFIG.currency}).`,
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
          About the Shop
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
          {STORE_CONFIG.name}
        </h1>
      </div>

      <div className="space-y-6 rounded-[16px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-6 text-sm leading-relaxed text-[var(--text-secondary)] sm:p-8">
        <p>
          <strong className="text-[var(--text-primary)]">Shop Overview:</strong>{" "}
          [TO_BE_FILLED — Practical overview of technician experience, physical shop location, and focus on honest diagnostics and tested accessories.]
        </p>

        <div className="grid gap-4 border-t border-[var(--border-crisp)] pt-6 sm:grid-cols-2">
          <div className="rounded-[12px] border border-[var(--border-crisp)] bg-[var(--bg-page)] p-4">
            <h2 className="text-sm font-semibold text-[var(--text-primary)]">
              Mobile Repair Desk
            </h2>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Upfront repair estimates for Display, Battery, Charging Port, Motherboard/IC, and Water Damage with step-by-step ticket tracking.
            </p>
          </div>

          <div className="rounded-[12px] border border-[var(--border-crisp)] bg-[var(--bg-page)] p-4">
            <h2 className="text-sm font-semibold text-[var(--text-primary)]">
              Mobile Accessories Store
            </h2>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Cases, chargers, cables, power banks, audio, and screen protectors with clear device compatibility tags and Cash on Delivery (COD).
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/repair"
            className="rounded-[10px] bg-[var(--accent)] px-4 py-2.5 text-xs font-medium text-white hover:bg-[var(--accent-hover)]"
          >
            Book a Repair
          </Link>
          <Link
            href="/shop"
            className="rounded-[10px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-page)]"
          >
            Browse Accessories
          </Link>
        </div>
      </div>
    </div>
  );
}
