import Link from "next/link";
import { logout } from "@/features/auth/actions";
import type { User } from "@/types/auth";

export function Navbar({ appName, user }: { appName: string; user: User }) {
  return (
    <header className="border-b border-foreground/10">
      <nav className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
        <Link href="/" className="font-bold">{appName}</Link>
        <form action={logout} className="flex items-center gap-3 text-sm">
          <span>{user.name}</span>
          <button className="text-indigo-500">Logout</button>
        </form>
      </nav>
    </header>
  );
}
