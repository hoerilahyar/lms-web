import type { Metadata } from "next";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { callApiAs } from "@/lib/auth/guard";
import { MenuTable } from "@/features/menus/components/MenuTable";
import { menuService } from "@/services/menu.service";

export const metadata: Metadata = { title: "Menus" };

export default async function AdminMenusPage() {
  const { data: menus } = await callApiAs("admin", menuService.list);
  return (
    <>
      <PageHeader title="Menus" description="Sidebar items managed in the database." />
      <Card>
        <MenuTable menus={menus} />
      </Card>
    </>
  );
}
