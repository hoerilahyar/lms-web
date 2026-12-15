"use server";

import { redirect } from "next/navigation";
import { createSession, destroySession, getSession, type Session } from "@/lib/auth/session";
import { ROLE_HOME, ROUTES } from "@/lib/constants";
import { ApiError } from "@/lib/errors";
import { loginSchema } from "@/lib/validators/auth";
import { authService } from "@/services/auth.service";

export type LoginState = { error?: string };

export async function login(_state: LoginState, form: FormData): Promise<LoginState> {
  const input = loginSchema.safeParse(Object.fromEntries(form));
  if (!input.success) return { error: input.error.issues[0].message };

  let home: string = ROUTES.home;
  try {
    const result = await authService.login(input.data.email, input.data.password);
    await createSession(result);
    home = ROLE_HOME[result.user.role];
  } catch (error) {
    if (error instanceof ApiError) return { error: error.message };
    throw error;
  }
  redirect(home);
}

// Revoke the refresh token on the API. An expired access token is refreshed first so the logout is still valid.
// A failure never prevents the user from signing out.
async function revokeTokens(session: Session) {
  try {
    await authService.logout(session.accessToken, session.refreshToken);
  } catch (error) {
    if (!(error instanceof ApiError) || error.status !== 401) return;
    try {
      const fresh = await authService.refresh(session.refreshToken);
      await authService.logout(fresh.accessToken, fresh.refreshToken);
    } catch {
      // refresh token is no longer valid, nothing left to revoke
    }
  }
}

export async function logout() {
  const session = await getSession();
  if (session) await revokeTokens(session);
  await destroySession();
  redirect(ROUTES.login);
}
