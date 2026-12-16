"use client";

import { useState, useTransition, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import type { RoleRow } from "@/types/role";
import { createRole, updateRole, type ActionState } from "../actions";

interface RoleFormModalProps {
  /** Pass a role to edit it; leave empty to create a new one. */
  role?: RoleRow;
  onClose: () => void;
}

/** One modal for both create and edit. Render it only while open. */
export function RoleFormModal({ role, onClose }: RoleFormModalProps) {
  const editing = Boolean(role);
  const [state, setState] = useState<ActionState>({});
  const [pending, startTransition] = useTransition();

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget); // read before the transition starts
    startTransition(async () => {
      const result = role ? await updateRole(role.id, form) : await createRole(form);
      if (result.ok) onClose();
      else setState(result);
    });
  };

  const errors = state.fieldErrors ?? {};

  return (
    <Modal title={editing ? "Edit role" : "New role"} onClose={onClose} dismissible={!pending}>
      <form onSubmit={submit} className="space-y-4" noValidate>
        <Input
          name="code"
          label="Code"
          placeholder="admin.reports"
          defaultValue={role?.code}
          readOnly={editing} // the code is the stable identifier, so it cannot be changed
          required
          error={errors.code}
        />
        <Input name="label" label="Name" defaultValue={role?.name} required error={errors.label} />
        <Input name="description" label="Description" placeholder="home" defaultValue={role?.description} error={errors.description} />
        <div className="space-y-2">
          {!editing && <Checkbox name="is_system" label="Active" defaultChecked />}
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