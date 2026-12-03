import { checkDatabase } from "@/lib/health";

// Called once a day by the Vercel cron in vercel.json. Supabase's free plan pauses a
// project after about a week with no activity; one small read keeps it awake.
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const result = await checkDatabase();
  if (!result.ok) {
    console.error("Keep-alive query failed:", result.error);
    return Response.json(result, { status: 503 });
  }
  return Response.json({ ...result, at: new Date().toISOString() });
}
