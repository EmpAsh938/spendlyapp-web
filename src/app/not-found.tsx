import Link from "next/link";
import { Logo } from "@/components/site/logo";
import { btnPrimary, btnSecondary } from "@/lib/ui";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-5 py-16 text-center">
      <Logo />
      <p className="mt-10 font-mono text-sm font-semibold text-brand">404</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        This page does not exist
      </h1>
      <p className="mt-3 max-w-md text-base leading-relaxed text-muted">
        The link may be old, or the page may have moved. Try one of these pages
        instead.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className={btnPrimary}>
          Go to home
        </Link>
        <Link href="/download" className={btnSecondary}>
          Download Spendly
        </Link>
      </div>
    </div>
  );
}
