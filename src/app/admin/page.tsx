import Link from "next/link";
import { Package, ShoppingBag, Wrench } from "lucide-react";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { requireAdminSession } from "@/lib/admin-auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export default async function AdminOverviewPage() {
  const session = await requireAdminSession();
  const db=createSupabaseAdminClient();
  const [{count:products,error:pe},{count:orders,error:oe},{count:repairs,error:re}]=await Promise.all([
    db.from("products").select("id",{count:"exact",head:true}),
    db.from("orders").select("id",{count:"exact",head:true}),
    db.from("repair_bookings").select("id",{count:"exact",head:true}),
  ]);
  if(pe)throw new Error(`Could not load product count: ${pe.message}`);
  if(oe)throw new Error(`Could not load order count: ${oe.message}`);
  if(re)throw new Error(`Could not load repair count: ${re.message}`);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <AdminHeader email={session.email} />

      <h1 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
        Admin Workspace
      </h1>
      <p className="mt-1 text-sm text-[var(--text-secondary)]">
        Manage accessory inventory, COD orders, and mobile repair tickets.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <Link
          href="/admin/products"
          className="rounded-[16px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-[var(--accent)]"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-[var(--text-primary)]">
              Accessories
            </span>
            <ShoppingBag className="h-4 w-4 text-[var(--text-secondary)]" aria-hidden="true" />
          </div>
          <p className="tabular-nums mt-3 text-2xl font-semibold text-[var(--text-primary)]">
            {products ?? 0}
          </p>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Manage products, variants, tags & stock →
          </p>
        </Link>

        <Link
          href="/admin/orders"
          className="rounded-[16px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-[var(--accent)]"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-[var(--text-primary)]">
              Orders
            </span>
            <Package className="h-4 w-4 text-[var(--text-secondary)]" aria-hidden="true" />
          </div>
          <p className="tabular-nums mt-3 text-2xl font-semibold text-[var(--text-primary)]">
            {orders ?? 0}
          </p>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Update order status & courier tracking →
          </p>
        </Link>

        <Link
          href="/admin/repairs"
          className="rounded-[16px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-[var(--accent)]"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-[var(--text-primary)]">
              Repair Bookings
            </span>
            <Wrench className="h-4 w-4 text-[var(--text-secondary)]" aria-hidden="true" />
          </div>
          <p className="tabular-nums mt-3 text-2xl font-semibold text-[var(--text-primary)]">
            {repairs ?? 0}
          </p>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Update repair stages & technician notes →
          </p>
        </Link>
      </div>
    </div>
  );
}
