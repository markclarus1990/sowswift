"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createServerClient } from "@/lib/supabase/server";

const SECTION_TITLES: Record<string, string> = {
  executive_summary: "Executive Summary",
  scope_of_work: "Scope of Work",
  deliverables: "Deliverables",
  timeline: "Timeline",
  pricing: "Pricing",
  terms_conditions: "Terms & Conditions",
};

const SECTION_ORDER: string[] = [
  "executive_summary",
  "scope_of_work",
  "deliverables",
  "timeline",
  "pricing",
  "terms_conditions",
];

export async function createProposal(
  _prevState: { error: string } | undefined,
  formData: FormData,
) {
  const supabase = await createServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "You must be signed in to create a proposal." };
  }

  const { data: proposal, error } = await supabase
    .from("proposals")
    .insert({
      user_id: user.id,
      title: formData.get("title") as string,
      client_name: formData.get("client_name") as string,
      client_company: (formData.get("client_company") as string) || null,
      client_email: (formData.get("client_email") as string) || null,
      project_description: (formData.get("project_description") as string) || null,
      client_deliverables: (formData.get("client_deliverables") as string) || null,
      client_timeline: (formData.get("client_timeline") as string) || null,
      budget: (formData.get("budget") as string) || null,
      notes: (formData.get("notes") as string) || null,
    })
    .select()
    .single();

  if (error) {
    return { error: error.message };
  }

  const sections = SECTION_ORDER.map((type, index) => ({
    proposal_id: proposal.id,
    section_type: type,
    title: SECTION_TITLES[type],
    content: "",
    sort_order: index,
  }));

  const { error: sectionsError } = await supabase
    .from("proposal_sections")
    .insert(sections);

  if (sectionsError) {
    return { error: sectionsError.message };
  }

  revalidatePath("/proposals");
  redirect(`/proposals/${proposal.id}`);
}

export async function updateProposalSection(
  sectionId: string,
  proposalId: string,
  content: string,
) {
  const supabase = await createServerClient();

  const { error } = await supabase
    .from("proposal_sections")
    .update({ content })
    .eq("id", sectionId);

  if (error) {
    return { error: error.message };
  }

  revalidatePath(`/proposals/${proposalId}`);
}

export async function deleteProposal(id: string) {
  const supabase = await createServerClient();

  const { error } = await supabase.from("proposals").delete().eq("id", id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/proposals");
}
