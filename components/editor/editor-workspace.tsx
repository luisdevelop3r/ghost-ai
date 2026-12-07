"use client";

import { useState } from "react";

import { CreateProjectDialog } from "@/components/editor/create-project-dialog";
import { DeleteProjectDialog } from "@/components/editor/delete-project-dialog";
import { EditorHome } from "@/components/editor/editor-home";
import { EditorNavbar } from "@/components/editor/editor-navbar";
import { ProjectSidebar } from "@/components/editor/project-sidebar";
import { RenameProjectDialog } from "@/components/editor/rename-project-dialog";
import { useProjectDialogs } from "@/hooks/use-project-dialogs";
import { MOCK_PROJECTS } from "@/lib/mock-projects";

/** Editor screen shell: navbar on top, sidebar overlay over the editor home. */
export function EditorWorkspace() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  // No handlers yet: confirming closes the dialog and changes nothing else.
  const dialogs = useProjectDialogs();

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-page text-copy-primary">
      <EditorNavbar
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={() => setIsSidebarOpen((open) => !open)}
      />
      <main className="relative min-h-0 flex-1">
        <EditorHome onNewProject={dialogs.openCreate} />
        <ProjectSidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          projects={MOCK_PROJECTS}
          onCreateProject={dialogs.openCreate}
          onRenameProject={dialogs.openRename}
          onDeleteProject={dialogs.openDelete}
        />
      </main>

      <CreateProjectDialog
        open={dialogs.openDialog === "create"}
        name={dialogs.name}
        isLoading={dialogs.isLoading}
        onNameChange={dialogs.setName}
        onClose={dialogs.close}
        onSubmit={dialogs.submit}
      />
      <RenameProjectDialog
        open={dialogs.openDialog === "rename"}
        projectName={dialogs.targetProject?.name ?? ""}
        name={dialogs.name}
        isLoading={dialogs.isLoading}
        onNameChange={dialogs.setName}
        onClose={dialogs.close}
        onSubmit={dialogs.submit}
      />
      <DeleteProjectDialog
        open={dialogs.openDialog === "delete"}
        projectName={dialogs.targetProject?.name ?? ""}
        isLoading={dialogs.isLoading}
        onClose={dialogs.close}
        onConfirm={dialogs.submit}
      />
    </div>
  );
}
