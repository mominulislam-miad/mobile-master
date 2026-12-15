import Link from "next/link";
import { Package, ShoppingBag, Wrench } from "lucide-react";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { requireAdminSession } from "@/lib/admin-auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { DataLoadError } from "@/components/ui/DataLoadError";
import { getSupabaseErrorMessage } from "@/lib/supabase/error-message";

export default async function AdminOverviewPage() {
  const session = await requireAdminSession();
  let products=0,orders=0,repairs=0,errorMessage:string|null=null;
  try {
    const db=createSupabaseAdminClient();
    const results=await Promise.all([
      db.from("products").select("id",{count:"exact",head:true}),
      db.from("orders").select("id",{count:"exact",head:true}),
      db.from("repair_bookings").select("id",{count:"exact",head:true}),
    ]);
    const failure=results.find(result=>result.error)?.error;
    if(failure)throw failure;
    products=results[0].count??0;orders=results[1].count??0;repairs=results[2].count??0;
  } catch(error) {
    errorMessage=getSupabaseErrorMessage(error);
    console.error("[admin] Failed to load dashboard counts:",errorMessage);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <AdminHeader email={session.email} />
      {errorMessage&&<DataLoadError message={errorMessage} />}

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
            {products}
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
            {orders}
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
            {repairs}
          </p>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Update repair stages & technician notes →
          </p>
        </Link>
      </div>
    </div>
  );
}
