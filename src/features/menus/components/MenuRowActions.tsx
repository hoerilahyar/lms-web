"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/Button";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import type { MenuRow } from "@/types/menu";
import { deleteMenu } from "../actions";
import { MenuFormModal } from "./MenuFormModal";

type Dialog = "edit" | "delete" | null;

export function MenuRowActions({ menu }: { menu: MenuRow }) {
  const [dialog, setDialog] = useState<Dialog>(null);
  const [error, setError] = useState<string>();
  const [pending, startTransition] = useTransition();

  const close = () => {
    setDialog(null);
    setError(undefined);
  };

  const confirmDelete = () => {
    startTransition(async () => {
      const result = await deleteMenu(menu.id);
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

      {dialog === "edit" && <MenuFormModal menu={menu} onClose={close} />}
      {dialog === "delete" && (
        <ConfirmModal title="Delete menu" pending={pending} error={error} onConfirm={confirmDelete} onClose={close}>
          Delete <strong>{menu.label || menu.code}</strong> (<code>{menu.code}</code>)? This cannot be undone.
        </ConfirmModal>
      )}
    </div>
  );
}