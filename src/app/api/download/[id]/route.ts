import { NextResponse, type NextRequest } from "next/server";
import { isSafeExternalUrl, RELEASE_BUCKET } from "@/lib/release-validation";
import { getAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

const WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 40;
const MAX_TRACKED_KEYS = 5000;

const hits = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  if (hits.size > MAX_TRACKED_KEYS) {
    for (const [entryKey, entry] of hits) {
      if (entry.resetAt <= now) hits.delete(entryKey);
    }
  }
  const entry = hits.get(key);
  if (!entry || entry.resetAt <= now) {
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_REQUESTS_PER_WINDOW;
}

function textResponse(message: string, status: number): NextResponse {
  return new NextResponse(message, {
    status,
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  const { id } = await context.params;

  if (
    !/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/.test(
      id,
    )
  ) {
    return textResponse("Release not found.", 404);
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  if (isRateLimited(ip)) {
    return textResponse("Too many download requests. Please try again shortly.", 429);
  }

  const admin = getAdminClient();
  if (!admin) {
    return textResponse("Downloads are not configured yet.", 503);
  }

  const { data, error } = await admin
    .from("app_releases")
    .select("id, file_path, external_url, is_published")
    .eq("id", id)
    .eq("is_published", true)
    .maybeSingle();

  if (error || !data) {
    return textResponse("Release not found.", 404);
  }

  const release = data as {
    id: string;
    file_path: string | null;
    external_url: string | null;
  };

  let target: string | null = null;

  if (release.external_url && isSafeExternalUrl(release.external_url)) {
    target = release.external_url;
  } else if (release.file_path) {
    const { data: signed, error: signError } = await admin.storage
      .from(RELEASE_BUCKET)
      .createSignedUrl(release.file_path, 60, { download: true });

    if (signError || !signed?.signedUrl) {
      return textResponse("The download file is not available right now.", 404);
    }
    target = signed.signedUrl;
  }

  if (!target) {
    return textResponse("Release not found.", 404);
  }

  const { error: countError } = await admin.rpc("increment_release_downloads", {
    release_id: id,
  });
  if (countError) {
    console.error("Failed to update download count:", countError.message);
  }

  const response = NextResponse.redirect(target, 302);
  response.headers.set("Cache-Control", "no-store");
  return response;
}
