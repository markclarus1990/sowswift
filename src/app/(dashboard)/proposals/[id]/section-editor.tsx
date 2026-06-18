"use client";

import { useActionState, useState } from "react";
import { Button } from "@/components/ui/button";
import { updateProposalSection } from "@/lib/proposals/actions";

interface SectionItem {
  id: string;
  title: string;
  content: string;
}

export function SectionEditor({
  sections,
  proposalId,
}: {
  sections: SectionItem[];
  proposalId: string;
}) {
  return (
    <div className="flex flex-col gap-4">
      {sections.map((section) => (
        <SectionCard
          key={section.id}
          section={section}
          proposalId={proposalId}
        />
      ))}
    </div>
  );
}

function SectionCard({
  section,
  proposalId,
}: {
  section: SectionItem;
  proposalId: string;
}) {
  const [content, setContent] = useState(section.content);
  const isDirty = content !== section.content;

  const [, formAction, pending] = useActionState(
    async () => {
      return await updateProposalSection(
        section.id,
        proposalId,
        content,
      );
    },
    undefined,
  );

  return (
    <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
      <div className="flex items-center justify-between border-b px-4 py-3">
        <h3 className="font-medium">{section.title}</h3>
        {isDirty && (
          <span className="text-xs text-amber-600 dark:text-amber-400">
            Unsaved changes
          </span>
        )}
      </div>

      <form action={formAction} className="p-4">
        <div className="flex flex-col gap-3">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={8}
            className="w-full resize-y rounded-lg border border-input bg-background px-3 py-2 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          />

          <div className="flex items-center justify-end gap-2">
            {isDirty && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setContent(section.content)}
              >
                Reset
              </Button>
            )}
            <Button
              type="submit"
              size="sm"
              disabled={!isDirty || pending}
            >
              {pending ? "Saving..." : "Save"}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
