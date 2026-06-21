import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { ADMIN_COOKIE, adminToken } from "@/lib/adminAuth";

// Gate the admin dashboard + its API behind a cookie session. Unauthenticated
// visitors are redirected to a styled login page (no browser Basic-auth popup).
export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const expected = await adminToken();

  // Credentials not set on the server → lock everything down.
  if (!expected) {
    if (pathname.startsWith("/api/")) {
      return NextResponse.json({ error: "Admin is not configured." }, { status: 503 });
    }
    return new NextResponse("Admin is not configured. Set ADMIN_USER and ADMIN_PASSWORD.", {
      status: 503,
    });
  }

  // The login page itself is always reachable.
  if (pathname === "/admin/login") return NextResponse.next();

  const token = req.cookies.get(ADMIN_COOKIE)?.value;
  if (token && token === expected) return NextResponse.next();

  // Unauthenticated.
  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const url = req.nextUrl.clone();
  url.pathname = "/admin/login";
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/admin", "/admin/:path*", "/api/admin/:path*"],
};
