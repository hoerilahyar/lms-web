"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import type { NavItem } from "@/lib/constants";
import { cn } from "@/lib/utils/cn";

interface SidebarNavProps {
  items: NavItem[];
  onNavigate?: () => void;
}

export function SidebarNav({ items, onNavigate }: SidebarNavProps) {
  const pathname = usePathname();
  const base = "flex items-center gap-3 rounded-lg px-3 py-2 text-sm";

  return (
    <nav aria-label="Main" className="flex-1 space-y-1 overflow-y-auto p-3">
      {items.map((item) => {
        if (item.soon) {
          return (
            <span key={item.href} aria-disabled="true" className={cn(base, "cursor-not-allowed opacity-50")}>
              <Icon name={item.icon} />
              {item.label}
              <span className="ml-auto text-[10px] uppercase tracking-wide">Soon</span>
            </span>
          );
        }

        const active = item.exact
          ? pathname === item.href
          : pathname === item.href || pathname.startsWith(`${item.href}/`);

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={cn(base, active ? "bg-indigo-600 text-white" : "hover:bg-foreground/10")}
          >
            <Icon name={item.icon} />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
