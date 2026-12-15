import type { Role } from "@/types/auth";
import { ROUTES } from "./routes";

export const ROLE_LABEL: Record<Role, string> = {
  admin: "Admin",
  instructor: "Instructor",
  student: "Student",
};

/** Halaman utama (dashboard) tiap peran. */
export const ROLE_HOME: Record<Role, string> = {
  admin: ROUTES.admin,
  instructor: ROUTES.instructor,
  student: ROUTES.student,
};
