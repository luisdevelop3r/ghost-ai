"use client";

import { useCallback, useState } from "react";

import type { ProjectSummary } from "@/types/project";

export type ProjectDialogKind = "create" | "rename" | "delete";

interface UseProjectDialogsOptions {
  /** Called on confirm. Optional, so the dialogs work without persistence. */
  onCreate?: (name: string) => void | Promise<void>;
  onRename?: (project: ProjectSummary, name: string) => void | Promise<void>;
  onDelete?: (project: ProjectSummary) => void | Promise<void>;
}

/**
 * Owns the state of the project dialogs: which one is open, the project it
 * targets, the name field, and the loading flag. Only one dialog is open at
 * a time. The target and the name are kept after close, so the dialog text
 * does not change during its exit animation. The next open replaces them.
 */
export function useProjectDialogs({
  onCreate,
  onRename,
  onDelete,
}: UseProjectDialogsOptions = {}) {
  const [openDialog, setOpenDialog] = useState<ProjectDialogKind | null>(null);
  const [targetProject, setTargetProject] = useState<ProjectSummary | null>(
    null,
  );
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const openCreate = useCallback(() => {
    setTargetProject(null);
    setName("");
    setOpenDialog("create");
  }, []);

  const openRename = useCallback((project: ProjectSummary) => {
    setTargetProject(project);
    setName(project.name);
    setOpenDialog("rename");
  }, []);

  const openDelete = useCallback((project: ProjectSummary) => {
    setTargetProject(project);
    setName("");
    setOpenDialog("delete");
  }, []);

  const close = useCallback(() => {
    // The dialog cannot be dismissed while a confirm is running.
    if (!isLoading) setOpenDialog(null);
  }, [isLoading]);

  const submit = useCallback(async () => {
    if (!openDialog || isLoading) return;
    setIsLoading(true);
    try {
      if (openDialog === "create") {
        await onCreate?.(name.trim());
      } else if (targetProject && openDialog === "rename") {
        await onRename?.(targetProject, name.trim());
      } else if (targetProject && openDialog === "delete") {
        await onDelete?.(targetProject);
      }
      setOpenDialog(null);
    } finally {
      setIsLoading(false);
    }
  }, [
    openDialog,
    isLoading,
    name,
    targetProject,
    onCreate,
    onRename,
    onDelete,
  ]);

  return {
    openDialog,
    targetProject,
    name,
    setName,
    isLoading,
    openCreate,
    openRename,
    openDelete,
    close,
    submit,
  };
}
