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
          Replaced parts (displays, batteries, charging ports) carry a {STORE_CONFIG.repairWarrantyDays} days service warranty covering functional defects in the replaced component.
        </p>
        <p>
          Warranty does not cover physical impact, cracked glass after handover, liquid/water damage, or third-party tampering.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-semibold text-[var(--text-primary)]">
          2. Accessory Warranty
        </h2>
        <p>
          Eligible accessories carry a {STORE_CONFIG.accessoryReturnDays} days replacement warranty against manufacturing defects, as stated on each product page.
        </p>
      </section>
    </PolicyLayout>
  );
}
