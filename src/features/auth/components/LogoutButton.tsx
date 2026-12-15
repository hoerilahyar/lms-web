import { Button } from "@/components/ui/Button";
import { logout } from "../actions";

export function LogoutButton({ className }: { className?: string }) {
  return (
    <form action={logout}>
      <Button variant="ghost" className={className}>
        Sign out
      </Button>
    </form>
  );
}
