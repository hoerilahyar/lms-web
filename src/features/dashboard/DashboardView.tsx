import { StatCard } from "@/components/ui/StatCard";
import { ROLE_LABEL } from "@/lib/constants";
import type { Role, User } from "@/types/auth";
import type { Dashboard } from "@/types/dashboard";

// One dashboard for all roles; the only difference is the text below.
const text: Record<Role, { courses: string; metric: (n: number) => string }> = {
  instructor: { courses: "Courses taught", metric: (n) => `${n} student` },
  student: { courses: "Courses taken", metric: (n) => `${n}% done` },
};

export function DashboardView({ user, data }: { user: User; data: Dashboard }) {
  const t = text[user.role];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Hello, {user.name}</h1>
        <p className="text-sm opacity-60">Dashboard {ROLE_LABEL[user.role]}</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {data.stats.map((s) => <StatCard key={s.label} {...s} />)}
      </div>
      <section className="space-y-3">
        <h2 className="font-semibold">{t.courses}</h2>
        {data.courses.length === 0 && <p className="opacity-60">No courses yet.</p>}
        {data.courses.map((c) => (
          <div key={c.id} className="card flex justify-between gap-4">
            <span>{c.title}</span>
            <span className="text-sm opacity-60">{t.metric(c.metric)}</span>
          </div>
        ))}
      </section>
    </div>
  );
}
