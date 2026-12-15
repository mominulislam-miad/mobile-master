import { AdminHeader } from "@/components/admin/AdminHeader";
import { AdminOrdersClient } from "@/components/admin/AdminOrdersClient";
import { requireAdminSession } from "@/lib/admin-auth";
import { getDemoServerStore } from "@/lib/server-store";

export default async function AdminOrdersPage() {
  const session = await requireAdminSession();
  const store = getDemoServerStore();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <AdminHeader email={session.email} />
      <h1 className="mb-6 text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
        Manage Accessory Orders
      </h1>
      <AdminOrdersClient initialOrders={store.orders} />
    </div>
  );
}
