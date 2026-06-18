import Link from "next/link";
import { Button } from "@/components/ui/button";

export default async function PreviewPage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = await params;

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b pb-4">
        <h1 className="text-xl font-semibold tracking-tight">
          Preview SOW
        </h1>
        <div className="flex items-center gap-3">
          <Link href={`/${projectId}`}>
            <Button variant="outline">Back to Editor</Button>
          </Link>
          <Button>Export PDF</Button>
        </div>
      </div>

      <div className="mt-6 flex-1 rounded-lg border bg-white p-8 shadow-sm">
        <p className="text-center text-muted-foreground">
          AI-generated content will appear here after generation.
        </p>
      </div>
    </div>
  );
}
