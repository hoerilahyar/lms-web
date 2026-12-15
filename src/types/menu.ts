export interface NavItem {
  id: string;
  label: string;
  href: string;
  icon?: string;
  exact?: boolean;
  soon?: boolean;
}