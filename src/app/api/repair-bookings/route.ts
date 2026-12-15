import { NextResponse } from "next/server";
import {
  generateUnguessableRef,
  getDemoRepairServices,
  getDemoServerStore,
} from "@/lib/server-store";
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
    const issueType = body.issueType as RepairIssueType;
    const issueNotes = (body.issueNotes ?? "").trim();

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

    if (!ALLOWED_ISSUES.has(issueType)) {
      return NextResponse.json(
        { error: "Please select a valid repair issue type." },
        { status: 400 }
      );
    }

    // Server-side lookup of repair estimate (never trust client-submitted price)
    const matchedService = getDemoRepairServices().find(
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

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    let isDemoMode = true;
    const now = new Date().toISOString();

    if (supabaseUrl && supabaseAnonKey) {
      const insertRes = await fetch(`${supabaseUrl}/rest/v1/repair_bookings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: supabaseAnonKey,
          Authorization: `Bearer ${supabaseAnonKey}`,
          Prefer: "return=minimal",
        },
        body: JSON.stringify({
          ticket_number: ticketNumber,
          customer_name: customerName,
          phone,
          device_brand: deviceBrand,
          device_model: deviceModel,
          issue_type: issueType,
          issue_notes: issueNotes || null,
          estimated_price_bdt: estimatedPriceBdt,
          status: "received",
        }),
      });

      if (!insertRes.ok) {
        return NextResponse.json(
          { error: "Could not save repair booking. Please try again." },
          { status: 500 }
        );
      }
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
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
