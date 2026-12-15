import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

const TONES = {
  neutral: "bg-foreground/10",
  indigo: "bg-indigo-500/15 text-indigo-700 dark:text-indigo-300",
  green: "bg-green-500/15 text-green-700 dark:text-green-300",
  amber: "bg-amber-500/15 text-amber-700 dark:text-amber-300",
};

export function Badge({ tone = "neutral", children }: { tone?: keyof typeof TONES; children: ReactNode }) {
  return <span className={cn("inline-block rounded-full px-2 py-0.5 text-xs font-medium", TONES[tone])}>{children}</span>;
}
