/** One row of GET /roles (admin list). */
export interface RoleRow {
  id: number;
  code: string;
  name: string;
  description?: string;
  is_system?: boolean;
}
