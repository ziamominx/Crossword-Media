import { NextResponse, type NextRequest } from "next/server";

/**
 * Cheap gate for the lead dashboard.
 *
 * This only checks that a session cookie is present so the redirect happens
 * before the page starts streaming (a redirect() inside the page otherwise
 * arrives after the shell, as a 200 with a meta refresh). The signature and
 * expiry are still verified server-side in `app/admin/page.tsx` via
 * `isAdminAuthenticated()` — a forged cookie gets the login page, not data.
 *
 * The cookie name mirrors ADMIN_COOKIE in lib/auth.ts, which is marked
 * `server-only` and cannot be imported into edge middleware.
 */
const ADMIN_COOKIE = "cm_admin";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname !== "/admin/login" && !request.cookies.has(ADMIN_COOKIE)) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin/login";
    url.search = "";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
