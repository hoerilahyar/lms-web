import "server-only";
import { api } from "@/lib/api";
import type { AdminDashboard, InstructorDashboard, StudentDashboard } from "@/types/dashboard";

export const dashboardService = {
  admin: (token: string) => api.get<AdminDashboard>("/admin/dashboard", { token }),
  instructor: (token: string) => api.get<InstructorDashboard>("/instructor/dashboard", { token }),
  student: (token: string) => api.get<StudentDashboard>("/student/dashboard", { token }),
};
