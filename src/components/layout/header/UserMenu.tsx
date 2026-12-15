import { RoleBadge } from "@/components/ui/RoleBadge";
import { LogoutButton } from "@/features/auth/components/LogoutButton";
import { initials } from "@/lib/utils/format";
import type { User } from "@/types/auth";

// The dropdown uses <details>, so no extra JavaScript is needed.
export function UserMenu({ user }: { user: User }) {
  return (
    <details className="relative">
      <summary className="flex cursor-pointer list-none items-center gap-2 rounded-lg p-1 hover:bg-foreground/10 [&::-webkit-details-marker]:hidden">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-indigo-600 text-xs font-semibold text-white">
          {initials(user.name)}
        </span>
        <span className="hidden pr-2 text-sm sm:block">{user.name}</span>
      </summary>
      <div className="absolute right-0 mt-2 w-60 overflow-hidden rounded-xl border border-foreground/15 bg-background shadow-lg">
        <div className="p-4">
          <p className="font-medium">{user.name}</p>
          <p className="truncate text-sm opacity-60">{user.email}</p>
          <div className="mt-2">
            <RoleBadge role={user.role} />
          </div>
        </div>
        <hr className="border-foreground/10" />
        <LogoutButton className="w-full justify-start" />
      </div>
    </details>
  );
}
