/** A project as shown in the editor sidebar. */
export interface ProjectSummary {
  id: string;
  name: string;
  /** True when the signed-in user owns the project. False for collaborator projects. */
  isOwner: boolean;
}
