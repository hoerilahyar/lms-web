import "server-only";
import { api } from "@/lib/api";
import { ROLE_PRIORITY } from "@/lib/constants";
import { ApiError } from "@/lib/errors";
import type { LoginResult } from "@/types/auth";

// Shape of the Go API response (internal/modules/auth/dto.go).
interface AuthDto {
  user: { id: number; name: string; email: string; roles: string[]; permissions: string[] };
  access_token: string;
  refresh_token: string;
}

function toResult({ user, access_token, refresh_token }: AuthDto): LoginResult {
  const role = ROLE_PRIORITY.find((code) => user.roles.includes(code));
  if (!role) throw new ApiError("Your account has no role that can use this application", 403);

  return {
    accessToken: access_token,
    refreshToken: refresh_token,
    user: { id: String(user.id), name: user.name, email: user.email, role, roles: user.roles, permissions: user.permissions },
  };
}

export const authService = {
  login: async (email: string, password: string) => toResult(await api.post<AuthDto>("/auth/login", { email, password })),
  // Refresh tokens rotate: the old one is revoked immediately, store the new one.
  refresh: async (refreshToken: string) => toResult(await api.post<AuthDto>("/auth/refresh", { refresh_token: refreshToken })),
  logout: (accessToken: string, refreshToken: string) =>
    api.post<void>("/auth/logout", { refresh_token: refreshToken }, { token: accessToken }),
};
