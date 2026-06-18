import { Button } from "@/components/ui/button";

export default function NewProjectPage() {
  return (
    <div className="mx-auto max-w-xl">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight">
          New Project
        </h1>
        <p className="text-sm text-muted-foreground">
          Create a new statement of work
        </p>
      </div>

      <form className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <label htmlFor="title" className="text-sm font-medium">
            Project Title
          </label>
          <input
            id="title"
            type="text"
            placeholder="e.g. Website Redesign"
            className="flex h-9 w-full rounded-lg border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="client" className="text-sm font-medium">
            Client Name
          </label>
          <input
            id="client"
            type="text"
            placeholder="e.g. Acme Corp"
            className="flex h-9 w-full rounded-lg border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="company" className="text-sm font-medium">
            Client Company (optional)
          </label>
          <input
            id="company"
            type="text"
            placeholder="e.g. Acme Corporation"
            className="flex h-9 w-full rounded-lg border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-sm font-medium">
            Client Email (optional)
          </label>
          <input
            id="email"
            type="email"
            placeholder="client@acme.com"
            className="flex h-9 w-full rounded-lg border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          />
        </div>

        <div className="flex items-center gap-3 pt-2">
          <Button type="submit">Create Project</Button>
          <Button type="reset" variant="outline">
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}
