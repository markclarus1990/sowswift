import Link from "next/link";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <aside className="flex w-56 flex-col border-r bg-muted/30">
        <div className="border-b px-4 py-4">
          <Link href="/" className="text-lg font-bold tracking-tight">
            SOWSwift
          </Link>
        </div>

        <nav className="flex flex-1 flex-col gap-1 p-3">
          <Link
            href="/projects"
            className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            Projects
          </Link>
          <Link
            href="/projects"
            className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            Settings
          </Link>
        </nav>

        <div className="border-t p-3">
          <Link
            href="/"
            className="flex w-full items-center rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            Sign Out
          </Link>
        </div>
      </aside>

      <main className="flex flex-1 flex-col">
        <header className="flex items-center justify-between border-b px-6 py-3">
          <h2 className="text-sm font-medium text-muted-foreground">
            Dashboard
          </h2>
        </header>
        <div className="flex-1 p-6">{children}</div>
      </main>
    </div>
  );
}
