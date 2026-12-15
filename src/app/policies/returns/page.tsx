import type { Metadata } from "next";
import { PolicyLayout } from "@/components/layout/PolicyLayout";
import { STORE_CONFIG } from "@/config/store";

export const metadata: Metadata = {
  title: `Return & Refund Policy | ${STORE_CONFIG.name}`,
  description: `Return, replacement, and refund rules for mobile accessories at ${STORE_CONFIG.name}.`,
};

export default function ReturnsPolicyPage() {
  return (
    <PolicyLayout eyebrow="Store Policies" title="Return & Refund Policy">
      <section className="space-y-2">
        <h2 className="text-base font-semibold text-[var(--text-primary)]">
          1. Accessory Returns & Replacements
        </h2>
        <p>
          Accessories may be returned or replaced within {STORE_CONFIG.accessoryReturnDays} days if the item arrives damaged, defective, or does not match the ordered specification.
        </p>
        <p>
          Original packaging, invoice/order reference, and all included cables or accessories must be intact.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-semibold text-[var(--text-primary)]">
          2. How to Request a Return
        </h2>
        <p>
          Contact us via phone ({STORE_CONFIG.phone}) or WhatsApp ({STORE_CONFIG.whatsapp}) with your Order Number and a clear description or photo of the issue.
        </p>
      </section>
    </PolicyLayout>
  );
}
