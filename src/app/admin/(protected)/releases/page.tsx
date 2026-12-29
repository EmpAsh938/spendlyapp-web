import { PackagePlus } from "lucide-react";
import Link from "next/link";
import { Notice } from "@/components/admin/notice";
import { ReleaseRowActions } from "@/components/admin/release-row-actions";
import {
  formatCount,
  formatReleaseDate,
  platformLabel,
} from "@/lib/releases";
import { createServerSupabase } from "@/lib/supabase/server";
import {
  PLATFORM_LABELS,
  RELEASE_PLATFORMS,
  type Release,
} from "@/lib/types";
import { btnPrimary, btnSecondary, inputClass, labelClass } from "@/lib/ui";

export default async function AdminReleasesPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; platform?: string; status?: string }>;
}) {
  const params = await searchParams;
  const platformFilter = params.platform ?? "";
  const statusFilter = params.status ?? "";
  const supabase = await createServerSupabase();

  let releases: Release[] = [];
  let loadError: string | null = null;

  if (supabase) {
    const { data, error } = await supabase
      .from("app_releases")
      .select("*")
      .order("release_date", { ascending: false })
      .order("created_at", { ascending: false });
    if (error) loadError = error.message;
    else releases = (data ?? []) as Release[];
  }

  const filtered = releases.filter((release) => {
    if (platformFilter && release.platform !== platformFilter) return false;
    if (statusFilter === "published" && !release.is_published) return false;
    if (statusFilter === "draft" && release.is_published) return false;
    return true;
  });

  return (
    <div>
      <Notice notice={params.notice} />

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Releases
          </h1>
          <p className="mt-1.5 text-sm text-muted">
            Publish, unpublish, edit, or remove app versions.
          </p>
        </div>
        <Link href="/admin/releases/new" className={btnPrimary}>
          <PackagePlus className="h-4 w-4" aria-hidden />
          Upload new version
        </Link>
      </div>

      <form
        method="get"
        className="mt-6 flex flex-wrap items-end gap-3 rounded-2xl border border-border bg-surface p-4"
      >
        <div className="min-w-[150px]">
          <label htmlFor="platform" className={labelClass}>
            Platform
          </label>
          <select
            id="platform"
            name="platform"
            defaultValue={platformFilter}
            className={inputClass}
          >
            <option value="">All platforms</option>
            {RELEASE_PLATFORMS.map((platform) => (
              <option key={platform} value={platform}>
                {PLATFORM_LABELS[platform]}
              </option>
            ))}
          </select>
        </div>
        <div className="min-w-[150px]">
          <label htmlFor="status" className={labelClass}>
            Status
          </label>
          <select
            id="status"
            name="status"
            defaultValue={statusFilter}
            className={inputClass}
          >
            <option value="">All statuses</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
        </div>
        <div className="flex gap-2">
          <button type="submit" className={`${btnSecondary} px-4 py-2.5`}>
            Filter
          </button>
          {platformFilter || statusFilter ? (
            <Link
              href="/admin/releases"
              className={`${btnSecondary} px-4 py-2.5`}
            >
              Clear
            </Link>
          ) : null}
        </div>
      </form>

      {loadError ? (
        <p
          role="alert"
          className="mt-6 rounded-xl border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-foreground"
        >
          Could not load releases: {loadError}. Check that the SQL migration has
          been applied in Supabase.
        </p>
      ) : null}

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-border bg-surface p-10 text-center">
          <h2 className="text-base font-semibold text-foreground">
            {releases.length === 0 ? "No releases yet" : "No releases match these filters"}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
            {releases.length === 0
              ? "Upload the first Spendly version to get started."
              : "Try another platform or status."}
          </p>
        </div>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-surface">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="border-b border-border text-xs uppercase tracking-wide text-muted">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">Version</th>
                <th scope="col" className="px-4 py-3 font-semibold">Platform</th>
                <th scope="col" className="px-4 py-3 font-semibold">Build</th>
                <th scope="col" className="px-4 py-3 font-semibold">Status</th>
                <th scope="col" className="px-4 py-3 font-semibold">Release date</th>
                <th scope="col" className="px-4 py-3 font-semibold">Downloads</th>
                <th scope="col" className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((release) => (
                <tr key={release.id} className="align-top">
                  <td className="px-4 py-3">
                    <p className="font-medium text-foreground">
                      {release.version_name}
                    </p>
                    <p className="max-w-[220px] truncate text-xs text-muted">
                      {release.title}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-muted">
                    {platformLabel(release.platform)}
                  </td>
                  <td className="px-4 py-3 text-muted">{release.build_number}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-col items-start gap-1">
                      {release.is_published ? (
                        <span className="inline-flex rounded-full bg-success/15 px-2.5 py-1 text-xs font-semibold text-success">
                          Published
                        </span>
                      ) : (
                        <span className="inline-flex rounded-full bg-surface-muted px-2.5 py-1 text-xs font-semibold text-muted">
                          Draft
                        </span>
                      )}
                      {release.is_latest ? (
                        <span className="inline-flex rounded-full bg-brand-soft px-2.5 py-1 text-xs font-semibold text-brand">
                          Latest
                        </span>
                      ) : null}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted">
                    {formatReleaseDate(release.release_date)}
                  </td>
                  <td className="px-4 py-3 text-muted">
                    {formatCount(release.download_count)}
                  </td>
                  <td className="px-4 py-3">
                    <ReleaseRowActions
                      release={{
                        id: release.id,
                        version_name: release.version_name,
                        platform: release.platform,
                        is_published: release.is_published,
                        is_latest: release.is_latest,
                      }}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
