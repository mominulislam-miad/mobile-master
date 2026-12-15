error: error ? error.message : null
import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET() {
  const hasPublicEnv = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
  const hasServiceRole = Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY);

  if (!hasPublicEnv) {
    return NextResponse.json({
      ok: true,
      mode: "demo",
      supabaseConfigured: false,
      databaseConnected: false,
      serviceRoleConfigured: hasServiceRole,
    });
  }

  try {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.from("categories").select("id").limit(1);

    return NextResponse.json({
      ok: !error,
      mode: "supabase",
      supabaseConfigured: true,
      databaseConnected: !error,
      serviceRoleConfigured: hasServiceRole,
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        mode: "supabase",
        supabaseConfigured: true,
        databaseConnected: false,
        serviceRoleConfigured: hasServiceRole,
      },
      { status: 503 }
    );
  }
}
