import type { Role } from "@/types/auth";
import { ROUTES } from "./routes";

/** If an account has several roles, the first one in this list is used as the primary role. */
export const ROLE_PRIORITY: Role[] = ["admin", "instructor", "student"];

export const ROLE_LABEL: Record<Role, string> = {
  admin: "Admin",
  instructor: "Instructor",
  student: "Student",
};

/** Home page (dashboard) of each role. */
export const ROLE_HOME: Record<Role, string> = {
  admin: ROUTES.admin,
  instructor: ROUTES.instructor,
  student: ROUTES.student,
};
