import type { Metadata } from "next";
import { PolicyLayout } from "@/components/layout/PolicyLayout";
import { STORE_CONFIG } from "@/config/store";

export const metadata: Metadata = {
  title: `Delivery Policy | ${STORE_CONFIG.name}`,
  description: `Nationwide Cash on Delivery (COD) shipping policy in Bangladesh for ${STORE_CONFIG.name}.`,
};

export default function DeliveryPolicyPage() {
  return (
    <PolicyLayout eyebrow="Store Policies" title="Delivery Policy">
      <section className="space-y-2">
        <h2 className="text-base font-semibold text-[var(--text-primary)]">
          1. Delivery Zones & Fees (BDT {STORE_CONFIG.currencySymbol})
        </h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Delivery charges and estimated delivery times are confirmed at checkout based on the destination and courier availability.
          </li>
          <li>
            For delivery outside Khulna, contact {STORE_CONFIG.name} to confirm service availability, charges, and delivery estimate before placing an order.
          </li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-semibold text-[var(--text-primary)]">
          2. Cash on Delivery (COD)
        </h2>
        <p>
          All accessory orders support Cash on Delivery (COD). Please keep your phone reachable so the courier can coordinate delivery.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-semibold text-[var(--text-primary)]">
          3. Order Tracking
        </h2>
        <p>
          Once dispatched, courier name and tracking details are added to your order and can be viewed on the Track page using your Order Number and phone number.
        </p>
      </section>
    </PolicyLayout>
  );
}
