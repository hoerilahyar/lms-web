import "server-only";
import { api } from "@/lib/api";
import type { LoginResult } from "@/types/auth";

export const authService = {
  login: (email: string, password: string) => api.post<LoginResult>("/auth/login", { email, password }),
};
