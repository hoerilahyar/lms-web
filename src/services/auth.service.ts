import "server-only";
import { api } from "@/lib/api";
import type { LoginResult } from "@/types/auth";

export const authService = {
  login: (email: string, password: string) => api.post<LoginResult>("/auth/login", { email, password }),
  logout: (token: string) => api.post<null>("/auth/logout", undefined, { token }),
};
