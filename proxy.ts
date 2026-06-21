import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// HTTP Basic auth gate for the admin dashboard and its CSV export.
// Credentials come from ADMIN_USER / ADMIN_PASSWORD env vars.
export function proxy(req: NextRequest) {
  const user = process.env.ADMIN_USER;
  const pass = process.env.ADMIN_PASSWORD;

  // If not configured, lock admin down entirely rather than leaving it open.
  if (!user || !pass) {
    return new NextResponse("Admin is not configured.", { status: 503 });
  }

  const header = req.headers.get("authorization") || "";
  if (header.startsWith("Basic ")) {
    const decoded = atob(header.slice(6));
    const i = decoded.indexOf(":");
    const u = decoded.slice(0, i);
    const p = decoded.slice(i + 1);
    if (u === user && p === pass) return NextResponse.next();
  }

  return new NextResponse("Authentication required.", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="Momentum Admin", charset="UTF-8"' },
  });
}

export const config = {
  matcher: ["/admin", "/api/admin/:path*"],
};
