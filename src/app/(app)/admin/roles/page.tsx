import type { Metadata } from "next";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { callApiAs } from "@/lib/auth/guard";
import { RoleTable } from "@/features/roles/components/RoleTable";
import { roleService } from "@/services/role.service";

export const metadata: Metadata = { title: "Roles" };

export default async function AdminRolesPage() {
  const { data: roles } = await callApiAs("admin", roleService.list);
  return (
    <>
      <PageHeader title="Roles" description="Sidebar items managed in the database." />
      <Card>
        <RoleTable roles={roles} />
      </Card>
    </>
  );
}
