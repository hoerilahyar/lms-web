import "server-only";
import { redirect } from "next/navigation";
import { ROLE_HOME, ROUTES } from "@/lib/constants";
import { ApiError } from "@/lib/errors";
import type { Role } from "@/types/auth";
import { getSession } from "./session";

/** Wajib login. */
export async function requireSession() {
  const session = await getSession();
  if (!session) redirect(ROUTES.login);
  return session;
}

/** Wajib login dengan peran tertentu; peran lain dialihkan ke dashboard miliknya. */
export async function requireRole(role: Role) {
  const session = await requireSession();
  if (session.user.role !== role) redirect(ROLE_HOME[session.user.role]);
  return session;
}

/**
 * Cek peran, lalu panggil API dengan token sesi.
 * Jika API menolak token (401), sesi dihapus dan pengguna diminta login ulang.
 * Panggil di setiap halaman: layout dan page dirender paralel, jadi layout saja tidak cukup.
 */
export async function callApiAs<T>(role: Role, request: (token: string) => Promise<T>) {
  const { user, token } = await requireRole(role);
  try {
    return { user, data: await request(token) };
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) redirect(ROUTES.sessionExpired);
    throw error;
  }
}
