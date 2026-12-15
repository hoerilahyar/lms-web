"use server";

import { redirect } from "next/navigation";
import { createSession, destroySession, getSession } from "@/lib/auth/session";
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

export async function logout() {
  const session = await getSession();
  // Cabut token di API; tetap lanjut keluar walau API tidak terjangkau.
  if (session) await authService.logout(session.token).catch(() => undefined);
  await destroySession();
  redirect(ROUTES.login);
}
