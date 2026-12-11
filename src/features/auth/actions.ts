"use server";

import { redirect } from "next/navigation";
import { ApiError } from "@/lib/api";
import { createSession, destroySession } from "@/lib/auth/session";
import { ROUTES } from "@/lib/constants";
import { loginSchema } from "@/lib/validators/auth";
import { authService } from "@/services/auth.service";

export type LoginState = { error?: string };

export async function login(_state: LoginState, form: FormData): Promise<LoginState> {
  const input = loginSchema.safeParse(Object.fromEntries(form));
  if (!input.success) return { error: input.error.issues[0].message };

  try {
    await createSession(await authService.login(input.data.email, input.data.password));
  } catch (error) {
    if (error instanceof ApiError) return { error: error.message };
    throw error;
  }
  redirect(ROUTES.dashboard);
}

export async function logout() {
  await destroySession();
  redirect(ROUTES.login);
}
