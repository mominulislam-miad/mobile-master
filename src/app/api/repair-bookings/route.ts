import { NextResponse } from "next/server";
import { generateUnguessableRef, getDemoRepairServices, getDemoServerStore } from "@/lib/server-store";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { getSupabaseErrorMessage } from "@/lib/supabase/error-message";
import { bdPhoneSchema } from "@/lib/validation";
import type {
  RepairBookingConfirmation,
  RepairBookingRequest,
  RepairIssueType,
} from "@/types/store";

const ALLOWED_ISSUES: ReadonlySet<RepairIssueType> = new Set([
  "Display",
  "Battery",
  "Charging Port",
  "Motherboard/IC",
  "Water Damage",
  "Other",
]);

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<RepairBookingRequest>;

    const customerName = (body.customerName ?? "").trim();
    const phoneParsed = bdPhoneSchema.safeParse(body.phone ?? "");
    const deviceBrand = (body.deviceBrand ?? "").trim();
    const deviceModel = (body.deviceModel ?? "").trim();
    const issueType = (body.issueType ?? "") as RepairIssueType;
    const issueNotes = (body.issueNotes ?? "").trim();
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    const configured = Boolean(supabaseUrl && supabaseAnonKey);
    if(!configured&&process.env.NODE_ENV==="production")return NextResponse.json({error:"Repair booking is unavailable because the Supabase URL or public key is not configured."},{status:503});

    if (customerName.length < 2 || customerName.length > 100) {
      return NextResponse.json(
        { error: "Please enter a valid customer name (2–100 characters)." },
        { status: 400 }
      );
    }

    if (!phoneParsed.success) {
      return NextResponse.json(
        { error: phoneParsed.error.issues[0]?.message ?? "Invalid phone number." },
        { status: 400 }
      );
    }
    const phone = phoneParsed.data;

    if (!deviceBrand || !deviceModel) {
      return NextResponse.json(
        { error: "Please select both device brand and model." },
        { status: 400 }
      );
    }

    if (!issueType || issueType.length > 80 || (!configured && !ALLOWED_ISSUES.has(issueType))) {
      return NextResponse.json(
        { error: "Please select a valid repair issue type." },
        { status: 400 }
      );
    }

    // Server-side lookup of repair estimate (never trust client-submitted price)
    let matchedService = getDemoRepairServices().find(
      (s) =>
        s.deviceBrand === deviceBrand &&
        s.deviceModel === deviceModel &&
        s.issueType === issueType
    );

    const ticketNumber = generateUnguessableRef("RPR");
    const estimatedPriceBdt = matchedService?.estimatedPriceBdt ?? null;
    const isQuoteAfterDiagnosis =
      matchedService?.isQuoteAfterDiagnosis ?? estimatedPriceBdt === null;
    const turnaroundTime =
      matchedService?.turnaroundTime ?? "Confirmed after inspection";

    let isDemoMode = !configured;
    const now = new Date().toISOString();

    if (configured) {
      const db = createSupabaseAdminClient();
      const { data: service, error: serviceError } = await db.from("repair_services").select("estimated_price_bdt,is_quote_after_diagnosis,turnaround_time").eq("active", true).eq("device_brand", deviceBrand).eq("device_model", deviceModel).eq("issue_type", issueType).maybeSingle();
      if (serviceError) throw serviceError;
      if (!service) return NextResponse.json({ error:"That repair service is no longer available. Refresh the page and choose an active service." },{status:400});
      matchedService = { estimatedPriceBdt:service.estimated_price_bdt, isQuoteAfterDiagnosis:service.is_quote_after_diagnosis, turnaroundTime:service.turnaround_time } as typeof matchedService;
      const price = matchedService?.estimatedPriceBdt ?? null;
      const { error } = await db.from("repair_bookings").insert({ ticket_number:ticketNumber, customer_name:customerName, phone, device_brand:deviceBrand, device_model:deviceModel, issue_type:issueType, issue_notes:issueNotes || null, estimated_price_bdt:price, status:"received" });
      if (error) throw error;
      isDemoMode = false;
    } else {
      const store = getDemoServerStore();
      store.repairBookings.unshift({
        id: `rpr-${Date.now()}`,
        ticketNumber,
        customerName,
        phone,
        deviceBrand,
        deviceModel,
        issueType,
        issueNotes: issueNotes || null,
        estimatedPriceBdt,
        finalQuoteBdt: null,
        publicNotes: null,
        internalNotes: null,
        status: "received",
        createdAt: now,
        updatedAt: now,
      });
    }

    const confirmation: RepairBookingConfirmation = {
      ticketNumber,
      customerName,
      deviceBrand,
      deviceModel,
      issueType,
      estimatedPriceBdt,
      isQuoteAfterDiagnosis,
      turnaroundTime,
      status: "received",
      isDemoMode,
      createdAt: now,
    };

    return NextResponse.json(confirmation, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: getSupabaseErrorMessage(error) },
      { status: 500 }
    );
  }
}
