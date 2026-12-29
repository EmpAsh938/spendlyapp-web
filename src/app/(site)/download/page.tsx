import type { Metadata } from "next";
import { Archive, Download, History } from "lucide-react";
import Link from "next/link";
import { ReleaseCard, DownloadButton } from "@/components/site/release-card";
import { SectionHeading } from "@/components/site/section-heading";
import { pageIntro } from "@/content/site";
import {
  formatFileSize,
  formatReleaseDate,
  getLatestPerPlatform,
  getPublishedReleases,
  platformLabel,
} from "@/lib/releases";
import {
  PLATFORM_LABELS,
  RELEASE_PLATFORMS,
  type ReleasePlatform,
} from "@/lib/types";
import { container } from "@/lib/ui";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Download",
  description: pageIntro.download.description,
};

const platformNotes: Record<ReleasePlatform, string> = {
  android: "Android APK. Allow installs from this source if your phone asks.",
  ios: "iOS builds are added when they are ready.",
  web: "Web links are added when they are ready.",
  other: "Other package links are added when they are ready.",
};

export default async function DownloadPage() {
  const releases = await getPublishedReleases();
  const latestPerPlatform = getLatestPerPlatform(releases);
  const latestIds = new Set(
    Object.values(latestPerPlatform)
      .filter((item): item is NonNullable<typeof item> => Boolean(item))
      .map((item) => item.id),
  );
  const archived = releases.filter((item) => !latestIds.has(item.id));

  return (
    <>
      <section className="border-b border-border bg-surface/60 py-14 sm:py-20">
        <div className={container}>
          <SectionHeading
            eyebrow="Download"
            title={pageIntro.download.title}
            description={pageIntro.download.description}
          />
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className={`${container} space-y-14`}>
          {RELEASE_PLATFORMS.map((platform) => {
            const release = latestPerPlatform[platform];
            return (
              <div key={platform} id={platform} className="scroll-mt-24">
                <div className="mb-5 flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-soft text-brand">
                    <Download className="h-4.5 w-4.5" aria-hidden />
                  </span>
                  <div>
                    <h2 className="text-xl font-semibold tracking-tight text-foreground">
                      {PLATFORM_LABELS[platform]}
                    </h2>
                    <p className="text-sm text-muted">{platformNotes[platform]}</p>
                  </div>
                </div>

                {release ? (
                  <ReleaseCard release={release} />
                ) : (
                  <div className="rounded-3xl border border-dashed border-border bg-surface p-8 text-center sm:p-10">
                    <h3 className="text-lg font-semibold text-foreground">
                      Coming soon
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
                      {platform === "android"
                        ? "No Android release is published yet. Please check back soon."
                        : `No ${PLATFORM_LABELS[platform]} release is published yet. It will appear here when it is ready.`}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section className="border-t border-border bg-surface/60 py-14 sm:py-20">
        <div className={container}>
          <div className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-surface-muted text-muted">
              <Archive className="h-4.5 w-4.5" aria-hidden />
            </span>
            <div>
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                Older versions
              </h2>
              <p className="text-sm text-muted">
                Previous published releases. Newest first.
              </p>
            </div>
          </div>

          {archived.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-border bg-surface p-8 text-center text-sm text-muted">
              <History className="mx-auto mb-2 h-5 w-5" aria-hidden />
              Older versions will be listed here when new releases are published.
            </div>
          ) : (
            <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-surface">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="border-b border-border text-xs uppercase tracking-wide text-muted">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">Version</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Platform</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Released</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Size</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Download</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {archived.map((release) => (
                    <tr key={release.id}>
                      <td className="px-4 py-3">
                        <p className="font-medium text-foreground">
                          {release.version_name}
                        </p>
                        <p className="text-xs text-muted">{release.title}</p>
                      </td>
                      <td className="px-4 py-3 text-muted">
                        {platformLabel(release.platform)}
                      </td>
                      <td className="px-4 py-3 text-muted">
                        {formatReleaseDate(release.release_date)}
                      </td>
                      <td className="px-4 py-3 text-muted">
                        {formatFileSize(release.file_size)}
                      </td>
                      <td className="px-4 py-3">
                        <DownloadButton release={release} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <p className="mt-8 text-sm text-muted">
            Want to read the full notes?{" "}
            <Link href="/changelog" className="font-semibold text-brand hover:underline">
              Open the changelog
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
