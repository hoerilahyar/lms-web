export const ROUTES = {
  home: "/",
  login: "/login",
  refreshSession: "/api/auth/refresh",
  sessionExpired: "/api/auth/expired",
  admin: "/admin",
  instructor: "/instructor",
  student: "/student",
} as const;
