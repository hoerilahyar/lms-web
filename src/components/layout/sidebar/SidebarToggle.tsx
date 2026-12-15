"use client";

import { Icon } from "@/components/ui/Icon";
import { useSidebar } from "./SidebarProvider";

/** Menu button, shown on small screens only. */
export function SidebarToggle() {
  const { open, toggle } = useSidebar();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open}
      className="rounded-lg p-2 hover:bg-foreground/10 md:hidden"
    >
      <Icon name={open ? "close" : "menu"} />
    </button>
  );
}
