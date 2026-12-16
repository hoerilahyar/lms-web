export type Role = {
  id: number;
  code: string;
  name: string;
  description: string;
  is_system: boolean;
};

export type RoleFormData = Omit<Role, "id">;