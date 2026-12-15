export interface NavItem {
  id: number;
  label: string;
  href: string;
  /** Icon name from components/ui/Icon.tsx. Unknown names fall back to the default icon. */
  icon?: string;
  /** Active only on an exact path match (not on child paths). */
  exact?: boolean;
  /** Page does not exist yet: rendered disabled. */
  soon?: boolean;
}
