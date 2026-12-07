"use client";

import {
  FolderOpen,
  Pencil,
  Plus,
  Trash2,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import type { ProjectSummary } from "@/types/project";

interface ProjectSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  projects: ProjectSummary[];
  onCreateProject: () => void;
  onRenameProject: (project: ProjectSummary) => void;
  onDeleteProject: (project: ProjectSummary) => void;
}

/**
 * Floating overlay. It is absolutely positioned, so the parent must be a
 * positioned container (for example `relative`) that sits below the navbar.
 * Opening it does not change the layout of the parent.
 */
export function ProjectSidebar({
  isOpen,
  onClose,
  projects,
  onCreateProject,
  onRenameProject,
  onDeleteProject,
}: ProjectSidebarProps) {
  const ownedProjects = projects.filter((project) => project.isOwner);
  const sharedProjects = projects.filter((project) => !project.isOwner);

  return (
    <>
      {/* Mobile only: tapping outside the sidebar closes it. */}
      {isOpen && (
        <button
          type="button"
          aria-hidden="true"
          tabIndex={-1}
          onClick={onClose}
          className="absolute inset-0 z-30 cursor-default bg-page/60 md:hidden"
        />
      )}
      <aside
        aria-label="Projects"
        className={cn(
          "absolute inset-y-2 left-2 z-40 flex w-72 flex-col overflow-hidden rounded-2xl border border-surface-border bg-surface/90 shadow-2xl backdrop-blur-md transition-[translate,visibility] duration-300 ease-out motion-reduce:transition-none",
          isOpen ? "visible translate-x-0" : "invisible -translate-x-[110%]",
        )}
      >
        <div className="flex items-center justify-between border-b border-surface-border px-4 py-3">
          <h2 className="text-sm font-semibold text-copy-primary">Projects</h2>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onClose}
            aria-label="Close projects sidebar"
          >
            <X />
          </Button>
        </div>

        <Tabs defaultValue="my-projects" className="min-h-0 flex-1 p-4">
          <TabsList className="w-full">
            <TabsTrigger value="my-projects">My Projects</TabsTrigger>
            <TabsTrigger value="shared">Shared</TabsTrigger>
          </TabsList>
          <TabsContent
            value="my-projects"
            className="flex min-h-0 flex-col overflow-y-auto"
          >
            {ownedProjects.length > 0 ? (
              <ProjectList
                projects={ownedProjects}
                onRename={onRenameProject}
                onDelete={onDeleteProject}
              />
            ) : (
              <ProjectsEmptyState
                icon={FolderOpen}
                title="No projects yet"
                description="Create a project to start designing a system."
              />
            )}
          </TabsContent>
          <TabsContent value="shared" className="flex flex-col">
            {sharedProjects.length > 0 ? (
              <ProjectList
                projects={sharedProjects}
                onRename={onRenameProject}
                onDelete={onDeleteProject}
              />
            ) : (
              <ProjectsEmptyState
                icon={Users}
                title="No shared projects"
                description="Projects shared with you will appear here."
              />
            )}
          </TabsContent>
        </Tabs>

        <div className="border-t border-surface-border p-4">
          <Button className="w-full" onClick={onCreateProject}>
            <Plus />
            New Project
          </Button>
        </div>
      </aside>
    </>
  );
}

interface ProjectListProps {
  projects: ProjectSummary[];
  onRename: (project: ProjectSummary) => void;
  onDelete: (project: ProjectSummary) => void;
}

function ProjectList({ projects, onRename, onDelete }: ProjectListProps) {
  return (
    <ul className="flex flex-col gap-1">
      {projects.map((project) => (
        <li
          key={project.id}
          className="flex items-center justify-between gap-2 rounded-xl px-3 py-2 hover:bg-subtle"
        >
          <span className="truncate text-sm text-copy-secondary">
            {project.name}
          </span>
          {/* Collaborator projects never show actions. */}
          {project.isOwner && (
            <div className="flex shrink-0 items-center gap-1">
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => onRename(project)}
                aria-label={`Rename ${project.name}`}
              >
                <Pencil />
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => onDelete(project)}
                aria-label={`Delete ${project.name}`}
              >
                <Trash2 />
              </Button>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

interface ProjectsEmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

function ProjectsEmptyState({
  icon: Icon,
  title,
  description,
}: ProjectsEmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 px-4 py-12 text-center">
      <Icon className="h-8 w-8 text-copy-faint" />
      <p className="text-sm font-medium text-copy-secondary">{title}</p>
      <p className="text-sm text-copy-muted">{description}</p>
    </div>
  );
}
