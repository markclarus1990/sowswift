import Link from "next/link";
import { createServerClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { ProposalList } from "./proposal-list";

export default async function ProposalsPage() {
  const supabase = await createServerClient();

  const { data: proposals } = await supabase
    .from("proposals")
    .select("id, title, client_name, status, created_at")
    .order("created_at", { ascending: false });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Proposals</h1>
          <p className="text-sm text-muted-foreground">
            Manage your statements of work
          </p>
        </div>
        <Link href="/proposals/new">
          <Button>New Proposal</Button>
        </Link>
      </div>

      {!proposals || proposals.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-16 text-center">
          <h3 className="font-semibold">No proposals yet</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Create your first SOW proposal to get started.
          </p>
          <Link href="/proposals/new">
            <Button className="mt-4">Create Proposal</Button>
          </Link>
        </div>
      ) : (
        <ProposalList proposals={proposals} />
      )}
    </div>
  );
}
