import type { User } from "@/types/auth";
import { Brand } from "../Brand";
import { SidebarToggle } from "../sidebar/SidebarToggle";
import { UserMenu } from "./UserMenu";

export function Header({ user, appName }: { user: User; appName: string }) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-foreground/10 bg-background/80 px-4 backdrop-blur md:px-8">
      <SidebarToggle />
      <Brand name={appName} className="md:hidden" />
      <div className="flex-1" />
      <UserMenu user={user} />
    </header>
  );
}
