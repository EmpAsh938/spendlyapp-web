import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Notice } from "@/components/admin/notice";
import { ReleaseForm } from "@/components/admin/release-form";
import { ReleaseRowActions } from "@/components/admin/release-row-actions";
import { createServerSupabase } from "@/lib/supabase/server";
import type { Release } from "@/lib/types";

export default async function EditReleasePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ notice?: string }>;
}) {
  const { id } = await params;
  const { notice } = await searchParams;

  const supabase = await createServerSupabase();
  if (!supabase) notFound();

  const { data, error } = await supabase
    .from("app_releases")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error || !data) notFound();
  const release = data as Release;

  return (
    <div className="mx-auto max-w-3xl">
      <Notice notice={notice} />
      <Link
        href="/admin/releases"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        Back to releases
      </Link>
      <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Edit release {release.version_name}
          </h1>
          <p className="mt-1.5 text-sm text-muted">{release.title}</p>
        </div>
        <ReleaseRowActions
          release={{
            id: release.id,
            version_name: release.version_name,
            platform: release.platform,
            is_published: release.is_published,
            is_latest: release.is_latest,
          }}
        />
      </div>
      <div className="mt-8">
        <ReleaseForm mode="edit" release={release} />
      </div>
    </div>
  );
}
