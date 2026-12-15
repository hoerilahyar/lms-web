import { StatCard } from "@/components/ui/StatCard";
import type { Stat } from "@/types/dashboard";

export function StatGrid({ stats }: { stats: Stat[] }) {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(12rem,1fr))] gap-4">
      {stats.map((stat) => (
        <StatCard key={stat.label} {...stat} />
      ))}
    </div>
  );
}
