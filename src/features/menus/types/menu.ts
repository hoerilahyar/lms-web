export type Menu = {
  id: number;
  code: string;
  label: string;
  href: string;
  icon: string;
  sort_order: number;
  exact: boolean;
  soon: boolean;
  is_active: boolean;
};

export type MenuFormData = Omit<Menu, "id">;