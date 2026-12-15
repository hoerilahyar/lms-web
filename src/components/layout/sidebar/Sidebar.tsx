"use client";

import type { NavItem } from "@/lib/constants";
import { cn } from "@/lib/utils/cn";
import { Brand } from "../Brand";
import { SidebarNav } from "./SidebarNav";
import { useSidebar } from "./SidebarProvider";

interface SidebarProps {
  appName: string;
  items: NavItem[];
}

export function Sidebar({ appName, items }: SidebarProps) {
  const { open, close } = useSidebar();

  return (
    <>
      {open && <div onClick={close} aria-hidden="true" className="fixed inset-0 z-30 bg-black/40 md:hidden" />}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-foreground/10 bg-background transition-transform md:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full max-md:invisible",
        )}
      >
        <div className="flex h-16 shrink-0 items-center border-b border-foreground/10 px-5">
          <Brand name={appName} />
        </div>
        <SidebarNav items={items} onNavigate={close} />
      </aside>
    </>
  );
}
