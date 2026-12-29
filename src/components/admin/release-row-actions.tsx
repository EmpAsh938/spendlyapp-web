"use client";

import { Pencil, Send, Star, Trash2, Undo2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import {
  deleteReleaseAction,
  setLatestReleaseAction,
  setReleasePublishedAction,
} from "@/app/actions/releases";
import { btnSmall } from "@/lib/ui";

export interface ReleaseActionTarget {
  id: string;
  version_name: string;
  platform: string;
  is_published: boolean;
  is_latest: boolean;
}

export function ReleaseRowActions({
  release,
}: {
  release: ReleaseActionTarget;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function run(action: () => Promise<{ error?: string; ok?: true }>) {
    setError(null);
    startTransition(async () => {
      const result = await action();
      if (result.error) {
        setError(result.error);
        return;
      }
      router.refresh();
    });
  }

  function onDelete() {
    const ok = window.confirm(
      `Delete version ${release.version_name}? This also removes its stored file. This cannot be undone.`,
    );
    if (!ok) return;
    run(async () => {
      const result = await deleteReleaseAction(release.id);
      if (result.ok) {
        router.push("/admin/releases?notice=deleted");
        router.refresh();
      }
      return result;
    });
  }

  return (
    <div className="flex flex-col items-start gap-1.5">
      <div className="flex flex-wrap items-center gap-1.5">
        <Link href={`/admin/releases/${release.id}`} className={btnSmall}>
          <Pencil className="h-3.5 w-3.5" aria-hidden />
          Edit
        </Link>

        <button
          type="button"
          disabled={pending}
          onClick={() =>
            run(() =>
              setReleasePublishedAction(release.id, !release.is_published),
            )
          }
          className={btnSmall}
        >
          {release.is_published ? (
            <>
              <Undo2 className="h-3.5 w-3.5" aria-hidden />
              Unpublish
            </>
          ) : (
            <>
              <Send className="h-3.5 w-3.5" aria-hidden />
              Publish
            </>
          )}
        </button>

        {!release.is_latest || !release.is_published ? (
          <button
            type="button"
            disabled={pending}
            onClick={() => run(() => setLatestReleaseAction(release.id))}
            className={btnSmall}
          >
            <Star className="h-3.5 w-3.5" aria-hidden />
            Set as latest
          </button>
        ) : null}

        <button
          type="button"
          disabled={pending}
          onClick={onDelete}
          className={`${btnSmall} text-danger hover:border-danger/40 hover:bg-danger/10`}
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden />
          Delete
        </button>
      </div>
      {error ? (
        <p role="alert" className="text-xs text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
