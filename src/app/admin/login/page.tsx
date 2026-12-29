import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Lock } from "lucide-react";
import { LoginForm } from "@/components/admin/login-form";
import { Logo } from "@/components/site/logo";
import { getAdminUser } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/env";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin login",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const params = await searchParams;
  const admin = await getAdminUser();
  if (admin) redirect("/admin");

  const nextRaw = typeof params.next === "string" ? params.next : "";
  const next =
    nextRaw.startsWith("/admin") && !nextRaw.startsWith("/admin/login")
      ? nextRaw
      : "";

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-5 py-12">
      <div className="w-full max-w-md">
        <div className="flex justify-center">
          <Logo />
        </div>

        <div className="mt-8 rounded-3xl border border-border bg-surface p-6 shadow-[0_16px_50px_-30px_rgba(15,23,42,0.4)] sm:p-8">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
            <Lock className="h-5 w-5" aria-hidden />
          </span>
          <h1 className="mt-4 text-xl font-semibold tracking-tight text-foreground">
            Admin sign in
          </h1>
          <p className="mt-1.5 text-sm text-muted">
            Sign in with an admin account to manage Spendly releases.
          </p>

          <div className="mt-6">
            {isSupabaseConfigured ? (
              <LoginForm next={next} />
            ) : (
              <div className="rounded-2xl border border-dashed border-border bg-background/60 p-5 text-sm leading-relaxed text-muted">
                <p className="font-semibold text-foreground">
                  Supabase is not configured yet.
                </p>
                <p className="mt-2">
                  Add the Supabase keys to{" "}
                  <code className="rounded bg-surface-muted px-1.5 py-0.5 font-mono text-xs text-foreground">
                    .env.local
                  </code>{" "}
                  (see{" "}
                  <code className="rounded bg-surface-muted px-1.5 py-0.5 font-mono text-xs text-foreground">
                    .env.example
                  </code>
                  ), then restart the server. The README has the setup steps.
                </p>
              </div>
            )}
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-muted">
          <Link href="/" className="font-medium text-brand hover:underline">
            Back to the website
          </Link>
        </p>
      </div>
    </div>
  );
}
