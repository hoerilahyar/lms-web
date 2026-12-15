"use client";

import { Badge } from "@/components/ui/Badge";
import { DataTable, type Column } from "@/components/ui/DataTable";
import type { MenuRow } from "@/types/menu";
import { CreateMenuButton } from "./CreateMenuButton";
import { MenuRowActions } from "./MenuRowActions";

const COLUMNS: Column<MenuRow>[] = [
  { key: "id", header: "ID", className: "w-16" },
  { key: "code", header: "Code", cell: (m) => <code className="text-xs">{m.code}</code> },
  { key: "label", header: "Label" },
  { key: "href", header: "Path", cell: (m) => <code className="text-xs">{m.href}</code> },
  { key: "icon", header: "Icon" },
  {
    key: "exact",
    header: "Exact match",
    value: (m) => (m.exact ? "yes" : "no"),
    cell: (m) => (m.exact ? <Badge tone="indigo">Yes</Badge> : <Badge>No</Badge>),
  },
  {
    key: "soon",
    header: "Status",
    value: (m) => (m.soon ? "coming soon" : "live"),
    cell: (m) => (m.soon ? <Badge tone="amber">Coming soon</Badge> : <Badge tone="green">Live</Badge>),
  },
  {
    key: "actions",
    header: "Actions",
    sortable: false,
    searchable: false,
    className: "text-right",
    cell: (m) => <MenuRowActions menu={m} />,
  },
];

export function MenuTable({ menus }: { menus: MenuRow[] }) {
  return (
    <DataTable
      columns={COLUMNS}
      data={menus}
      getRowId={(m) => m.id}
      searchPlaceholder="Search menus..."
      emptyMessage="No menus yet."
      toolbar={<CreateMenuButton />}
    />
  );
}