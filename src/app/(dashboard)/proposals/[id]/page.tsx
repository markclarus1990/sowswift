import Link from "next/link";
import { notFound } from "next/navigation";
import { createServerClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { SectionEditor } from "./section-editor";

export default async function ProposalPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createServerClient();

  const { data: proposal } = await supabase
    .from("proposals")
    .select("*")
    .eq("id", id)
    .single();

  if (!proposal) {
    notFound();
  }

  const { data: sections } = await supabase
    .from("proposal_sections")
    .select("*")
    .eq("proposal_id", id)
    .order("sort_order", { ascending: true });

  const intakeFields = [
    { label: "Project Description", value: proposal.project_description },
    { label: "Expected Deliverables", value: proposal.client_deliverables },
    { label: "Timeline", value: proposal.client_timeline },
    { label: "Budget", value: proposal.budget },
    { label: "Notes", value: proposal.notes },
  ].filter((f) => f.value);

  return (
    <div className="flex h-full flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            {proposal.title}
          </h1>
          <p className="text-sm text-muted-foreground">
            {proposal.client_name}
            {proposal.client_company ? ` — ${proposal.client_company}` : ""}
          </p>
        </div>
        <Link href={`/proposals/${id}/preview`}>
          <Button variant="outline">Preview</Button>
        </Link>
      </div>

      {intakeFields.length > 0 && (
        <div className="rounded-lg border bg-card p-4 text-sm text-card-foreground shadow-sm">
          <h3 className="mb-2 font-medium">Scope Brief</h3>
          <div className="flex flex-col gap-2">
            {intakeFields.map((field) => (
              <div key={field.label}>
                <span className="font-medium text-muted-foreground">
                  {field.label}:
                </span>{" "}
                {field.value}
              </div>
            ))}
          </div>
        </div>
      )}

      <SectionEditor sections={sections ?? []} proposalId={id} />
    </div>
  );
}
