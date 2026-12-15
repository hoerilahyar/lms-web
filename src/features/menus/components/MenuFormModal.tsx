"use client";

import { useState, useTransition, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import type { MenuRow } from "@/types/menu";
import { createMenu, updateMenu, type ActionState } from "../actions";

interface MenuFormModalProps {
  /** Pass a menu to edit it; leave empty to create a new one. */
  menu?: MenuRow;
  onClose: () => void;
}

/** One modal for both create and edit. Render it only while open. */
export function MenuFormModal({ menu, onClose }: MenuFormModalProps) {
  const editing = Boolean(menu);
  const [state, setState] = useState<ActionState>({});
  const [pending, startTransition] = useTransition();

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget); // read before the transition starts
    startTransition(async () => {
      const result = menu ? await updateMenu(menu.id, form) : await createMenu(form);
      if (result.ok) onClose();
      else setState(result);
    });
  };

  const errors = state.fieldErrors ?? {};

  return (
    <Modal title={editing ? "Edit menu" : "New menu"} onClose={onClose} dismissible={!pending}>
      <form onSubmit={submit} className="space-y-4" noValidate>
        <Input
          name="code"
          label="Code"
          placeholder="admin.reports"
          defaultValue={menu?.code}
          readOnly={editing} // the code is the stable identifier, so it cannot be changed
          required
          error={errors.code}
        />
        <Input name="label" label="Label" defaultValue={menu?.label} required error={errors.label} />
        <Input name="href" label="Path" placeholder="/admin/reports" defaultValue={menu?.href} required error={errors.href} />
        <Input name="icon" label="Icon" placeholder="home" defaultValue={menu?.icon} error={errors.icon} />
        {!editing && (
          <Input name="sort_order" type="number" label="Order" defaultValue={0} error={errors.sort_order} />
        )}
        <div className="space-y-2">
          <Checkbox name="exact" label="Exact path match" defaultChecked={menu?.exact} />
          <Checkbox name="soon" label="Coming soon (shown disabled)" defaultChecked={menu?.soon} />
          {!editing && <Checkbox name="is_active" label="Active" defaultChecked />}
        </div>

        {state.error && (
          <p role="alert" className="text-sm text-red-600">
            {state.error}
          </p>
        )}

        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="ghost" onClick={onClose} disabled={pending}>
            Cancel
          </Button>
          <Button type="submit" loading={pending}>
            {pending ? "Saving..." : "Save"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}