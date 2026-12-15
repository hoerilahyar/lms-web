import { requireRole } from "@/lib/auth/guard";

// Semua halaman di bawah /admin hanya untuk peran admin.
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireRole("admin");
  return children;
}
