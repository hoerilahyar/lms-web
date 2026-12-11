import "server-only";
import { api } from "@/lib/api";
import type { Dashboard } from "@/types/dashboard";

export const dashboardService = {
  get: (token: string) => api.get<Dashboard>("/dashboard", { token }),
};
