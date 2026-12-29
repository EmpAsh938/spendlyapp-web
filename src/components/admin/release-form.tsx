"use client";

import { AlertCircle, UploadCloud } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { createReleaseAction, updateReleaseAction } from "@/app/actions/releases";
import {
  ALLOWED_FILE_EXTENSIONS,
  RELEASE_BUCKET,
  fileExtension,
  isSafeExternalUrl,
  isValidReleaseDate,
  sanitizeStorageFileName,
  type ReleaseInput,
} from "@/lib/release-validation";
import { formatFileSize } from "@/lib/releases";
import { getBrowserSupabase } from "@/lib/supabase/browser";
import {
  PLATFORM_LABELS,
  RELEASE_PLATFORMS,
  type Release,
  type ReleasePlatform,
} from "@/lib/types";
import { btnPrimary, btnSecondary, inputClass, labelClass } from "@/lib/ui";

const MAX_FILE_BYTES = 500 * 1024 * 1024;

interface FormState {
  platform: ReleasePlatform;
  version_name: string;
  build_number: string;
  title: string;
  release_notes: string;
  min_os_version: string;
  release_date: string;
  checksum: string;
  external_url: string;
  is_published: boolean;
  is_latest: boolean;
}

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

interface UploadedFile {
  path: string;
  name: string;
  size: number;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p role="alert" className="mt-1.5 text-xs font-medium text-danger">
      {message}
    </p>
  );
}

