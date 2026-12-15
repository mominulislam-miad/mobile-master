import type { Metadata } from "next";
import { PolicyLayout } from "@/components/layout/PolicyLayout";
import { STORE_CONFIG } from "@/config/store";

export const metadata: Metadata = {
  title: `Privacy Policy | ${STORE_CONFIG.name}`,
  description: `How customer contact and order/repair data is handled by ${STORE_CONFIG.name}.`,
};

export default function PrivacyPolicyPage() {
  return (
    <PolicyLayout eyebrow="Store Policies" title="Privacy Policy">
      <section className="space-y-2">
        <h2 className="text-base font-semibold text-[var(--text-primary)]">
          1. Information We Collect
        </h2>
        <p>
          We collect only the minimum details needed to fulfill your repair booking or accessory order: your name, mobile number, delivery address (for orders), and device/issue details (for repairs).
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-semibold text-[var(--text-primary)]">
          2. How We Protect Your Data
        </h2>
        <p>
          Customer phone numbers, addresses, and internal technician notes are never published on public pages. Status lookups require both your unique reference number and your mobile number.
        </p>
      </section>
    </PolicyLayout>
  );
}
