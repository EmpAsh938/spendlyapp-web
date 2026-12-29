import Link from "next/link";
import { Logo } from "@/components/site/logo";
import { siteConfig } from "@/content/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border bg-surface">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            {siteConfig.description}
          </p>
          <p className="text-sm text-muted">
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="font-medium text-brand hover:underline"
            >
              {siteConfig.contactEmail}
            </a>
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-foreground">Spendly</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-muted">
            {siteConfig.footerLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition hover:text-foreground">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-foreground">Good to know</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-muted">
            <li>Android APK available now.</li>
            <li>Bank SMS import is Android only.</li>
            <li>Spendly never connects to your bank account.</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {year} Spendly. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-foreground">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-foreground">
              Terms
            </Link>
            <Link href="/support" className="hover:text-foreground">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
