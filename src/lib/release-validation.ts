import {
  isReleasePlatform,
  type ReleasePlatform,
} from "@/lib/types";

export const MAX_FILE_BYTES = 500 * 1024 * 1024; // 500 MB
export const ALLOWED_FILE_EXTENSIONS = ["apk", "aab", "ipa", "zip"] as const;
export const RELEASE_BUCKET = "app-releases";

export interface ReleaseInput {
  platform: ReleasePlatform;
  version_name: string;
  build_number: string;
  title: string;
  release_notes: string;
  min_os_version: string | null;
  release_date: string;
  checksum: string | null;
  external_url: string | null;
  is_published: boolean;
  is_latest: boolean;
}

export interface UploadedFileMeta {
  path: string;
  name: string;
  size: number;
}

export type FieldErrors = Record<string, string>;

function cleanText(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function cleanOptional(value: unknown): string | null {
  const text = cleanText(value);
  return text.length > 0 ? text : null;
}

export function isSafeExternalUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

export function isValidReleaseDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function fileExtension(name: string): string {
  const idx = name.lastIndexOf(".");
  return idx >= 0 ? name.slice(idx + 1).toLowerCase() : "";
}

export function sanitizeStorageFileName(name: string): string {
  const base = name.replace(/[^a-zA-Z0-9._-]/g, "_").replace(/_+/g, "_");
  return base.slice(-120) || "release.zip";
}

export function validateReleaseInput(raw: unknown): {
  value?: ReleaseInput;
  errors: FieldErrors;
} {
  const errors: FieldErrors = {};
  const source =
    raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};

  const platformRaw = cleanText(source.platform).toLowerCase();
  const platform = isReleasePlatform(platformRaw)
    ? platformRaw
    : ("android" as ReleasePlatform);
  if (!isReleasePlatform(platformRaw)) {
    errors.platform = "Choose a valid platform.";
  }

  const versionName = cleanText(source.version_name);
  if (!versionName) {
    errors.version_name = "Version name is required.";
  } else if (!/^[0-9A-Za-z][0-9A-Za-z.+_-]{0,39}$/.test(versionName)) {
    errors.version_name =
      "Use letters, numbers, dots, dashes, or plus signs. Maximum 40 characters.";
  }

  const buildNumber = cleanText(source.build_number);
  if (!buildNumber) {
    errors.build_number = "Build number is required.";
  } else if (buildNumber.length > 40) {
    errors.build_number = "Build number must be 40 characters or less.";
  }

  const title = cleanText(source.title);
  if (!title) {
    errors.title = "Release title is required.";
  } else if (title.length > 120) {
    errors.title = "Release title must be 120 characters or less.";
  }

  const releaseNotes = cleanText(source.release_notes);
  if (!releaseNotes) {
    errors.release_notes = "Release notes are required.";
  } else if (releaseNotes.length > 10000) {
    errors.release_notes = "Release notes must be 10000 characters or less.";
  }

  const minOsVersion = cleanOptional(source.min_os_version);
  if (minOsVersion && minOsVersion.length > 60) {
    errors.min_os_version = "Minimum OS version must be 60 characters or less.";
  }

  const releaseDate = cleanText(source.release_date);
  if (!releaseDate) {
    errors.release_date = "Release date is required.";
  } else if (!isValidReleaseDate(releaseDate)) {
    errors.release_date = "Use a valid date in YYYY-MM-DD format.";
  }

  const checksum = cleanOptional(source.checksum);
  if (checksum && checksum.length > 200) {
    errors.checksum = "Checksum must be 200 characters or less.";
  }

  const externalUrl = cleanOptional(source.external_url);
  if (!externalUrl) {
    errors.external_url = "App file URL is required.";
  } else if (!isSafeExternalUrl(externalUrl)) {
    errors.external_url = "Enter a full link that starts with https:// or http://.";
  }

  const value: ReleaseInput = {
    platform,
    version_name: versionName,
    build_number: buildNumber,
    title,
    release_notes: releaseNotes,
    min_os_version: minOsVersion,
    release_date: releaseDate,
    checksum,
    external_url: externalUrl,
    is_published: source.is_published === true,
    is_latest: source.is_latest === true,
  };

  return Object.keys(errors).length > 0 ? { errors } : { value, errors };
}

export function validateUploadedFile(
  raw: unknown,
  requireFile: boolean,
): { value?: UploadedFileMeta; error?: string } {
  if (raw === null || raw === undefined) {
    return requireFile ? { error: "Upload a release file." } : {};
  }
  if (typeof raw !== "object") {
    return { error: "Invalid file data." };
  }
  const data = raw as Record<string, unknown>;
  const path = cleanText(data.path);
  const name = cleanText(data.name);
  const size = typeof data.size === "number" ? data.size : Number.NaN;

  if (!path || !name) {
    return { error: "Invalid file data." };
  }
  if (!/^(android|ios|web|other)\/[A-Za-z0-9._/-]+$/.test(path) || path.includes("..")) {
    return { error: "Invalid file path." };
  }
  const ext = fileExtension(name);
  if (!(ALLOWED_FILE_EXTENSIONS as readonly string[]).includes(ext)) {
    return { error: "File type must be APK, AAB, IPA, or ZIP." };
  }
  if (!Number.isFinite(size) || size <= 0) {
    return { error: "File size is invalid." };
  }
  if (size > MAX_FILE_BYTES) {
    return { error: "File is too large. Maximum size is 500 MB." };
  }
  return { value: { path, name, size } };
}
