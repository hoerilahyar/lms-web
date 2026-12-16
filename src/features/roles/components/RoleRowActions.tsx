"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/Button";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import type { RoleRow } from "@/types/role";
import { deleteRole } from "../actions";
import { RoleFormModal } from "./RoleFormModal";

type Dialog = "edit" | "delete" | null;

export function RoleRowActions({ role }: { role: RoleRow }) {
  const [dialog, setDialog] = useState<Dialog>(null);
  const [error, setError] = useState<string>();
  const [pending, startTransition] = useTransition();

  const close = () => {
    setDialog(null);
    setError(undefined);
  };

  const confirmDelete = () => {
    startTransition(async () => {
      const result = await deleteRole(role.id);
      if (result.ok) close();
      else setError(result.error);
    });
  };

  return (
    <div className="flex justify-end gap-1">
      <Button variant="ghost" className="px-3 py-1" onClick={() => setDialog("edit")}>
        Edit
      </Button>
      <Button variant="ghost" className="px-3 py-1 text-red-600" onClick={() => setDialog("delete")}>
        Delete
      </Button>

      {dialog === "edit" && <RoleFormModal role={role} onClose={close} />}
      {dialog === "delete" && (
        <ConfirmModal title="Delete role" pending={pending} error={error} onConfirm={confirmDelete} onClose={close}>
          Delete <strong>{role.name || role.code}</strong> (<code>{role.code}</code>)? This cannot be undone.
        </ConfirmModal>
      )}
    </div>
  );
}