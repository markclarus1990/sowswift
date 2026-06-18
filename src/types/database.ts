export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          display_name: string | null;
          company_name: string | null;
          created_at: string;
        };
        Insert: {
          id: string;
          display_name?: string | null;
          company_name?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          display_name?: string | null;
          company_name?: string | null;
          created_at?: string;
        };
      };
      proposals: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          client_name: string;
          client_company: string | null;
          client_email: string | null;
          project_description: string | null;
          client_deliverables: string | null;
          client_timeline: string | null;
          budget: string | null;
          notes: string | null;
          status: "draft" | "generating" | "completed";
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          title: string;
          client_name: string;
          client_company?: string | null;
          client_email?: string | null;
          project_description?: string | null;
          client_deliverables?: string | null;
          client_timeline?: string | null;
          budget?: string | null;
          notes?: string | null;
          status?: "draft" | "generating" | "completed";
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          title?: string;
          client_name?: string;
          client_company?: string | null;
          client_email?: string | null;
          project_description?: string | null;
          client_deliverables?: string | null;
          client_timeline?: string | null;
          budget?: string | null;
          notes?: string | null;
          status?: "draft" | "generating" | "completed";
          created_at?: string;
          updated_at?: string;
        };
      };
      proposal_sections: {
        Row: {
          id: string;
          proposal_id: string;
          section_type:
            | "executive_summary"
            | "scope_of_work"
            | "deliverables"
            | "timeline"
            | "pricing"
            | "terms_conditions";
          title: string;
          content: string;
          sort_order: number;
          ai_generated: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          proposal_id: string;
          section_type:
            | "executive_summary"
            | "scope_of_work"
            | "deliverables"
            | "timeline"
            | "pricing"
            | "terms_conditions";
          title: string;
          content?: string;
          sort_order: number;
          ai_generated?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          proposal_id?: string;
          section_type?:
            | "executive_summary"
            | "scope_of_work"
            | "deliverables"
            | "timeline"
            | "pricing"
            | "terms_conditions";
          title?: string;
          content?: string;
          sort_order?: number;
          ai_generated?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
  };
}
