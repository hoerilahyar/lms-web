import { NextResponse, type NextRequest } from "next/server";
import { ROUTES } from "@/lib/constants";

// Pemeriksaan cepat: hanya melihat ada/tidaknya cookie.
// Validasi sebenarnya (isi sesi dan peran) dilakukan di server lewat lib/auth/guard.ts.
export function authMiddleware(request: NextRequest) {
  const cookieName = process.env.SESSION_COOKIE_NAME ?? "lms_session";
  const isPublic = request.nextUrl.pathname === ROUTES.login;

  if (!isPublic && !request.cookies.has(cookieName)) {
    return NextResponse.redirect(new URL(ROUTES.login, request.url));
  }
  return NextResponse.next();
}
