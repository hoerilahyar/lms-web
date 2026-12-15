import { requireRole } from "@/lib/auth/guard";

// Semua halaman di bawah /instructor hanya untuk peran instructor.
export default async function InstructorLayout({ children }: { children: React.ReactNode }) {
  await requireRole("instructor");
  return children;
}
