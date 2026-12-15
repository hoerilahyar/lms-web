import type { Role } from "@/types/auth";
import type { NavItem } from "@/types/menu";
import { ROLE_HOME } from "./roles";

// Fallback menu when the menu API fails: a single link to the dashboard.
export const FALLBACK_MENU: Record<Role, NavItem[]> = {
  admin: [{ id: "dashboard", label: "Dashboard", href: ROLE_HOME.admin, icon: "home", exact: true }],
  instructor: [{ id: "dashboard", label: "Dashboard", href: ROLE_HOME.instructor, icon: "home", exact: true }],
  student: [{ id: "dashboard", label: "Dashboard", href: ROLE_HOME.student, icon: "home", exact: true }],
};
