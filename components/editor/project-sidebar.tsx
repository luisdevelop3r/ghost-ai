"use client";

import { FolderOpen, Plus, Users, X, type LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

interface ProjectSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Floating overlay. It is absolutely positioned, so the parent must be a
 * positioned container (for example `relative`) that sits below the navbar.
 * Opening it does not change the layout of the parent.
 */
export function ProjectSidebar({ isOpen, onClose }: ProjectSidebarProps) {
  return (
    <aside
      aria-label="Projects"
      className={cn(
        "absolute inset-y-2 left-2 z-40 flex w-72 flex-col overflow-hidden rounded-2xl border border-surface-border bg-surface/90 shadow-2xl backdrop-blur-md transition-[translate,visibility] duration-300 ease-out motion-reduce:transition-none",
        isOpen ? "visible translate-x-0" : "invisible -translate-x-[110%]"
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
        <TabsContent value="my-projects" className="flex flex-col">
          <ProjectsEmptyState
            icon={FolderOpen}
            title="No projects yet"
            description="Create a project to start designing a system."
          />
        </TabsContent>
        <TabsContent value="shared" className="flex flex-col">
          <ProjectsEmptyState
            icon={Users}
            title="No shared projects"
            description="Projects shared with you will appear here."
          />
        </TabsContent>
      </Tabs>

      <div className="border-t border-surface-border p-4">
        <Button className="w-full">
          <Plus />
          New Project
        </Button>
      </div>
    </aside>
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
