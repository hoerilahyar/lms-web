import Link from "next/link";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils/cn";

export function Brand({ name, className }: { name: string; className?: string }) {
  return (
    <Link href={ROUTES.home} className={cn("flex items-center gap-2 font-bold", className)}>
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-indigo-600 text-sm text-white">
        {name.charAt(0).toUpperCase()}
      </span>
      {name}
    </Link>
  );
}
