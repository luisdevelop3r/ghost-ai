"use client";

import type { FormEvent } from "react";

import { AppDialog } from "@/components/shared/app-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { validateProjectName } from "@/lib/project-name";
import { slugify } from "@/lib/slugify";

interface CreateProjectDialogProps {
  open: boolean;
  name: string;
  isLoading: boolean;
  onNameChange: (name: string) => void;
  onClose: () => void;
  onSubmit: () => void;
}

const FORM_ID = "create-project-form";
const ERROR_ID = "create-project-name-error";

export function CreateProjectDialog({
  open,
  name,
  isLoading,
  onNameChange,
  onClose,
  onSubmit,
}: CreateProjectDialogProps) {
  const slug = slugify(name);
  const { isValid, error } = validateProjectName(name);
  const canSubmit = isValid && !isLoading;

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
      title="Create Project"
      description="Give your architecture workspace a name."
      footer={
        <>
          <Button variant="outline" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button type="submit" form={FORM_ID} disabled={!canSubmit}>
            Create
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
          htmlFor="create-project-name"
          className="text-sm font-medium text-copy-secondary"
        >
          Project name
        </label>
        <Input
          id="create-project-name"
          value={name}
          onChange={(event) => onNameChange(event.target.value)}
          placeholder="My architecture"
          autoComplete="off"
          disabled={isLoading}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? ERROR_ID : undefined}
        />
        {error && (
          <p id={ERROR_ID} role="alert" className="text-sm text-error">
            {error}
          </p>
        )}
        <p className="text-sm text-copy-muted">
          Slug:{" "}
          <span className="font-mono break-all text-copy-secondary">
            {slug || "—"}
          </span>
        </p>
      </form>
    </AppDialog>
  );
}
