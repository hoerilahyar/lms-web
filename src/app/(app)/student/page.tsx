import type { Metadata } from "next";
import { MemberDashboard } from "@/features/dashboard/components/MemberDashboard";
import { callApiAs } from "@/lib/auth/guard";
import { dashboardService } from "@/services/dashboard.service";

export const metadata: Metadata = { title: "Student dashboard" };

export default async function StudentDashboardPage() {
  const { user, data } = await callApiAs("student", dashboardService.member);
  return <MemberDashboard user={user} data={data} />;
}
