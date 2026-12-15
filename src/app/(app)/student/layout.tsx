import { requireRole } from "@/lib/auth/guard";

// Semua halaman di bawah /student hanya untuk peran student.
export default async function StudentLayout({ children }: { children: React.ReactNode }) {
  await requireRole("student");
  return children;
}
