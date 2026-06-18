"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { deleteProposal } from "@/lib/proposals/actions";

interface ProposalItem {
  id: string;
  title: string;
  client_name: string;
  status: "draft" | "generating" | "completed";
  created_at: string;
}

export function ProposalList({
  proposals,
}: {
  proposals: ProposalItem[];
}) {
  return (
    <div className="flex flex-col gap-3">
      {proposals.map((proposal) => (
        <ProposalCard key={proposal.id} proposal={proposal} />
      ))}
    </div>
  );
}

function ProposalCard({ proposal }: { proposal: ProposalItem }) {
  const [, formAction, pending] = useActionState(
    async () => {
      return await deleteProposal(proposal.id);
    },
    undefined,
  );

  return (
    <div className="flex items-center justify-between rounded-lg border p-4">
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <Link
            href={`/proposals/${proposal.id}`}
            className="font-medium hover:underline"
          >
            {proposal.title}
          </Link>
          <StatusBadge status={proposal.status} />
        </div>
        <p className="text-sm text-muted-foreground">
          {proposal.client_name}
        </p>
      </div>

      <div className="flex items-center gap-2">
        <Link href={`/proposals/${proposal.id}`}>
          <Button variant="outline" size="sm">
            Edit
          </Button>
        </Link>
        <form action={formAction}>
          <Button
            type="submit"
            variant="ghost"
            size="sm"
            disabled={pending}
          >
            {pending ? "..." : "Delete"}
          </Button>
        </form>
      </div>
    </div>
  );
}

function StatusBadge({
  status,
}: {
  status: "draft" | "generating" | "completed";
}) {
  const styles: Record<string, string> = {
    draft: "bg-muted text-muted-foreground",
    generating: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
    completed:
      "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${styles[status]}`}
    >
      {status}
    </span>
  );
}
