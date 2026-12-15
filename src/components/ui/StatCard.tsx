import type { Stat } from "@/types/dashboard";
import { Card } from "./Card";

export function StatCard({ label, value, unit = "" }: Stat) {
  return (
    <Card>
      <p className="text-sm opacity-60">{label}</p>
      <p className="mt-1 text-3xl font-bold">
        {value}
        {unit}
      </p>
    </Card>
  );
}
