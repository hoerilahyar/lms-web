import type { Role } from "@/types/auth";

export const ROUTES = {
  dashboard: "/",
  login: "/login",
} as const;

export const ROLE_LABEL: Record<Role, string> = {
  instructor: "Instructor",
  student: "Student",
};
