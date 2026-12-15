import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHeader } from "@/components/ui/PageHeader";
import { pluralize } from "@/lib/utils/format";
import type { User } from "@/types/auth";
import type { InstructorDashboard as InstructorDashboardData } from "@/types/dashboard";
import { StatGrid } from "./StatGrid";

export function InstructorDashboard({ user, data }: { user: User; data: InstructorDashboardData }) {
  return (
    <>
      <PageHeader title={`Hello, ${user.name}`} description="Your teaching overview" />
      <div className="space-y-8">
        <StatGrid stats={data.stats} />
        <Card title="Courses taught">
          {data.courses.length === 0 ? (
            <EmptyState message="You have no courses yet." />
          ) : (
            <ul className="divide-y divide-foreground/10">
              {data.courses.map((course) => (
                <li key={course.id} className="flex items-center justify-between gap-4 py-3">
                  <span className="font-medium">{course.title}</span>
                  <span className="text-sm opacity-60">
                    {pluralize(course.students, "student")} · {pluralize(course.lessons, "lesson")}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </>
  );
}
