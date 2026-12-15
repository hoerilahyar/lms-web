import "server-only";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { ROLE_HOME, ROUTES } from "@/lib/constants";
import { ApiError } from "@/lib/errors";
import type { Role } from "@/types/auth";
import { getSession } from "./session";

// If the token was just issued but the API still rejects it, do not refresh again (prevents loops).
const REFRESH_COOLDOWN_MS = 30_000;

/** Requires sign-in. */
export async function requireSession() {
  const session = await getSession();
  if (!session) redirect(ROUTES.login);
  return session;
}

/** Requires sign-in with a specific role; other roles are redirected to their own dashboard. */
export async function requireRole(role: Role) {
  const session = await requireSession();
  if (session.user.role !== role) redirect(ROLE_HOME[session.user.role]);
  return session;
}

/**
 * Call this in the catch block of every API call. If the API answers 401 (access token expired),
 * the user is redirected to the refresh route and then back to the same page. Other errors are ignored here.
 * Cookies can only be changed in a route handler, not during render, so the refresh happens there.
 */
export async function handleUnauthorized(error: unknown) {
  if (!(error instanceof ApiError) || error.status !== 401) return;

  const session = await getSession();
  if (!session || Date.now() - session.issuedAt < REFRESH_COOLDOWN_MS) redirect(ROUTES.sessionExpired);

  const path = (await headers()).get("x-pathname") ?? ROUTES.home;
  redirect(`${ROUTES.refreshSession}?next=${encodeURIComponent(path)}`);
}

/**
 * Check the role, then call the API with the session's access token.
 * Call it in every page: layout and page render in parallel, so the layout check alone is not enough.
 */
export async function callApiAs<T>(role: Role, request: (token: string) => Promise<T>) {
  const { user, accessToken } = await requireRole(role);
  try {
    return { user, data: await request(accessToken) };
  } catch (error) {
    await handleUnauthorized(error);
    throw error;
  }
}
