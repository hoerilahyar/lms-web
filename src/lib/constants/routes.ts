export const ROUTES = {
  home: "/",
  login: "/login",
  refreshSession: "/api/auth/refresh",
  sessionExpired: "/api/auth/expired",
  admin: "/admin",
  adminMenus: "/admin/menus",
  instructor: "/instructor",
  student: "/student",
} as const;
