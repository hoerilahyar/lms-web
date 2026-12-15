import { requireRole } from "@/lib/auth/guard";

// Every page under /instructor is for the instructor role only.
export default async function InstructorLayout({ children }: { children: React.ReactNode }) {
  await requireRole("instructor");
  return children;
}
