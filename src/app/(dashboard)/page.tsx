import { redirect } from "next/navigation";
import { DashboardView } from "@/features/dashboard/DashboardView";
import { ApiError } from "@/lib/api";
import { requireSession } from "@/lib/auth/guard";
import { ROUTES } from "@/lib/constants";
import { dashboardService } from "@/services/dashboard.service";

export default async function DashboardPage() {
  const { user, token } = await requireSession();

  const data = await dashboardService.get(token).catch((error) => {
    // Token rejected by API: please log in again.
    if (error instanceof ApiError && error.status === 401) redirect(ROUTES.login);
    throw error;
  });

  return <DashboardView user={user} data={data} />;
}
