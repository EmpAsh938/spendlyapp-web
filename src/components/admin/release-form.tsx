"use client";

import { AlertCircle, Link2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { createReleaseAction, updateReleaseAction } from "@/app/actions/releases";
import {
  isSafeExternalUrl,
  isValidReleaseDate,
  type ReleaseInput,
} from "@/lib/release-validation";
import { formatFileSize } from "@/lib/releases";
import {
  PLATFORM_LABELS,
  RELEASE_PLATFORMS,
  type Release,
  type ReleasePlatform,
} from "@/lib/types";
import { btnPrimary, btnSecondary, inputClass, labelClass } from "@/lib/ui";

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
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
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
    if (!form.external_url.trim()) {
      next.external_url = "App file URL is required.";
    } else if (!isSafeExternalUrl(form.external_url.trim())) {
      next.external_url = "Enter a full link that starts with https:// or http://.";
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

      const result =
        mode === "create"
          ? await createReleaseAction(input)
          : await updateReleaseAction(release!.id, input);

      if (!result.ok) {
        setErrors(result.fieldErrors ?? {});
        setFormError(result.error ?? "Something went wrong. Please try again.");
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
        {mode === "edit" && release?.file_name ? (
          <p className="mt-3 text-sm text-muted">
            Current file:{" "}
            <span className="font-medium text-foreground">{release.file_name}</span>{" "}
            ({formatFileSize(release.file_size)})
          </p>
        ) : null}

        <div className="mt-4">
          <label htmlFor="external_url" className={labelClass}>
            App file URL
          </label>
          <input
            id="external_url"
            type="url"
            value={form.external_url}
            onChange={(event) => {
              update("external_url", event.target.value);
              clearError("external_url");
            }}
            placeholder="https://github.com/you/repo/releases/download/v1.2.0/app.apk"
            className={inputClass}
            required
          />
          <p className="mt-2 text-xs text-muted">
            Direct download link for the APK, AAB, IPA, or ZIP file. For example, a GitHub release asset link. No file upload to Supabase is needed.
          </p>
          <FieldError message={errors.external_url} />
        </div>

        <div className="mt-5 max-w-xs">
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
          <Link2 className="h-4 w-4" aria-hidden />
          {submitting
            ? "Saving..."
            : mode === "create"
              ? "Create release"
              : "Save changes"}
        </button>
        <Link href="/admin/releases" className={btnSecondary}>
          Cancel
        </Link>
      </div>
    </form>
  );
}
