import type { Metadata } from "next";
import { MemberDashboard } from "@/features/dashboard/components/MemberDashboard";
import { callApiAs } from "@/lib/auth/guard";
import { dashboardService } from "@/services/dashboard.service";

export const metadata: Metadata = { title: "Instructor dashboard" };

export default async function InstructorDashboardPage() {
  const { user, data } = await callApiAs("instructor", dashboardService.member);
  return <MemberDashboard user={user} data={data} />;
}
