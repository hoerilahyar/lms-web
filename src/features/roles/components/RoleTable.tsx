"use client";

import { Badge } from "@/components/ui/Badge";
import { DataTable, type Column } from "@/components/ui/DataTable";
import type { RoleRow } from "@/types/role";
import { CreateRoleButton } from "./CreateRoleButton";
import { RoleRowActions } from "./RoleRowActions";

const COLUMNS: Column<RoleRow>[] = [
  { key: "id", header: "ID", className: "w-16" },
  { key: "code", header: "Code", cell: (m) => <code className="text-xs">{m.code}</code> },
  { key: "name", header: "Name" },
  { key: "description", header: "Description" },
  {
    key: "system",
    header: "Is System",
    value: (m) => (m.is_system ? "yes" : "no"),
    cell: (m) => (m.is_system ? <Badge tone="amber">No</Badge> : <Badge tone="green">Yes</Badge>),
  },
  {
    key: "actions",
    header: "Actions",
    sortable: false,
    searchable: false,
    className: "text-right",
    cell: (m) => <RoleRowActions role={m} />,
  },
];

export function RoleTable({ roles }: { roles: RoleRow[] }) {
  return (
    <DataTable
      columns={COLUMNS}
      data={roles}
      getRowId={(m) => m.id}
      searchPlaceholder="Search roles..."
      emptyMessage="No roles yet."
      toolbar={<CreateRoleButton />}
    />
  );
}