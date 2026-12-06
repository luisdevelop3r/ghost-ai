"use client";

import { useRef, type ReactNode } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

interface AppDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  /** Dialog body content, such as form fields. */
  children?: ReactNode;
  /** Footer actions, such as cancel and confirm buttons. */
  footer?: ReactNode;
  className?: string;
}

/**
 * Shared dialog shell for the app. Wraps the shadcn Dialog primitives with
 * the Ghost AI tokens and the modal radius from context/ui-context.md.
 */
export function AppDialog({
  open,
  onOpenChange,
  title,
  description,
  children,
  footer,
  className,
}: AppDialogProps) {
  // Element that had focus when the dialog opened. Radix only restores focus
  // to a DialogTrigger, and this dialog is opened by external state, so the
  // element is stored here and focused again on close.
  const openerRef = useRef<HTMLElement | null>(null);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={cn(
          "gap-0 overflow-hidden rounded-3xl border border-surface-border bg-elevated p-0 text-copy-primary ring-0 sm:max-w-md",
          className
        )}
        onOpenAutoFocus={() => {
          // Runs before Radix moves focus into the dialog, so activeElement
          // is still the control that opened it.
          const active = document.activeElement;
          openerRef.current =
            active instanceof HTMLElement && active !== document.body
              ? active
              : null;
        }}
        onCloseAutoFocus={(event) => {
          // Prevent Radix's own restore, which targets the missing trigger.
          event.preventDefault();
          openerRef.current?.focus();
        }}
      >
        <DialogHeader className="gap-1.5 px-6 pt-6 pr-12 pb-4">
          <DialogTitle className="text-base font-semibold text-copy-primary">
            {title}
          </DialogTitle>
          {description && (
            <DialogDescription className="text-copy-muted">
              {description}
            </DialogDescription>
          )}
        </DialogHeader>

        {children && <div className="px-6 pb-6">{children}</div>}

        {footer && (
          <div className="flex flex-col-reverse gap-2 border-t border-surface-border bg-surface px-6 py-4 sm:flex-row sm:justify-end">
            {footer}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
