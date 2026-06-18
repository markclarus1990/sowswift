export type SectionType =
  | "executive_summary"
  | "scope_of_work"
  | "deliverables"
  | "timeline"
  | "pricing"
  | "terms_conditions";

export interface Proposal {
  id: string;
  userId: string;
  title: string;
  clientName: string;
  clientCompany: string | null;
  clientEmail: string | null;
  projectDescription: string | null;
  clientDeliverables: string | null;
  clientTimeline: string | null;
  budget: string | null;
  notes: string | null;
  status: "draft" | "generating" | "completed";
  createdAt: string;
  updatedAt: string;
}

export interface ProposalSection {
  id: string;
  proposalId: string;
  sectionType: SectionType;
  title: string;
  content: string;
  sortOrder: number;
  aiGenerated: boolean;
}
