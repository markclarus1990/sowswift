import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ProjectsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Projects</h1>
          <p className="text-sm text-muted-foreground">
            Manage your statements of work
          </p>
        </div>
        <Link href="/new">
          <Button>New Project</Button>
        </Link>
      </div>

      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-16 text-center">
        <h3 className="font-semibold">No projects yet</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Create your first SOW project to get started.
        </p>
        <Link href="/new">
          <Button className="mt-4">Create Project</Button>
        </Link>
      </div>
    </div>
  );
}