export function ReleaseForm({
  mode,
  release,
}: {
  mode: "create" | "edit";
  release?: Release;
}) {
  const router = useRouter();
  const [form, setForm] = useState<FormState>({
    platform: release?.platform ?? "android",
    version_name: release?.version_name ?? "",
    build_number: release?.build_number ?? "",
    title: release?.title ?? "",
    release_notes: release?.release_notes ?? "",
    min_os_version: release?.min_os_version ?? "",
    release_date: release?.release_date ?? todayIso(),
    checksum: release?.checksum ?? "",
    external_url: release?.external_url ?? "",
    is_published: release?.is_published ?? false,
    is_latest: release?.is_latest ?? true,
  });
  const [file, setFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [progress, setProgress] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function clearError(key: string) {
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }

  function onFileChange(event: ChangeEvent<HTMLInputElement>) {
    const next = event.target.files?.[0] ?? null;
    clearError("file");
    if (!next && event.target.files?.length === 0) {
      setFile(null);
      return;
    }
    if (!next) return;

    const ext = fileExtension(next.name);
    if (!(ALLOWED_FILE_EXTENSIONS as readonly string[]).includes(ext)) {
      setFile(null);
      event.target.value = "";
      setErrors((prev) => ({
        ...prev,
        file: "File type must be APK, AAB, IPA, or ZIP.",
      }));
      return;
    }
    if (next.size <= 0) {
      setFile(null);
      event.target.value = "";
      setErrors((prev) => ({ ...prev, file: "This file is empty." }));
      return;
    }
    if (next.size > MAX_FILE_BYTES) {
      setFile(null);
      event.target.value = "";
      setErrors((prev) => ({
        ...prev,
        file: "File is too large. Maximum size is 500 MB.",
      }));
      return;
    }
    setFile(next);
  }

  async function uploadFile(
    selected: File,
    input: ReleaseInput,
  ): Promise<UploadedFile> {
    const supabase = getBrowserSupabase();
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!supabase || !url || !anonKey) {
      throw new Error("Supabase is not configured.");
    }

    const {
      data: { session },
      error: sessionError,
    } = await supabase.auth.getSession();
    if (sessionError || !session) {
      throw new Error("Your admin session expired. Sign in again.");
    }

    const safeVersion = input.version_name.replace(/[^0-9A-Za-z.+_-]/g, "_");
    const path = `${input.platform}/${safeVersion}/${Date.now()}-${sanitizeStorageFileName(selected.name)}`;
    const encodedPath = path.split("/").map(encodeURIComponent).join("/");

    await new Promise<void>((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open(
        "POST",
        `${url}/storage/v1/object/${RELEASE_BUCKET}/${encodedPath}`,
      );
      xhr.setRequestHeader("Authorization", `Bearer ${session.access_token}`);
      xhr.setRequestHeader("apikey", anonKey);
      xhr.setRequestHeader(
        "Content-Type",
        selected.type || "application/octet-stream",
      );
      xhr.setRequestHeader("x-upsert", "false");

      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable) {
          setProgress(Math.min(99, Math.round((event.loaded / event.total) * 100)));
        }
      };
      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          setProgress(100);
          resolve();
          return;
        }
        let message = `Upload failed (${xhr.status}).`;
        try {
          const parsed = JSON.parse(xhr.responseText) as {
            message?: string;
            error?: string;
          };
          message = parsed.message || parsed.error || message;
        } catch {
          // Response was not JSON. Keep the default message.
        }
        reject(new Error(message));
      };
      xhr.onerror = () => {
        reject(new Error("Upload failed. Check your connection and try again."));
      };
      xhr.send(selected);
    });

    return { path, name: selected.name, size: selected.size };
  }

  function validateClient(): Record<string, string> {
    const next: Record<string, string> = {};
    if (!form.version_name.trim()) {
      next.version_name = "Version name is required.";
    } else if (
      !/^[0-9A-Za-z][0-9A-Za-z.+_-]{0,39}$/.test(form.version_name.trim())
    ) {
      next.version_name =
        "Use letters, numbers, dots, dashes, or plus signs. Maximum 40 characters.";
    }
    if (!form.build_number.trim()) next.build_number = "Build number is required.";
    if (!form.title.trim()) next.title = "Release title is required.";
    if (!form.release_notes.trim()) next.release_notes = "Release notes are required.";
    if (!isValidReleaseDate(form.release_date)) {
      next.release_date = "Use a valid date in YYYY-MM-DD format.";
    }
    if (form.external_url.trim() && !isSafeExternalUrl(form.external_url.trim())) {
      next.external_url = "Enter a full link that starts with https:// or http://.";
    }
    if (mode === "create" && !file) {
      next.file = "Upload a release file.";
    }
    if (
      mode === "edit" &&
      !file &&
      !release?.file_path &&
      !release?.external_url &&
      !form.external_url.trim()
    ) {
      next.file = "Upload a release file or add an external link.";
    }
    return next;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    setFormError(null);
    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setFormError("Please fix the fields marked below.");
      return;
    }
    setErrors({});
    setSubmitting(true);

    let uploaded: UploadedFile | null = null;

    try {
      const input: ReleaseInput = {
        platform: form.platform,
        version_name: form.version_name.trim(),
        build_number: form.build_number.trim(),
        title: form.title.trim(),
        release_notes: form.release_notes.trim(),
        min_os_version: form.min_os_version.trim() || null,
        release_date: form.release_date,
        checksum: form.checksum.trim() || null,
        external_url: form.external_url.trim() || null,
        is_published: form.is_published,
        is_latest: form.is_latest,
      };

      if (file) {
        setProgress(0);
        uploaded = await uploadFile(file, input);
      }

      const result =
        mode === "create"
          ? await createReleaseAction(input, uploaded)
          : await updateReleaseAction(release!.id, input, uploaded);

      if (!result.ok) {
        if (uploaded) {
          const supabase = getBrowserSupabase();
          if (supabase) {
            await supabase.storage.from(RELEASE_BUCKET).remove([uploaded.path]);
          }
        }
        setErrors(result.fieldErrors ?? {});
        setFormError(result.error ?? "Something went wrong. Please try again.");
        setProgress(null);
        setSubmitting(false);
        return;
      }

      router.push(
        `/admin/releases?notice=${mode === "create" ? "created" : "updated"}`,
      );
      router.refresh();
    } catch (error) {
      setFormError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
      setProgress(null);
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {formError ? (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-foreground"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-danger" aria-hidden />
          <span>{formError}</span>
        </div>
      ) : null}

      <section className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
        <h2 className="text-base font-semibold text-foreground">Release details</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="platform" className={labelClass}>
              Platform
            </label>
            <select
              id="platform"
              value={form.platform}
              onChange={(event) =>
                update("platform", event.target.value as ReleasePlatform)
              }
              className={inputClass}
            >
              {RELEASE_PLATFORMS.map((platform) => (
                <option key={platform} value={platform}>
                  {PLATFORM_LABELS[platform]}
                </option>
              ))}
            </select>
            <FieldError message={errors.platform} />
          </div>

          <div>
            <label htmlFor="version_name" className={labelClass}>
              Version name
            </label>
            <input
              id="version_name"
              value={form.version_name}
              onChange={(event) => {
                update("version_name", event.target.value);
                clearError("version_name");
              }}
              placeholder="1.2.0"
              className={inputClass}
              required
            />
            <FieldError message={errors.version_name} />
          </div>

          <div>
            <label htmlFor="build_number" className={labelClass}>
              Build number
            </label>
            <input
              id="build_number"
              value={form.build_number}
              onChange={(event) => {
                update("build_number", event.target.value);
                clearError("build_number");
              }}
              placeholder="12"
              className={inputClass}
              required
            />
            <FieldError message={errors.build_number} />
          </div>

          <div>
            <label htmlFor="title" className={labelClass}>
              Release title
            </label>
            <input
              id="title"
              value={form.title}
              onChange={(event) => {
                update("title", event.target.value);
                clearError("title");
              }}
              placeholder="Budget transfer and recurring cycles"
              className={inputClass}
              required
            />
            <FieldError message={errors.title} />
          </div>

          <div>
            <label htmlFor="release_date" className={labelClass}>
              Release date
            </label>
            <input
              id="release_date"
              type="date"
              value={form.release_date}
              onChange={(event) => {
                update("release_date", event.target.value);
                clearError("release_date");
              }}
              className={inputClass}
              required
            />
            <FieldError message={errors.release_date} />
          </div>

          <div>
            <label htmlFor="min_os_version" className={labelClass}>
              Minimum OS version <span className="font-normal text-muted">(optional)</span>
            </label>
            <input
              id="min_os_version"
              value={form.min_os_version}
              onChange={(event) => update("min_os_version", event.target.value)}
              placeholder="Android 8.0"
              className={inputClass}
            />
            <FieldError message={errors.min_os_version} />
          </div>
        </div>

        <div className="mt-4">
          <label htmlFor="release_notes" className={labelClass}>
            Release notes
          </label>
          <textarea
            id="release_notes"
            value={form.release_notes}
            onChange={(event) => {
              update("release_notes", event.target.value);
              clearError("release_notes");
            }}
            rows={6}
            placeholder={"What is new in this version?\n- Add budget transfer\n- Fix alert timing"}
            className={inputClass}
            required
          />
          <FieldError message={errors.release_notes} />
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
        <h2 className="text-base font-semibold text-foreground">App file and links</h2>

        <div className="mt-4">
          <label htmlFor="file" className={labelClass}>
            {mode === "edit" ? "Replace app file (optional)" : "App file"}
          </label>
          {mode === "edit" && release?.file_name ? (
            <p className="mb-2 text-sm text-muted">
              Current file:{" "}
              <span className="font-medium text-foreground">{release.file_name}</span>{" "}
              ({formatFileSize(release.file_size)})
            </p>
          ) : null}
          <input
            id="file"
            type="file"
            accept=".apk,.aab,.ipa,.zip"
            onChange={onFileChange}
            className="block w-full cursor-pointer rounded-xl border border-border bg-background/60 p-2 text-sm text-muted file:mr-3 file:cursor-pointer file:rounded-full file:border-0 file:bg-brand-soft file:px-4 file:py-2 file:text-sm file:font-semibold file:text-brand hover:file:opacity-90"
          />
          <p className="mt-2 text-xs text-muted">
            APK, AAB, IPA, or ZIP. Maximum size 500 MB.
          </p>
          {file ? (
            <p className="mt-1.5 text-xs text-foreground">
              Selected: {file.name} ({formatFileSize(file.size)})
            </p>
          ) : null}
          <FieldError message={errors.file} />
        </div>

        {progress !== null ? (
          <div className="mt-4">
            <div className="flex items-center justify-between text-xs text-muted">
              <span>{progress >= 100 ? "Upload finished" : "Uploading..."}</span>
              <span>{progress}%</span>
            </div>
            <div
              className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-surface-muted"
              role="progressbar"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Upload progress"
            >
              <div
                className="h-full rounded-full bg-brand transition-[width]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        ) : null}

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="external_url" className={labelClass}>
              External store link{" "}
              <span className="font-normal text-muted">(optional)</span>
            </label>
            <input
              id="external_url"
              type="url"
              value={form.external_url}
              onChange={(event) => {
                update("external_url", event.target.value);
                clearError("external_url");
              }}
              placeholder="https://play.google.com/store/apps/details?id=..."
              className={inputClass}
            />
            <FieldError message={errors.external_url} />
          </div>

          <div>
            <label htmlFor="checksum" className={labelClass}>
              Checksum <span className="font-normal text-muted">(optional)</span>
            </label>
            <input
              id="checksum"
              value={form.checksum}
              onChange={(event) => update("checksum", event.target.value)}
              placeholder="SHA-256 hash"
              className={inputClass}
            />
            <FieldError message={errors.checksum} />
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
        <h2 className="text-base font-semibold text-foreground">Visibility</h2>
        <div className="mt-4 space-y-4">
          <label className="flex items-start gap-3 text-sm">
            <input
              type="checkbox"
              checked={form.is_published}
              onChange={(event) => update("is_published", event.target.checked)}
              className="mt-0.5 h-4 w-4 accent-brand"
            />
            <span>
              <span className="block font-medium text-foreground">
                Publish immediately
              </span>
              <span className="block text-xs text-muted">
                Published releases appear on the public Download and Changelog pages.
              </span>
            </span>
          </label>

          <label className="flex items-start gap-3 text-sm">
            <input
              type="checkbox"
              checked={form.is_latest}
              onChange={(event) => update("is_latest", event.target.checked)}
              className="mt-0.5 h-4 w-4 accent-brand"
            />
            <span>
              <span className="block font-medium text-foreground">
                Set as latest for this platform
              </span>
              <span className="block text-xs text-muted">
                Replaces the current latest marker for {PLATFORM_LABELS[form.platform]}.
              </span>
            </span>
          </label>
        </div>
      </section>

      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={submitting} className={btnPrimary}>
          <UploadCloud className="h-4 w-4" aria-hidden />
          {submitting
            ? progress !== null && progress < 100
              ? `Uploading... ${progress}%`
              : "Saving..."
            : mode === "create"
              ? "Upload release"
              : "Save changes"}
        </button>
        <Link href="/admin/releases" className={btnSecondary}>
          Cancel
        </Link>
      </div>
    </form>
  );
}
