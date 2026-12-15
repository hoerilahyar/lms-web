import { ROLE_LABEL } from "@/lib/constants";
import type { Role } from "@/types/auth";
import { Badge } from "./Badge";

const TONE = { admin: "amber", instructor: "indigo", student: "green" } as const;

export function RoleBadge({ role }: { role: Role }) {
  return <Badge tone={TONE[role]}>{ROLE_LABEL[role]}</Badge>;
}
