import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, hasLocale, locales } from "@/lib/i18n/config";

import { ADMIN_SESSION_COOKIE, isAdminSession } from "@/lib/admin-auth";

function getLocale(request: NextRequest): string {
  const cookie = request.cookies.get("NEXT_LOCALE")?.value;
  if (cookie && hasLocale(cookie)) return cookie;

  const accept = request.headers.get("accept-language")?.toLowerCase() ?? "";
  for (const part of accept.split(",")) {
    const code = part.split(";")[0].trim().slice(0, 2);
    if (code === "zh") return "zh";
    if (code === "en") return "en";
    if (code === "id" || code === "ms") return "id";
  }
  return defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/api/")) {
    const publicRead = (pathname === "/api/cars" || pathname === "/api/packages")
      && (request.method === "GET" || request.method === "HEAD");
    const publicRequest = pathname === "/api/bookings" && request.method === "POST";
    if (publicRead || publicRequest || isAdminSession(request.cookies.get(ADMIN_SESSION_COOKIE)?.value)) return;
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  // Admin console — no locale prefix, gated by session cookie
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    const loggedIn = isAdminSession(request.cookies.get(ADMIN_SESSION_COOKIE)?.value);

    if (pathname === "/admin/login") {
      if (loggedIn) {
        const url = request.nextUrl.clone();
        url.pathname = "/admin/dashboard";
        url.search = "";
        return NextResponse.redirect(url);
      }
      return;
    }

    if (!loggedIn) {
      const url = request.nextUrl.clone();
      url.pathname = "/admin/login";
      return NextResponse.redirect(url);
    }

    if (pathname === "/admin") {
      const url = request.nextUrl.clone();
      url.pathname = "/admin/dashboard";
      return NextResponse.redirect(url);
    }
    return;
  }

  // Public site — redirect to the preferred locale
  const pathnameHasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  if (pathnameHasLocale) return;

  request.nextUrl.pathname = `/${getLocale(request)}${
    pathname === "/" ? "" : pathname
  }`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  matcher: [
    "/((?!_next|api|.*\\..*).*)",
    "/api/cars/:path*",
    "/api/packages/:path*",
    "/api/bookings/:path*",
    "/api/admin/upload",
  ],
};
