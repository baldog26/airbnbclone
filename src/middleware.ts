import type { NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

export async function middleware(request: NextRequest) {
  return updateSession(request);
}

export const config = {
  // The api/keepalive and api/health routes skip the session refresh: machines call them, not signed-in visitors.
  matcher: ["/((?!_next/static|_next/image|favicon.ico|api/keepalive|api/health|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};
