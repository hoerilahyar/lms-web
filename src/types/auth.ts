export type Role = "admin" | "instructor" | "student";

export interface User {
  id: string;
  name: string;
  email: string;
  /** Primary role (decides the dashboard). Picked from `roles` by ROLE_PRIORITY. */
  role: Role;
  /** All role codes from the API. */
  roles: string[];
  permissions: string[];
}

export interface LoginResult {
  accessToken: string;
  refreshToken: string;
  user: User;
}
