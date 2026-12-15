import { requireRole } from "@/lib/auth/guard";

// Every page under /student is for the student role only.
export default async function StudentLayout({ children }: { children: React.ReactNode }) {
  await requireRole("student");
  return children;
}
