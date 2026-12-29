import { CalendarDays, Download, HardDrive, Smartphone } from "lucide-react";
import {
  downloadUrl,
  formatFileSize,
  formatReleaseDate,
  platformLabel,
  releaseHasDownload,
} from "@/lib/releases";
import type { Release } from "@/lib/types";
import { btnPrimary } from "@/lib/ui";

export function DownloadButton({
  release,
  className = btnPrimary,
}: {
  release: Release;
  className?: string;
}) {
  if (!releaseHasDownload(release)) {
    return (
      <span className="inline-flex items-center rounded-full border border-border px-4 py-2 text-sm font-medium text-muted">
        File coming soon
      </span>
    );
  }

  const label =
    release.platform === "android"
      ? "Download APK"
      : release.platform === "ios"
        ? "Download for iOS"
        : `Download for ${platformLabel(release.platform)}`;

  return (
    <a href={downloadUrl(release.id)} className={className}>
      <Download className="h-4 w-4" aria-hidden />
      {label}
    </a>
  );
}

export function ReleaseMeta({ release }: { release: Release }) {
  return (
    <dl className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
      <div className="rounded-xl border border-border bg-background/60 p-3">
        <dt className="flex items-center gap-1.5 text-xs text-muted">
          <Smartphone className="h-3.5 w-3.5" aria-hidden />
          Platform
        </dt>
        <dd className="mt-1 font-medium text-foreground">
          {platformLabel(release.platform)}
        </dd>
      </div>
      <div className="rounded-xl border border-border bg-background/60 p-3">
        <dt className="flex items-center gap-1.5 text-xs text-muted">
          <CalendarDays className="h-3.5 w-3.5" aria-hidden />
          Released
        </dt>
        <dd className="mt-1 font-medium text-foreground">
          {formatReleaseDate(release.release_date)}
        </dd>
      </div>
      <div className="rounded-xl border border-border bg-background/60 p-3">
        <dt className="flex items-center gap-1.5 text-xs text-muted">
          <HardDrive className="h-3.5 w-3.5" aria-hidden />
          Size
        </dt>
        <dd className="mt-1 font-medium text-foreground">
          {formatFileSize(release.file_size)}
        </dd>
      </div>
      <div className="rounded-xl border border-border bg-background/60 p-3">
        <dt className="text-xs text-muted">Version</dt>
        <dd className="mt-1 font-medium text-foreground">
          {release.version_name} ({release.build_number})
        </dd>
      </div>
    </dl>
  );
}

export function ReleaseCard({
  release,
  showNotes = true,
}: {
  release: Release;
  showNotes?: boolean;
}) {
  return (
    <article className="rounded-3xl border border-border bg-surface p-6 shadow-[0_12px_40px_-28px_rgba(15,23,42,0.35)] sm:p-8">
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
          <h3 className="mt-3 text-xl font-semibold tracking-tight text-foreground">
            {release.title}
          </h3>
          <p className="mt-1 text-sm text-muted">
            Version {release.version_name} · Build {release.build_number}
          </p>
        </div>
        <DownloadButton release={release} />
      </div>

      <div className="mt-6">
        <ReleaseMeta release={release} />
      </div>

      {release.min_os_version ? (
        <p className="mt-4 text-sm text-muted">
          Minimum OS version:{" "}
          <span className="font-medium text-foreground">{release.min_os_version}</span>
        </p>
      ) : null}

      {showNotes ? (
        <div className="mt-5">
          <h4 className="text-sm font-semibold text-foreground">Release notes</h4>
          <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-muted">
            {release.release_notes}
          </p>
        </div>
      ) : null}
    </article>
  );
}
