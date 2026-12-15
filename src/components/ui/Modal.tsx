"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

interface ModalProps {
  title: string;
  onClose: () => void;
  children: ReactNode;
  /** Set to false while a request is running, so Esc and backdrop clicks are ignored. Default: true. */
  dismissible?: boolean;
  className?: string;
}

/**
 * Modal built on the native <dialog>: focus trap, Esc key and inert background come from the browser.
 * Render it only while it is open (`{open && <Modal ... />}`), so its content state resets on every open.
 */
export function Modal({ title, onClose, children, dismissible = true, className }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const close = () => {
    if (dismissible) onClose();
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault(); // we unmount the dialog ourselves
        close();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close(); // click on the backdrop
      }}
      className={cn(
        "m-auto w-[calc(100%-2rem)] max-w-md rounded-xl border border-foreground/15 bg-background p-0 text-foreground backdrop:bg-black/50",
        className,
      )}
    >
      <div className="p-6">
        <div className="mb-4 flex items-start justify-between gap-4">
          <h2 id={titleId} className="text-lg font-semibold">
            {title}
          </h2>
          <button
            type="button"
            onClick={close}
            disabled={!dismissible}
            aria-label="Close"
            className="-mr-2 -mt-1 rounded-lg px-2 py-1 hover:bg-foreground/10 disabled:opacity-40"
          >
            ✕
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}