import { NextResponse, type NextRequest } from "next/server";
import { ROUTES } from "@/lib/constants";

// Quick check: only looks at whether the cookie exists.
// The real validation (session contents and role) happens on the server via lib/auth/guard.ts.
export function authMiddleware(request: NextRequest) {
  const cookieName = process.env.SESSION_COOKIE_NAME ?? "lms_session";
  const { pathname, search } = request.nextUrl;

  if (pathname !== ROUTES.login && !request.cookies.has(cookieName)) {
    return NextResponse.redirect(new URL(ROUTES.login, request.url));
  }

  // Forward the current path so the server can return to this page after refreshing the token.
  const headers = new Headers(request.headers);
  headers.set("x-pathname", pathname + search);
  return NextResponse.next({ request: { headers } });
}
