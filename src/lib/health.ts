import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database";

/** One cheap read against the database: counts listings without fetching any rows. */
export async function checkDatabase(): Promise<{ ok: true; listings: number } | { ok: false; error: string }> {
  const supabase = createClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    { auth: { persistSession: false } },
  );
  try {
    const { error, count } = await supabase.from("listings").select("id", { count: "exact", head: true });
    if (error) return { ok: false, error: error.message };
    return { ok: true, listings: count ?? 0 };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Database unreachable" };
  }
}
