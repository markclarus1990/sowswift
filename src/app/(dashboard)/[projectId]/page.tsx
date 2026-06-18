export default async function ProjectPage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = await params;

  return (
    <div className="flex h-full flex-col items-center justify-center">
      <h1 className="text-2xl font-semibold tracking-tight">
        SOW Editor
      </h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Project ID: {projectId}
      </p>
    </div>
  );
}
