import { NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { getSupabaseErrorMessage } from "@/lib/supabase/error-message";
import { generateUnguessableRef } from "@/lib/server-store";
import { createOrderSchema, DELIVERY_FEES_BDT } from "@/lib/validation";

type ProductRow={id:string;name:string;published:boolean};
type VariantRow={id:string;product_id:string;label:string;price_bdt:number;stock_quantity:number;active:boolean};

async function changeStock(db:ReturnType<typeof createSupabaseAdminClient>,variantId:string,quantity:number,direction:1|-1):Promise<{ok:boolean;available?:number}> {
  for(let attempt=0;attempt<6;attempt++){
    const {data:variant,error}=await db.from("product_variants").select("stock_quantity,active").eq("id",variantId).maybeSingle();
    if(error)throw error;
    if(!variant||!variant.active)return {ok:false,available:0};
    const current=variant.stock_quantity as number;
    if(direction===-1&&current<quantity)return {ok:false,available:current};
    const next=current+(direction*quantity);
    const {data,error:updateError}=await db.from("product_variants").update({stock_quantity:next}).eq("id",variantId).eq("stock_quantity",current).eq("active",true).select("id").maybeSingle();
    if(updateError)throw updateError;
    if(data)return {ok:true,available:next};
  }
  const {data,error}=await db.from("product_variants").select("stock_quantity").eq("id",variantId).maybeSingle();
  if(error)throw error;
  return {ok:false,available:(data?.stock_quantity as number|undefined)??0};
}

export async function POST(request:Request){
  let reserved:Array<{variantId:string;quantity:number}>=[];
  let createdOrderId:string|undefined;
  let db:ReturnType<typeof createSupabaseAdminClient>|null=null;
  try{
    const parsed=createOrderSchema.safeParse(await request.json());
    if(!parsed.success)return NextResponse.json({error:parsed.error.issues[0]?.message??"Please check your checkout details."},{status:400});
    const {customerName,customerPhone,deliveryArea,deliveryAddress,customerNote,paymentMethod,items}=parsed.data;
    const duplicateIds=new Set<string>();
    for(const item of items){if(duplicateIds.has(item.variantId))return NextResponse.json({error:"Your cart contains the same item more than once. Update the cart and try again."},{status:400});duplicateIds.add(item.variantId);}

    db=createSupabaseAdminClient();
    const ids=items.map(item=>item.variantId);
    const {data:variants,error:variantError}=await db.from("product_variants").select("id,product_id,label,price_bdt,stock_quantity,active").in("id",ids);
    if(variantError)throw variantError;
    const {data:products,error:productError}=await db.from("products").select("id,name,published").in("id",(variants??[]).map(v=>v.product_id));
    if(productError)throw productError;
    const variantById=new Map<string,VariantRow>((variants??[]).map(v=>[v.id,v as VariantRow]));
    const productById=new Map<string,ProductRow>((products??[]).map(p=>[p.id,p as ProductRow]));
    const verified=items.map(item=>{
      const variant=variantById.get(item.variantId);
      const product=variant?productById.get(variant.product_id):undefined;
      return {request:item,variant,product};
    });
    const stale=verified.filter(({variant,product})=>!variant||!variant.active||!product||!product.published);
    if(stale.length){
      return NextResponse.json({error:"Some cart items are no longer in the published catalog. Remove those saved items and try again.",unavailableVariantIds:stale.map(({request})=>request.variantId)},{status:409});
    }
    for(const {request:item,variant,product} of verified){
      if(!variant||!product)continue;
      if(variant.stock_quantity<item.quantity)return NextResponse.json({error:`Out of stock: ${product.name} (${variant.label}). Only ${variant.stock_quantity} available; reduce the quantity to continue.`},{status:409});
    }
    const subtotalBdt=verified.reduce((sum,{request:item,variant})=>sum+(variant?.price_bdt??0)*item.quantity,0);
    const deliveryFeeBdt=DELIVERY_FEES_BDT[deliveryArea];
    const grandTotalBdt=subtotalBdt+deliveryFeeBdt;
    if(!Number.isSafeInteger(subtotalBdt)||!Number.isSafeInteger(grandTotalBdt)||grandTotalBdt>2147483647)return NextResponse.json({error:"The order total exceeds the supported amount. Please split the order or contact the shop."},{status:400});

    for(const {request:item,variant,product} of verified){
      if(!variant||!product)continue;
      const result=await changeStock(db,variant.id,item.quantity,-1);
      if(!result.ok){
        for(const previous of reserved.reverse())await changeStock(db,previous.variantId,previous.quantity,1);
        reserved=[];
        if(result.available===0)return NextResponse.json({error:`Out of stock: ${product.name} (${variant.label}). No units are currently available; remove this item to continue.`},{status:409});
        return NextResponse.json({error:`Stock changed while you were checking out: ${product.name} (${variant.label}). Only ${result.available} available; adjust the quantity and try again.`},{status:409});
      }
      reserved.push({variantId:variant.id,quantity:item.quantity});
    }

    const orderNumber=generateUnguessableRef("ORD");
    const {data:order,error:orderError}=await db.from("orders").insert({order_number:orderNumber,customer_name:customerName,customer_phone:customerPhone,delivery_area:deliveryArea,delivery_address:deliveryAddress,customer_note:customerNote||null,subtotal_bdt:subtotalBdt,delivery_fee_bdt:deliveryFeeBdt,grand_total_bdt:grandTotalBdt,payment_method:paymentMethod,payment_status:"unpaid",order_status:"pending"}).select("id,created_at,order_status").single();
    if(orderError)throw orderError;
    createdOrderId=order.id;
    const orderItems=verified.flatMap(({request:item,variant,product})=>variant&&product?[{order_id:order.id,variant_id:variant.id,product_name_snapshot:product.name,variant_label_snapshot:variant.label,unit_price_bdt:variant.price_bdt,quantity:item.quantity,line_total_bdt:variant.price_bdt*item.quantity}]:[]);
    const {error:itemsError}=await db.from("order_items").insert(orderItems);
    if(itemsError)throw itemsError;

    return NextResponse.json({orderNumber,subtotalBdt,deliveryFeeBdt,grandTotalBdt,deliveryArea,orderStatus:order.order_status,createdAt:order.created_at},{status:201});
  }catch(error){
    if(db&&createdOrderId){const {error:deleteError}=await db.from("orders").delete().eq("id",createdOrderId);if(deleteError)console.error("[orders] Failed to remove incomplete order:",getSupabaseErrorMessage(deleteError));}
    if(db)for(const item of reserved.reverse()){try{const result=await changeStock(db,item.variantId,item.quantity,1);if(!result.ok)console.error("[orders] Failed to restore reserved stock for variant",item.variantId);}catch(restoreError){console.error("[orders] Failed to restore reserved stock:",getSupabaseErrorMessage(restoreError));}}
    return NextResponse.json({error:getSupabaseErrorMessage(error)},{status:500});
  }
}
