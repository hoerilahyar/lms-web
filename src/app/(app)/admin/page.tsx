import type { Metadata } from "next";
import { AdminDashboard } from "@/features/dashboard/components/AdminDashboard";
import { callApiAs } from "@/lib/auth/guard";
import { dashboardService } from "@/services/dashboard.service";

export const metadata: Metadata = { title: "Admin dashboard" };

export default async function AdminDashboardPage() {
  const { user, data } = await callApiAs("admin", dashboardService.admin);
  return <AdminDashboard user={user} data={data} />;
}
