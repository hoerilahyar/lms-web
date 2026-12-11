import { NextResponse, type NextRequest } from "next/server";
import { ROUTES } from "@/lib/constants";

// Quick check: simply looks for the presence or absence of a cookie.
// The actual validation is performed by requireSession() on the server.
export function authMiddleware(request: NextRequest) {
  const cookieName = process.env.SESSION_COOKIE_NAME ?? "lms_session";
  const isPublic = request.nextUrl.pathname === ROUTES.login;

  if (!isPublic && !request.cookies.has(cookieName)) {
    return NextResponse.redirect(new URL(ROUTES.login, request.url));
  }
  return NextResponse.next();
}
