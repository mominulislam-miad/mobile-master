import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { STORE_CONFIG } from "@/config/store";

interface OrderSuccessPageProps {
  searchParams: Promise<{ order?: string; total?: string }>;
}

export default async function OrderSuccessPage({
  searchParams,
}: OrderSuccessPageProps) {
  const { order, total } = await searchParams;
  const orderNumber = order ?? "Pending Reference";
  const totalAmount = total ? Number(total) : null;

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-[20px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 h-6 w-6 shrink-0 text-[var(--status-success-text)]"
            aria-hidden="true"
          />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--status-success-text)]">
              Order Placed (COD)
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
              Order Reference:{" "}
              <span className="tabular-nums">{orderNumber}</span>
            </h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Save this reference number along with your phone number to track your delivery status.
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-[14px] border border-[var(--border-crisp)] bg-[var(--bg-page)] p-4 text-sm">
          <div className="flex justify-between">
            <span className="text-[var(--text-secondary)]">Payment Method</span>
            <span className="font-medium text-[var(--text-primary)]">
              Cash on Delivery (COD)
            </span>
          </div>
          {totalAmount !== null && !Number.isNaN(totalAmount) && (
            <div className="mt-2 flex justify-between">
              <span className="text-[var(--text-secondary)]">
                Payable on Delivery
              </span>
              <span className="tabular-nums font-semibold text-[var(--text-primary)]">
                {STORE_CONFIG.currencySymbol}{" "}
                {totalAmount.toLocaleString("en-BD")}
              </span>
            </div>
          )}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/track"
            className="rounded-[10px] bg-[var(--accent)] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
          >
            Track Order Status
          </Link>
          <Link
            href="/shop"
            className="rounded-[10px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-page)]"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
