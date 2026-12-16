"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { RoleFormModal } from "./RoleFormModal";

export function CreateRoleButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>New role</Button>
      {open && <RoleFormModal onClose={() => setOpen(false)} />}
    </>
  );
}