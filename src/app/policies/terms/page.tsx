import type { Metadata } from "next";
import { PolicyLayout } from "@/components/layout/PolicyLayout";
import { STORE_CONFIG } from "@/config/store";

export const metadata: Metadata = {
  title: `Terms & Conditions | ${STORE_CONFIG.name}`,
  description: `Service and purchase terms for ${STORE_CONFIG.name}.`,
};

export default function TermsPolicyPage() {
  return (
    <PolicyLayout eyebrow="Store Policies" title="Terms & Conditions">
      <section className="space-y-2">
        <h2 className="text-base font-semibold text-[var(--text-primary)]">
          1. Repair Estimates & Diagnosis
        </h2>
        <p>
          Online repair prices are estimates. Complex issues such as Motherboard/IC or Water Damage require physical inspection before a final quote in BDT ({STORE_CONFIG.currencySymbol}) is confirmed.
        </p>
        <p>
          Customers are advised to back up personal data before submitting any device for hardware repair.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-semibold text-[var(--text-primary)]">
          2. Accessory Orders
        </h2>
        <p>
          All orders are subject to stock verification. Prices are listed in BDT ({STORE_CONFIG.currencySymbol}) and payable via Cash on Delivery (COD) upon parcel receipt.
        </p>
      </section>
    </PolicyLayout>
  );
}
