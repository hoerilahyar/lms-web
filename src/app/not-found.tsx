import Link from "next/link";
import { ROUTES } from "@/lib/constants";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-sm space-y-3 px-4 py-24 text-center">
      <h1 className="text-2xl font-bold">Page not found</h1>
      <Link href={ROUTES.home} className="text-indigo-500">
        Back to home
      </Link>
    </div>
  );
}
