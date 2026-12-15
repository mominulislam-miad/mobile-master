import { AdminHeader } from "@/components/admin/AdminHeader";
import { AdminRepairsClient } from "@/components/admin/AdminRepairsClient";
import { requireAdminSession } from "@/lib/admin-auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { DataLoadError } from "@/components/ui/DataLoadError";
import type { RepairBookingRecord, RepairService } from "@/types/store";
import { getSupabaseErrorMessage } from "@/lib/supabase/error-message";

export default async function AdminRepairsPage() {
  const session = await requireAdminSession();
  let mappedServices:RepairService[]=[],repairs:RepairBookingRecord[]=[],errorMessage:string|null=null;
  try {
    const db=createSupabaseAdminClient();
    const [{data:services,error:serviceError},{data:rows,error:bookingError}]=await Promise.all([
      db.from("repair_services").select("*").order("device_brand").order("device_model"),
      db.from("repair_bookings").select("*").order("created_at",{ascending:false}),
    ]);
    if(serviceError)throw serviceError;
    if(bookingError)throw bookingError;
    mappedServices=(services??[]).map(s=>({id:s.id,deviceBrand:s.device_brand,deviceModel:s.device_model,issueType:s.issue_type,estimatedPriceBdt:s.estimated_price_bdt,isQuoteAfterDiagnosis:s.is_quote_after_diagnosis,turnaroundTime:s.turnaround_time,warrantyDays:s.warranty_days,active:s.active}));
    repairs=(rows??[]).map(r=>({id:r.id,ticketNumber:r.ticket_number,customerName:r.customer_name,phone:r.phone,deviceBrand:r.device_brand,deviceModel:r.device_model,issueType:r.issue_type,issueNotes:r.issue_notes,estimatedPriceBdt:r.estimated_price_bdt,finalQuoteBdt:r.final_quote_bdt,publicNotes:r.public_notes,internalNotes:r.internal_notes,status:r.status,createdAt:r.created_at,updatedAt:r.updated_at}));
  } catch(error) {
    errorMessage=getSupabaseErrorMessage(error);
    console.error("[admin/repairs] Failed to load repair data:",errorMessage);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <AdminHeader email={session.email} />
      {errorMessage&&<DataLoadError message={errorMessage} />}
      <h1 className="mb-6 text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
        Manage Repair Bookings
      </h1>
      <AdminRepairsClient initialRepairs={repairs} initialServices={mappedServices} />
    </div>
  );
}
