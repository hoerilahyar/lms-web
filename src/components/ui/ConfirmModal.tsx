"use client";

import type { ReactNode } from "react";
import { Button } from "./Button";
import { Modal } from "./Modal";

interface ConfirmModalProps {
  title: string;
  children: ReactNode;
  confirmLabel?: string;
  pending?: boolean;
  error?: string;
  onConfirm: () => void;
  onClose: () => void;
}

/** Confirmation dialog for destructive actions (delete, revoke, ...). */
export function ConfirmModal({
  title,
  children,
  confirmLabel = "Delete",
  pending,
  error,
  onConfirm,
  onClose,
}: ConfirmModalProps) {
  return (
    <Modal title={title} onClose={onClose} dismissible={!pending}>
      <div className="text-sm">{children}</div>
      {error && (
        <p role="alert" className="mt-3 text-sm text-red-600">
          {error}
        </p>
      )}
      <div className="mt-6 flex justify-end gap-2">
        <Button type="button" variant="ghost" onClick={onClose} disabled={pending}>
          Cancel
        </Button>
        <Button type="button" onClick={onConfirm} loading={pending} className="bg-red-600 hover:bg-red-500">
          {pending ? "Deleting..." : confirmLabel}
        </Button>
      </div>
    </Modal>
  );
}