import { NextResponse } from "next/server";
import { destroySession } from "@/lib/auth/session";
import { ROUTES } from "@/lib/constants";

// Called when the API rejects the token (expired/revoked): clear the cookie and ask the user to sign in again.
// Cookies cannot be deleted while rendering a page, so this route handler does it.
export async function GET(request: Request) {
  await destroySession();
  return NextResponse.redirect(new URL(ROUTES.login, request.url));
}
