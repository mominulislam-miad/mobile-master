import { AdminHeader } from "@/components/admin/AdminHeader";
import { AdminOrdersClient } from "@/components/admin/AdminOrdersClient";
import { requireAdminSession } from "@/lib/admin-auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import type { OrderRecord } from "@/types/store";
import { DataLoadError } from "@/components/ui/DataLoadError";
import { getSupabaseErrorMessage } from "@/lib/supabase/error-message";

type DbOrderItem={id:string;variant_id:string|null;product_name_snapshot:string;variant_label_snapshot:string;unit_price_bdt:number;quantity:number;line_total_bdt:number};

export default async function AdminOrdersPage() {
  const session = await requireAdminSession();
  let orders:OrderRecord[]=[],errorMessage:string|null=null;
  try {
    const db=createSupabaseAdminClient();
    const {data:rows,error}=await db.from("orders").select("*,order_items(*)").order("created_at",{ascending:false});
    if(error)throw error;
    orders=(rows??[]).map(o=>({id:o.id,orderNumber:o.order_number,customerName:o.customer_name,customerPhone:o.customer_phone,deliveryArea:o.delivery_area,deliveryAddress:o.delivery_address,customerNote:o.customer_note,subtotalBdt:o.subtotal_bdt,deliveryFeeBdt:o.delivery_fee_bdt,grandTotalBdt:o.grand_total_bdt,paymentMethod:o.payment_method,paymentStatus:o.payment_status,orderStatus:o.order_status,courierName:o.courier_name,trackingNumber:o.tracking_number,createdAt:o.created_at,updatedAt:o.updated_at,items:((o.order_items??[]) as unknown as DbOrderItem[]).map(i=>({id:i.id,variantId:i.variant_id,productNameSnapshot:i.product_name_snapshot,variantLabelSnapshot:i.variant_label_snapshot,unitPriceBdt:i.unit_price_bdt,quantity:i.quantity,lineTotalBdt:i.line_total_bdt}))} satisfies OrderRecord));
  } catch(error) {
    errorMessage=getSupabaseErrorMessage(error);
    console.error("[admin/orders] Failed to load orders:",errorMessage);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <AdminHeader email={session.email} />
      {errorMessage&&<DataLoadError message={errorMessage} />}
      <h1 className="mb-6 text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
        Manage Accessory Orders
      </h1>
      <AdminOrdersClient initialOrders={orders} />
    </div>
  );
}
