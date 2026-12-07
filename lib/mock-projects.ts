import type { ProjectSummary } from "@/types/project";

/** Mock data until project persistence exists. */
export const MOCK_PROJECTS: ProjectSummary[] = [
  { id: "p1", name: "Payments Platform", isOwner: true },
  { id: "p2", name: "Realtime Chat Backend", isOwner: true },
  { id: "p3", name: "Analytics Pipeline", isOwner: true },
  { id: "p4", name: "Inventory Microservices", isOwner: false },
  { id: "p5", name: "Notification Service", isOwner: false },
];
