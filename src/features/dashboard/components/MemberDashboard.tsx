import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { ROLE_LABEL } from "@/lib/constants";
import { formatDate } from "@/lib/utils/format";
import type { User } from "@/types/auth";
import type { MemberDashboard as MemberDashboardData } from "@/types/dashboard";
import { StatGrid } from "./StatGrid";

// Used by instructor and student. Course data will be added once the API has a course module.
export function MemberDashboard({ user, data }: { user: User; data: MemberDashboardData }) {
  return (
    <>
      <PageHeader title={`Hello, ${user.name}`} description={`${ROLE_LABEL[user.role]} dashboard`} />
      <div className="space-y-8">
        <StatGrid
          stats={[
            { label: "Roles", value: user.roles.length },
            { label: "Permissions", value: user.permissions.length },
          ]}
        />
        <div className="grid gap-4 md:grid-cols-2">
          <Card title="Account">
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="opacity-60">Email</dt>
                <dd>{user.email}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="opacity-60">Member since</dt>
                <dd>{formatDate(data.memberSince)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="opacity-60">Last sign-in</dt>
                <dd>{data.lastLoginAt ? formatDate(data.lastLoginAt) : "-"}</dd>
              </div>
            </dl>
          </Card>
          <Card title="Your permissions">
            <div className="flex flex-wrap gap-2">
              {user.permissions.map((code) => (
                <Badge key={code}>{code}</Badge>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
