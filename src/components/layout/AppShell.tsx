import type { ReactNode } from "react";
import type { User } from "@/types/auth";
import type { NavItem } from "@/types/menu";
import { Header } from "./header/Header";
import { Sidebar } from "./sidebar/Sidebar";
import { SidebarProvider } from "./sidebar/SidebarProvider";

interface AppShellProps {
  user: User;
  appName: string;
  menu: NavItem[];
  children: ReactNode;
}

/** Page frame after login: left sidebar, top header, centered content. */
export function AppShell({ user, appName, menu, children }: AppShellProps) {
  return (
    <SidebarProvider>
      <Sidebar appName={appName} items={menu} />
      <div className="md:pl-64">
        <Header user={user} appName={appName} />
        <main className="mx-auto max-w-6xl px-4 py-8 md:px-8">{children}</main>
      </div>
    </SidebarProvider>
  );
}
