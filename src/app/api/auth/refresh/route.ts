import { NextResponse } from "next/server";
import { createSession, destroySession, getSession } from "@/lib/auth/session";
import { ROUTES } from "@/lib/constants";
import { authService } from "@/services/auth.service";

// Internal paths only; prevents open redirects.
const safePath = (value: string | null) => (value && /^\/(?!\/|api\/)/.test(value) ? value : ROUTES.home);

// Called when the access token has expired: exchange the refresh token for new tokens, then return to the original page.
export async function GET(request: Request) {
  const next = safePath(new URL(request.url).searchParams.get("next"));
  const session = await getSession();

  if (session) {
    try {
      await createSession(await authService.refresh(session.refreshToken));
      return NextResponse.redirect(new URL(next, request.url));
    } catch {
      // refresh token rejected/expired: continue to login
    }
  }

  await destroySession();
  return NextResponse.redirect(new URL(ROUTES.login, request.url));
}
