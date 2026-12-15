import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProgressBar } from "@/components/ui/ProgressBar";
import type { User } from "@/types/auth";
import type { StudentDashboard as StudentDashboardData } from "@/types/dashboard";
import { StatGrid } from "./StatGrid";

export function StudentDashboard({ user, data }: { user: User; data: StudentDashboardData }) {
  return (
    <>
      <PageHeader title={`Hello, ${user.name}`} description="Your learning progress" />
      <div className="space-y-8">
        <StatGrid stats={data.stats} />
        <Card title="My courses">
          {data.courses.length === 0 ? (
            <EmptyState message="You are not enrolled in any course yet." />
          ) : (
            <ul className="space-y-5">
              {data.courses.map((course) => (
                <li key={course.id} className="space-y-2">
                  <div className="flex items-baseline justify-between gap-4">
                    <div>
                      <p className="font-medium">{course.title}</p>
                      <p className="text-sm opacity-60">{course.instructor}</p>
                    </div>
                    <span className="text-sm opacity-60">{course.progress}%</span>
                  </div>
                  <ProgressBar value={course.progress} />
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </>
  );
}
