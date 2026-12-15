"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { MenuFormModal } from "./MenuFormModal";

export function CreateMenuButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>New menu</Button>
      {open && <MenuFormModal onClose={() => setOpen(false)} />}
    </>
  );
}