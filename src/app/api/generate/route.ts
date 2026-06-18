import { NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase/server";
import { generateProposal, GenerateError } from "@/lib/openai/generate-proposal";

export async function POST(request: Request) {
  let proposalId: string | null = null;

  try {
    const body = await request.json();
    proposalId = body?.proposalId;

    if (!proposalId || typeof proposalId !== "string") {
      return NextResponse.json(
        { error: "Missing proposalId" },
        { status: 400 },
      );
    }

    const supabase = await createServerClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 },
      );
    }

    const { data: proposal } = await supabase
      .from("proposals")
      .select("*")
      .eq("id", proposalId)
      .single();

    if (!proposal) {
      return NextResponse.json(
        { error: "Proposal not found" },
        { status: 404 },
      );
    }

    const { data: sections } = await supabase
      .from("proposal_sections")
      .select("id, section_type")
      .eq("proposal_id", proposalId);

    if (!sections || sections.length !== 6) {
      return NextResponse.json(
        { error: "Proposal sections not found" },
        { status: 500 },
      );
    }

    await supabase
      .from("proposals")
      .update({ status: "generating" })
      .eq("id", proposalId);

    const generated = await generateProposal({
      title: proposal.title,
      clientName: proposal.client_name,
      clientCompany: proposal.client_company,
      clientEmail: proposal.client_email,
      projectDescription: proposal.project_description,
      clientDeliverables: proposal.client_deliverables,
      clientTimeline: proposal.client_timeline,
      budget: proposal.budget,
      notes: proposal.notes,
    });

    const sectionContentMap: Record<string, string> = {
      executive_summary: generated.executiveSummary,
      scope_of_work: generated.scopeOfWork,
      deliverables: generated.deliverables,
      timeline: generated.timeline,
      pricing: generated.pricing,
      terms_conditions: generated.termsAndConditions,
    };

    for (const section of sections) {
      const content = sectionContentMap[section.section_type];

      if (content) {
        await supabase
          .from("proposal_sections")
          .update({ content, ai_generated: true })
          .eq("id", section.id);
      }
    }

    await supabase
      .from("proposals")
      .update({ status: "completed" })
      .eq("id", proposalId);

    return NextResponse.json({ success: true });
  } catch (error) {
    if (proposalId && error instanceof GenerateError) {
      const supabase = await createServerClient();

      await supabase
        .from("proposals")
        .update({ status: "draft" })
        .eq("id", proposalId);
    }

    if (error instanceof GenerateError) {
      return NextResponse.json(
        { error: error.code, message: error.message },
        { status: 422 },
      );
    }

    return NextResponse.json(
      { error: "UNKNOWN_ERROR", message: "An unexpected error occurred." },
      { status: 500 },
    );
  }
}
