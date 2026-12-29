import type { Metadata } from "next";
import Link from "next/link";
import { DownloadButton } from "@/components/site/release-card";
import { SectionHeading } from "@/components/site/section-heading";
import { pageIntro } from "@/content/site";
import {
  formatFileSize,
  formatReleaseDate,
  getPublishedReleases,
  platformLabel,
} from "@/lib/releases";
import { container } from "@/lib/ui";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Changelog",
  description: pageIntro.changelog.description,
};

export default async function ChangelogPage() {
  const releases = await getPublishedReleases();

  return (
    <>
      <section className="border-b border-border bg-surface/60 py-14 sm:py-20">
        <div className={container}>
          <SectionHeading
            eyebrow="Changelog"
            title={pageIntro.changelog.title}
            description={pageIntro.changelog.description}
          />
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className={`${container} max-w-3xl`}>
          {releases.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-border bg-surface p-10 text-center">
              <h2 className="text-lg font-semibold text-foreground">
                No releases yet
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
                Published versions will appear here with their release notes and
                download links.
              </p>
              <Link
                href="/download"
                className="mt-5 inline-block text-sm font-semibold text-brand hover:underline"
              >
                Go to the Download page
              </Link>
            </div>
          ) : (
            <ol className="space-y-6">
              {releases.map((release) => (
                <li
                  key={release.id}
                  className="rounded-3xl border border-border bg-surface p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">
                          {platformLabel(release.platform)}
                        </span>
                        {release.is_latest ? (
                          <span className="inline-flex items-center rounded-full bg-success/15 px-3 py-1 text-xs font-semibold text-success">
                            Latest
                          </span>
                        ) : null}
                      </div>
                      <h2 className="mt-3 text-xl font-semibold tracking-tight text-foreground">
                        {release.title}
                      </h2>
                      <p className="mt-1 text-sm text-muted">
                        Version {release.version_name} · Build {release.build_number} ·{" "}
                        {formatReleaseDate(release.release_date)}
                      </p>
                    </div>
                    <DownloadButton release={release} />
                  </div>

                  <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted">
                    <div className="flex gap-1.5">
                      <dt>Size:</dt>
                      <dd className="font-medium text-foreground">
                        {formatFileSize(release.file_size)}
                      </dd>
                    </div>
                    {release.min_os_version ? (
                      <div className="flex gap-1.5">
                        <dt>Minimum OS:</dt>
                        <dd className="font-medium text-foreground">
                          {release.min_os_version}
                        </dd>
                      </div>
                    ) : null}
                  </dl>

                  <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-muted">
                    {release.release_notes}
                  </p>
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>
    </>
  );
}
