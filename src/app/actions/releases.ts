"use server";

import { revalidatePath } from "next/cache";
import { getAdminUser } from "@/lib/auth";
import { RELEASE_BUCKET, validateReleaseInput } from "@/lib/release-validation";
import { getAdminClient } from "@/lib/supabase/admin";
import { createServerSupabase } from "@/lib/supabase/server";


export interface ReleaseActionResult {
  ok?: true;
  error?: string;
  fieldErrors?: Record<string, string>;
}

type ServerClient = NonNullable<Awaited<ReturnType<typeof createServerSupabase>>>;

function revalidateReleasePages(): void {
  for (const path of [
    "/",
    "/download",
    "/changelog",
    "/admin",
    "/admin/releases",
  ]) {
    revalidatePath(path);
  }
}

async function cleanupFile(path: string | null | undefined): Promise<void> {
  if (!path) return;
  const admin = getAdminClient();
  if (!admin) return;
  await admin.storage.from(RELEASE_BUCKET).remove([path]);
}

async function clearOtherLatest(
  supabase: ServerClient,
  platform: string,
  keepId: string,
): Promise<void> {
  await supabase
    .from("app_releases")
    .update({ is_latest: false })
    .eq("platform", platform)
    .eq("is_latest", true)
    .neq("id", keepId);
}

function isUuid(value: unknown): value is string {
  return (
    typeof value === "string" &&
    /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/.test(
      value,
    )
  );
}

export async function createReleaseAction(
  rawInput: unknown,
): Promise<ReleaseActionResult> {
  const adminUser = await getAdminUser();
  if (!adminUser) return { error: "You must be signed in as an admin." };

  const supabase = await createServerSupabase();
  if (!supabase) return { error: "Supabase is not configured." };

  const { value, errors } = validateReleaseInput(rawInput);

  if (!value) {
    return {
      error: "Please fix the fields marked below.",
      fieldErrors: errors,
    };
  }

  const { data, error } = await supabase
    .from("app_releases")
    .insert(value)
    .select("id")
    .single();

  if (error || !data) {
    return { error: `Could not save the release: ${error?.message ?? "Unknown error"}` };
  }

  const newId = (data as { id: string }).id;
  if (value.is_latest) {
    await clearOtherLatest(supabase, value.platform, newId);
  }

  revalidateReleasePages();
  return { ok: true };
}

export async function updateReleaseAction(
  id: string,
  rawInput: unknown,
): Promise<ReleaseActionResult> {
  const adminUser = await getAdminUser();
  if (!adminUser) return { error: "You must be signed in as an admin." };
  if (!isUuid(id)) return { error: "Release not found." };

  const supabase = await createServerSupabase();
  if (!supabase) return { error: "Supabase is not configured." };

  const { data: existingData, error: fetchError } = await supabase
    .from("app_releases")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (fetchError || !existingData) return { error: "Release not found." };

  const { value, errors } = validateReleaseInput(rawInput);

  if (!value) {
    return {
      error: "Please fix the fields marked below.",
      fieldErrors: errors,
    };
  }

  const { error } = await supabase
    .from("app_releases")
    .update(value)
    .eq("id", id);

  if (error) {
    return { error: `Could not update the release: ${error.message}` };
  }

  if (value.is_latest) {
    await clearOtherLatest(supabase, value.platform, id);
  }

  revalidateReleasePages();
  return { ok: true };
}

export async function deleteReleaseAction(id: string): Promise<ReleaseActionResult> {
  const adminUser = await getAdminUser();
  if (!adminUser) return { error: "You must be signed in as an admin." };
  if (!isUuid(id)) return { error: "Release not found." };

  const supabase = await createServerSupabase();
  if (!supabase) return { error: "Supabase is not configured." };

  const { data: existingData, error: fetchError } = await supabase
    .from("app_releases")
    .select("id, file_path")
    .eq("id", id)
    .maybeSingle();

  if (fetchError || !existingData) return { error: "Release not found." };
  const existing = existingData as { id: string; file_path: string | null };

  const { error } = await supabase.from("app_releases").delete().eq("id", id);
  if (error) {
    return { error: `Could not delete the release: ${error.message}` };
  }

  await cleanupFile(existing.file_path);
  revalidateReleasePages();
  return { ok: true };
}

export async function setReleasePublishedAction(
  id: string,
  published: boolean,
): Promise<ReleaseActionResult> {
  const adminUser = await getAdminUser();
  if (!adminUser) return { error: "You must be signed in as an admin." };
  if (!isUuid(id)) return { error: "Release not found." };

  const supabase = await createServerSupabase();
  if (!supabase) return { error: "Supabase is not configured." };

  const payload: Record<string, unknown> = { is_published: published };
  if (!published) payload.is_latest = false;

  const { data, error } = await supabase
    .from("app_releases")
    .update(payload)
    .eq("id", id)
    .select("id");

  if (error || !data || data.length === 0) {
    return { error: `Could not update the release: ${error?.message ?? "Release not found"}` };
  }

  revalidateReleasePages();
  return { ok: true };
}

export async function setLatestReleaseAction(id: string): Promise<ReleaseActionResult> {
  const adminUser = await getAdminUser();
  if (!adminUser) return { error: "You must be signed in as an admin." };
  if (!isUuid(id)) return { error: "Release not found." };

  const supabase = await createServerSupabase();
  if (!supabase) return { error: "Supabase is not configured." };

  const { data: existingData, error: fetchError } = await supabase
    .from("app_releases")
    .select("id, platform")
    .eq("id", id)
    .maybeSingle();

  if (fetchError || !existingData) return { error: "Release not found." };
  const existing = existingData as { id: string; platform: string };

  const { error } = await supabase
    .from("app_releases")
    .update({ is_latest: true, is_published: true })
    .eq("id", id);

  if (error) {
    return { error: `Could not set the latest release: ${error.message}` };
  }

  await clearOtherLatest(supabase, existing.platform, id);
  revalidateReleasePages();
  return { ok: true };
}
