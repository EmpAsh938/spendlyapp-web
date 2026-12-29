import {
  CheckCircle2,
  Download,
  FileClock,
  Package,
  PackagePlus,
} from "lucide-react";
import Link from "next/link";
import { Notice } from "@/components/admin/notice";
import {
  formatCount,
  formatFileSize,
  formatReleaseDate,
  getLatestRelease,
  platformLabel,
} from "@/lib/releases";
import { createServerSupabase } from "@/lib/supabase/server";
import type { Release } from "@/lib/types";
import { btnPrimary, card } from "@/lib/ui";

export default async function AdminDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string }>;
}) {
  const { notice } = await searchParams;
  const supabase = await createServerSupabase();

  let releases: Release[] = [];
  let loadError: string | null = null;

  if (supabase) {
    const { data, error } = await supabase
      .from("app_releases")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) loadError = error.message;
    else releases = (data ?? []) as Release[];
  }

  const published = releases.filter((item) => item.is_published);
  const drafts = releases.filter((item) => !item.is_published);
  const totalDownloads = releases.reduce(
    (sum, item) => sum + (item.download_count ?? 0),
    0,
  );
  const latest = getLatestRelease(published);
  const recent = releases.slice(0, 5);

  const stats = [
    {
      label: "Total releases",
      value: formatCount(releases.length),
      icon: Package,
    },
    {
      label: "Latest published",
      value: latest ? `v${latest.version_name}` : "None yet",
      icon: CheckCircle2,
    },
    {
      label: "Total downloads",
      value: formatCount(totalDownloads),
      icon: Download,
    },
    {
      label: "Draft releases",
      value: formatCount(drafts.length),
      icon: FileClock,
    },
  ];

  return (
    <div>
      <Notice notice={notice} />

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Dashboard
          </h1>
          <p className="mt-1.5 text-sm text-muted">
            Manage Spendly app versions and downloads.
          </p>
        </div>
        <Link href="/admin/releases/new" className={btnPrimary}>
          <PackagePlus className="h-4 w-4" aria-hidden />
          Upload new version
        </Link>
      </div>

      {loadError ? (
        <p
          role="alert"
          className="mt-6 rounded-xl border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-foreground"
        >
          Could not load releases: {loadError}. Check that the SQL migration has
          been applied in Supabase.
        </p>
      ) : null}

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className={card}>
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm text-muted">{stat.label}</p>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-soft text-brand">
                <stat.icon className="h-4.5 w-4.5" aria-hidden />
              </span>
            </div>
            <p className="mt-3 text-2xl font-semibold tracking-tight text-foreground">
              {stat.value}
            </p>
            {stat.label === "Latest published" && latest ? (
              <p className="mt-1 text-xs text-muted">
                {platformLabel(latest.platform)} ·{" "}
                {formatReleaseDate(latest.release_date)}
              </p>
            ) : null}
          </div>
        ))}
      </div>

      <section className="mt-10">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            Recent releases
          </h2>
          <Link
            href="/admin/releases"
            className="text-sm font-semibold text-brand hover:underline"
          >
            View all
          </Link>
        </div>

        {recent.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-dashed border-border bg-surface p-10 text-center">
            <h3 className="text-base font-semibold text-foreground">
              No releases yet
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
              Upload the first Spendly version to show it on the Download page.
            </p>
            <Link href="/admin/releases/new" className={`${btnPrimary} mt-5`}>
              <PackagePlus className="h-4 w-4" aria-hidden />
              Upload new version
            </Link>
          </div>
        ) : (
          <div className="mt-4 overflow-x-auto rounded-2xl border border-border bg-surface">
            <table className="w-full min-w-[620px] text-left text-sm">
              <thead className="border-b border-border text-xs uppercase tracking-wide text-muted">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Version</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Platform</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Status</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Date</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Downloads</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {recent.map((release) => (
                  <tr key={release.id}>
                    <td className="px-4 py-3">
                      <Link
                        href={`/admin/releases/${release.id}`}
                        className="font-medium text-foreground hover:text-brand"
                      >
                        {release.version_name}
                      </Link>
                      <p className="text-xs text-muted">{release.title}</p>
                    </td>
                    <td className="px-4 py-3 text-muted">
                      {platformLabel(release.platform)}
                    </td>
                    <td className="px-4 py-3">
                      {release.is_published ? (
                        <span className="inline-flex rounded-full bg-success/15 px-2.5 py-1 text-xs font-semibold text-success">
                          Published
                        </span>
                      ) : (
                        <span className="inline-flex rounded-full bg-surface-muted px-2.5 py-1 text-xs font-semibold text-muted">
                          Draft
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-muted">
                      {formatReleaseDate(release.release_date)}
                    </td>
                    <td className="px-4 py-3 text-muted">
                      {formatCount(release.download_count)}
                      <span className="ml-1 text-xs">
                        ({formatFileSize(release.file_size)})
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
