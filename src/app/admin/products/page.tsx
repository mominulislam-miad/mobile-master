import { AdminHeader } from "@/components/admin/AdminHeader";
import { AdminProductsClient } from "@/components/admin/AdminProductsClient";
import { requireAdminSession } from "@/lib/admin-auth";
import { getDemoServerStore } from "@/lib/server-store";

export default async function AdminProductsPage() {
  const session = await requireAdminSession();
  const store = getDemoServerStore();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <AdminHeader email={session.email} />
      <h1 className="mb-6 text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
        Manage Accessories & Stock
      </h1>
      <AdminProductsClient
        initialProducts={store.products}
        categories={store.categories}
      />
    </div>
  );
}
