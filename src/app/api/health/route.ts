import { checkDatabase } from "@/lib/health";

// Public health check for uptime monitors: 200 when the site can read its data, 503 when
// it can't. Pages render a friendly error with a 200 once streaming has started, so point
// monitoring here rather than at a page. Returns no data beyond ok/unavailable.
export const dynamic = "force-dynamic";

export async function GET() {
  const result = await checkDatabase();
  if (!result.ok) console.error("Health check failed:", result.error);
  return Response.json(
    { ok: result.ok, database: result.ok ? "up" : "unavailable" },
    { status: result.ok ? 200 : 503, headers: { "Cache-Control": "no-store" } },
  );
}
