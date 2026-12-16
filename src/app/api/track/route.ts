import { NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { getSupabaseErrorMessage } from "@/lib/supabase/error-message";
import { normalizeBdPhone, trackLookupSchema } from "@/lib/validation";

export async function POST(request:Request){
  try{
    const parsed=trackLookupSchema.safeParse(await request.json());
    if(!parsed.success)return NextResponse.json({error:parsed.error.issues[0]?.message??"Invalid lookup input."},{status:400});
    const {type,referenceNumber,phone}=parsed.data;
    const reference=referenceNumber.trim().toUpperCase();
    const db=createSupabaseAdminClient();

    if(type==="order"){
      const {data:order,error}=await db.from("orders").select("order_number,customer_phone,order_status,grand_total_bdt,payment_method,courier_name,tracking_number,created_at,updated_at,order_items(product_name_snapshot,variant_label_snapshot,quantity)").ilike("order_number",reference).maybeSingle();
      if(error)throw error;
      if(!order||normalizeBdPhone(order.customer_phone)!==phone)return NextResponse.json({error:"No matching order found for that Order Number and phone."},{status:404});
      return NextResponse.json({type:"order",orderNumber:order.order_number,status:order.order_status,grandTotalBdt:order.grand_total_bdt,paymentMethod:order.payment_method,courierName:order.courier_name,trackingNumber:order.tracking_number,items:(order.order_items??[]).map(item=>({productName:item.product_name_snapshot,variantLabel:item.variant_label_snapshot,quantity:item.quantity})),createdAt:order.created_at,updatedAt:order.updated_at});
    }

    const {data:booking,error}=await db.from("repair_bookings").select("ticket_number,phone,device_brand,device_model,issue_type,status,estimated_price_bdt,final_quote_bdt,public_notes,created_at,updated_at").ilike("ticket_number",reference).maybeSingle();
    if(error)throw error;
    if(!booking||normalizeBdPhone(booking.phone)!==phone)return NextResponse.json({error:"No matching repair ticket found for that Ticket Number and phone."},{status:404});
    return NextResponse.json({type:"repair",ticketNumber:booking.ticket_number,deviceBrand:booking.device_brand,deviceModel:booking.device_model,issueType:booking.issue_type,status:booking.status,estimatedPriceBdt:booking.estimated_price_bdt,finalQuoteBdt:booking.final_quote_bdt,publicNotes:booking.public_notes,createdAt:booking.created_at,updatedAt:booking.updated_at});
  }catch(error){
    console.error("[track] Lookup failed:",getSupabaseErrorMessage(error));
    return NextResponse.json({error:getSupabaseErrorMessage(error)},{status:500});
  }
}
