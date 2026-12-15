import type { Metadata } from "next";
import { InstructorDashboard } from "@/features/dashboard/components/InstructorDashboard";
import { callApiAs } from "@/lib/auth/guard";
import { dashboardService } from "@/services/dashboard.service";

export const metadata: Metadata = { title: "Instructor dashboard" };

export default async function InstructorDashboardPage() {
  const { user, data } = await callApiAs("instructor", dashboardService.instructor);
  return <InstructorDashboard user={user} data={data} />;
}
