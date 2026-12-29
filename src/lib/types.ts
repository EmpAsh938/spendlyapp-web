export const RELEASE_PLATFORMS = ["android", "ios", "web", "other"] as const;

export type ReleasePlatform = (typeof RELEASE_PLATFORMS)[number];

export const PLATFORM_LABELS: Record<ReleasePlatform, string> = {
  android: "Android",
  ios: "iOS",
  web: "Web",
  other: "Other",
};

export interface Release {
  id: string;
  platform: ReleasePlatform;
  version_name: string;
  build_number: string;
  title: string;
  release_notes: string;
  min_os_version: string | null;
  release_date: string;
  file_path: string | null;
  file_name: string | null;
  file_size: number | null;
  checksum: string | null;
  external_url: string | null;
  is_published: boolean;
  is_latest: boolean;
  download_count: number;
  created_at: string;
  updated_at: string;
}

export function isReleasePlatform(value: string): value is ReleasePlatform {
  return (RELEASE_PLATFORMS as readonly string[]).includes(value);
}
