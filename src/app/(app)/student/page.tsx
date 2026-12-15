import type { Metadata } from "next";
import { StudentDashboard } from "@/features/dashboard/components/StudentDashboard";
import { callApiAs } from "@/lib/auth/guard";
import { dashboardService } from "@/services/dashboard.service";

export const metadata: Metadata = { title: "Student dashboard" };

export default async function StudentDashboardPage() {
  const { user, data } = await callApiAs("student", dashboardService.student);
  return <StudentDashboard user={user} data={data} />;
}
