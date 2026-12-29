import { getPublicClient } from "@/lib/supabase/public";
import {
  PLATFORM_LABELS,
  RELEASE_PLATFORMS,
  type Release,
  type ReleasePlatform,
} from "@/lib/types";

export function platformLabel(platform: string): string {
  return PLATFORM_LABELS[platform as ReleasePlatform] ?? "Other";
}

export function formatFileSize(bytes: number | null | undefined): string {
  if (!bytes || bytes <= 0) return "—";
  const units = ["B", "KB", "MB", "GB"];
  let value = bytes;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value = value / 1024;
    unit += 1;
  }
  const digits = value >= 100 || unit === 0 ? 0 : value >= 10 ? 1 : 2;
  return `${value.toFixed(digits)} ${units[unit]}`;
}

export function formatReleaseDate(value: string | null | undefined): string {
  if (!value) return "—";
  const date = new Date(
    value.length === 10 ? `${value}T00:00:00Z` : value,
  );
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function formatCount(value: number | null | undefined): string {
  return new Intl.NumberFormat("en-US").format(value ?? 0);
}

/** Published releases, newest first. Returns [] when Supabase is not configured. */
export async function getPublishedReleases(): Promise<Release[]> {
  const client = getPublicClient();
  if (!client) return [];

  const { data, error } = await client
    .from("app_releases")
    .select("*")
    .eq("is_published", true)
    .order("release_date", { ascending: false })
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Failed to load releases:", error.message);
    return [];
  }
  return (data ?? []) as Release[];
}

export function getLatestPerPlatform(
  releases: Release[],
): Partial<Record<ReleasePlatform, Release>> {
  const result: Partial<Record<ReleasePlatform, Release>> = {};
  for (const platform of RELEASE_PLATFORMS) {
    const list = releases.filter((item) => item.platform === platform);
    if (list.length === 0) continue;
    result[platform] = list.find((item) => item.is_latest) ?? list[0];
  }
  return result;
}

export function getLatestRelease(releases: Release[]): Release | null {
  if (releases.length === 0) return null;
  const latestPerPlatform = getLatestPerPlatform(releases);
  const candidates = Object.values(latestPerPlatform).filter(
    (item): item is Release => Boolean(item),
  );
  candidates.sort((a, b) => {
    const dateDiff = b.release_date.localeCompare(a.release_date);
    if (dateDiff !== 0) return dateDiff;
    return b.created_at.localeCompare(a.created_at);
  });
  return candidates[0] ?? null;
}

export function downloadUrl(releaseId: string): string {
  return `/api/download/${encodeURIComponent(releaseId)}`;
}

export function releaseHasDownload(release: Release): boolean {
  return Boolean(release.file_path || release.external_url);
}
