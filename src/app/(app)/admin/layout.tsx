import { requireRole } from "@/lib/auth/guard";

// Every page under /admin is for the admin role only.
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireRole("admin");
  return children;
}
