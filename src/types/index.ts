export type SectionType =
  | "executive_summary"
  | "scope_of_work"
  | "deliverables"
  | "timeline"
  | "pricing"
  | "terms_conditions";

export interface Project {
  id: string;
  title: string;
  clientName: string;
  clientCompany: string | null;
  clientEmail: string | null;
  status: "draft" | "generating" | "completed";
  createdAt: string;
  updatedAt: string;
}

export interface SowSection {
  id: string;
  projectId: string;
  sectionType: SectionType;
  title: string;
  content: string;
  sortOrder: number;
  aiGenerated: boolean;
}
