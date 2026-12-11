import type { Stat } from "@/types/dashboard";

export function StatCard({ label, value, unit = "" }: Stat) {
  return (
    <div className="card">
      <p className="text-sm opacity-60">{label}</p>
      <p className="mt-1 text-3xl font-bold">{value}{unit}</p>
    </div>
  );
}
