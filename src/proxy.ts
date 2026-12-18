import { NextRequest, NextResponse } from "next/server";
import { verifySessionToken } from "@/lib/auth";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Admin layout itself handles auth (shows login when not authed).
  // Protect admin API routes (except auth endpoints).
  if (
    pathname.startsWith("/api/admin") ||
    (pathname.startsWith("/api/") &&
      !pathname.startsWith("/api/auth/") &&
      !pathname.startsWith("/api/inquiry") &&
      !pathname.startsWith("/api/albums") &&
      !pathname.startsWith("/api/videos") &&
      !pathname.startsWith("/api/posts") &&
      !pathname.startsWith("/api/inquiries") &&
      !pathname.startsWith("/api/upload"))
  ) {
    const token = request.cookies.get("stb_admin")?.value;
    if (!verifySessionToken(token)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  // Protect mutating admin content APIs
  if (
    pathname.match(/^\/api\/(albums|videos|posts|inquiries|upload)/) &&
    request.method !== "GET"
  ) {
    const token = request.cookies.get("stb_admin")?.value;
    if (!verifySessionToken(token)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/api/:path*"],
};
