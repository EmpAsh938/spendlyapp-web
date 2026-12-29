import type { Metadata } from "next";
import { ExternalLink, LayoutDashboard, LogOut, PackagePlus, List } from "lucide-react";
import Link from "next/link";
import { logoutAction } from "@/app/actions/auth";
import { Logo } from "@/components/site/logo";
import { requireAdmin } from "@/lib/auth";
import { btnSmall, container } from "@/lib/ui";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const admin = await requireAdmin();

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-border bg-surface/90 backdrop-blur">
        <div
          className={`${container} flex h-16 items-center justify-between gap-3`}
        >
          <div className="flex items-center gap-6">
            <Logo href="/admin" />
            <nav aria-label="Admin" className="hidden items-center gap-1 sm:flex">
              <Link
                href="/admin"
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-muted transition hover:bg-background hover:text-foreground"
              >
                <LayoutDashboard className="h-4 w-4" aria-hidden />
                Dashboard
              </Link>
              <Link
                href="/admin/releases"
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-muted transition hover:bg-background hover:text-foreground"
              >
                <List className="h-4 w-4" aria-hidden />
                Releases
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden max-w-[180px] truncate text-xs text-muted lg:inline">
              {admin.email}
            </span>
            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className={btnSmall}
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden />
              <span className="hidden sm:inline">View site</span>
            </Link>
            <form action={logoutAction}>
              <button type="submit" className={btnSmall}>
                <LogOut className="h-3.5 w-3.5" aria-hidden />
                Logout
              </button>
            </form>
          </div>
        </div>

        <nav
          aria-label="Admin mobile"
          className="flex gap-1 border-t border-border px-4 py-2 sm:hidden"
        >
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium text-muted"
          >
            <LayoutDashboard className="h-4 w-4" aria-hidden />
            Dashboard
          </Link>
          <Link
            href="/admin/releases"
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium text-muted"
          >
            <List className="h-4 w-4" aria-hidden />
            Releases
          </Link>
          <Link
            href="/admin/releases/new"
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium text-brand"
          >
            <PackagePlus className="h-4 w-4" aria-hidden />
            New
          </Link>
        </nav>
      </header>

      <main id="main" className={`${container} flex-1 py-8`}>
        {children}
      </main>
    </div>
  );
}
