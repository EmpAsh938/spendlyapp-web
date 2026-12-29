import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { ReleaseForm } from "@/components/admin/release-form";

export default function NewReleasePage() {
  return (
    <div className="mx-auto max-w-3xl">
      <Link
        href="/admin/releases"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        Back to releases
      </Link>
      <h1 className="mt-4 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
        Add new version
      </h1>
      <p className="mt-1.5 text-sm text-muted">
        Add the app file URL and release details. You can save it as a draft first.
      </p>
      <div className="mt-8">
        <ReleaseForm mode="create" />
      </div>
    </div>
  );
}
