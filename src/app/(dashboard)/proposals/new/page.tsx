"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { createProposal } from "@/lib/proposals/actions";

export default function NewProposalPage() {
  const [state, formAction, pending] = useActionState(
    createProposal,
    undefined,
  );

  return (
    <div className="mx-auto max-w-xl">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight">
          New Proposal
        </h1>
        <p className="text-sm text-muted-foreground">
          Create a new statement of work
        </p>
      </div>

      <form action={formAction} className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <label htmlFor="title" className="text-sm font-medium">
            Proposal Title
          </label>
          <input
            id="title"
            name="title"
            type="text"
            placeholder="e.g. Website Redesign"
            required
            className="flex h-9 w-full rounded-lg border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="client_name" className="text-sm font-medium">
            Client Name
          </label>
          <input
            id="client_name"
            name="client_name"
            type="text"
            placeholder="e.g. Acme Corp"
            required
            className="flex h-9 w-full rounded-lg border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="client_company" className="text-sm font-medium">
            Client Company (optional)
          </label>
          <input
            id="client_company"
            name="client_company"
            type="text"
            placeholder="e.g. Acme Corporation"
            className="flex h-9 w-full rounded-lg border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="client_email" className="text-sm font-medium">
            Client Email (optional)
          </label>
          <input
            id="client_email"
            name="client_email"
            type="email"
            placeholder="client@acme.com"
            className="flex h-9 w-full rounded-lg border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="project_description" className="text-sm font-medium">
            Project Description (optional)
          </label>
          <textarea
            id="project_description"
            name="project_description"
            rows={3}
            placeholder="Briefly describe the project goals and context"
            className="w-full resize-y rounded-lg border border-input bg-background px-3 py-2 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="client_deliverables" className="text-sm font-medium">
            Client Deliverables (optional)
          </label>
          <textarea
            id="client_deliverables"
            name="client_deliverables"
            rows={3}
            placeholder="What specific outcomes or deliverables does the client expect?"
            className="w-full resize-y rounded-lg border border-input bg-background px-3 py-2 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="client_timeline" className="text-sm font-medium">
            Timeline (optional)
          </label>
          <input
            id="client_timeline"
            name="client_timeline"
            type="text"
            placeholder="e.g. 4 weeks, Q2 2026"
            className="flex h-9 w-full rounded-lg border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="budget" className="text-sm font-medium">
            Budget (optional)
          </label>
          <input
            id="budget"
            name="budget"
            type="text"
            placeholder="e.g. $10,000 – $15,000"
            className="flex h-9 w-full rounded-lg border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="notes" className="text-sm font-medium">
            Notes (optional)
          </label>
          <textarea
            id="notes"
            name="notes"
            rows={3}
            placeholder="Any additional context or requirements"
            className="w-full resize-y rounded-lg border border-input bg-background px-3 py-2 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          />
        </div>

        {state?.error && (
          <p className="text-sm text-destructive">{state.error}</p>
        )}

        <div className="flex items-center gap-3 pt-2">
          <Button type="submit" disabled={pending}>
            {pending ? "Creating..." : "Create Proposal"}
          </Button>
        </div>
      </form>
    </div>
  );
}
