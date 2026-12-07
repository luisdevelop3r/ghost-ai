"use client";

import type { FormEvent } from "react";

import { AppDialog } from "@/components/shared/app-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface RenameProjectDialogProps {
  open: boolean;
  /** Current name of the project being renamed. */
  projectName: string;
  name: string;
  isLoading: boolean;
  onNameChange: (name: string) => void;
  onClose: () => void;
  onSubmit: () => void;
}

const FORM_ID = "rename-project-form";

export function RenameProjectDialog({
  open,
  projectName,
  name,
  isLoading,
  onNameChange,
  onClose,
  onSubmit,
}: RenameProjectDialogProps) {
  const canSubmit = name.trim() !== "" && !isLoading;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (canSubmit) onSubmit();
  }

  return (
    <AppDialog
      open={open}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
      title="Rename Project"
      description={`Current name: ${projectName}`}
      footer={
        <>
          <Button variant="outline" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button type="submit" form={FORM_ID} disabled={!canSubmit}>
            Rename
          </Button>
        </>
      }
    >
      <form
        id={FORM_ID}
        onSubmit={handleSubmit}
        className="flex flex-col gap-3"
      >
        <label
          htmlFor="rename-project-name"
          className="text-sm font-medium text-copy-secondary"
        >
          New name
        </label>
        <Input
          id="rename-project-name"
          value={name}
          onChange={(event) => onNameChange(event.target.value)}
          autoComplete="off"
          autoFocus
          disabled={isLoading}
        />
      </form>
    </AppDialog>
  );
}
