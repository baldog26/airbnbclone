import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database";

// Called once a day by the Vercel cron in vercel.json. Supabase's free plan pauses a
// project after about a week with no activity; one small read keeps it awake.
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const supabase = createClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    { auth: { persistSession: false } },
  );

  const { error, count } = await supabase.from("listings").select("id", { count: "exact", head: true });
  if (error) {
    console.error("Keep-alive query failed:", error.message);
    return Response.json({ ok: false, error: error.message }, { status: 503 });
  }

  return Response.json({ ok: true, listings: count, at: new Date().toISOString() });
}
