import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHeader } from "@/components/ui/PageHeader";
import { formatDate } from "@/lib/utils/format";
import type { User } from "@/types/auth";
import type { AdminDashboard as AdminDashboardData } from "@/types/dashboard";
import { StatGrid } from "./StatGrid";

export function AdminDashboard({ user, data }: { user: User; data: AdminDashboardData }) {
  return (
    <>
      <PageHeader title={`Hello, ${user.name}`} description="Platform overview" />
      <div className="space-y-8">
        <StatGrid stats={data.stats} />
        <Card title="Recent users">
          {data.recentUsers.length === 0 ? (
            <EmptyState message="No users yet." />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="opacity-60">
                  <tr>
                    <th className="py-2 pr-4 font-medium">Name</th>
                    <th className="py-2 pr-4 font-medium">Email</th>
                    <th className="py-2 pr-4 font-medium">Status</th>
                    <th className="py-2 font-medium">Joined</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-foreground/10">
                  {data.recentUsers.map((u) => (
                    <tr key={u.id}>
                      <td className="py-3 pr-4">{u.name}</td>
                      <td className="py-3 pr-4 opacity-70">{u.email}</td>
                      <td className="py-3 pr-4">
                        <Badge tone={u.isActive ? "green" : "neutral"}>{u.isActive ? "Active" : "Inactive"}</Badge>
                      </td>
                      <td className="py-3 opacity-70">{formatDate(u.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>
    </>
  );
}
