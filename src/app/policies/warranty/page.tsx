import type { Metadata } from "next";
import { PolicyLayout } from "@/components/layout/PolicyLayout";
import { STORE_CONFIG } from "@/config/store";

export const metadata: Metadata = {
  title: `Repair & Product Warranty Policy | ${STORE_CONFIG.name}`,
  description: `Service warranty for mobile repairs and replacement warranty for accessories at ${STORE_CONFIG.name}.`,
};

export default function WarrantyPolicyPage() {
  return (
    <PolicyLayout eyebrow="Store Policies" title="Warranty Policy">
      <section className="space-y-2">
        <h2 className="text-base font-semibold text-[var(--text-primary)]">
          1. Mobile Repair Service Warranty
        </h2>
        <p>
          Warranty coverage and duration for replaced parts (including displays, batteries, and charging ports) are confirmed by the shop before repair work begins. Please keep the job sheet or receipt.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-semibold text-[var(--text-primary)]">
          2. Accessory Warranty
        </h2>
        <p>
          Any accessory warranty or replacement terms are confirmed at the time of purchase and should be shown on the receipt or product listing.
        </p>
      </section>
    </PolicyLayout>
  );
}
