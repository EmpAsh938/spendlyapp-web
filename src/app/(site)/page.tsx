import {
  ArrowRight,
  Check,
  CheckCircle2,
  Download,
  Plus,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { FeatureIcon } from "@/components/site/feature-icon";
import { PhoneFrame } from "@/components/site/phone-frame";
import { ReleaseCard } from "@/components/site/release-card";
import { ScreenshotGallery } from "@/components/site/screenshot-gallery";
import { SectionHeading } from "@/components/site/section-heading";
import { getScreenshot, getScreenshots } from "@/config/assets";
import {
  benefits,
  faqs,
  features,
  hero,
  homeDetails,
  howItWorks,
  privacyPoints,
  siteConfig,
} from "@/content/site";
import {
  getLatestRelease,
  getPublishedReleases,
} from "@/lib/releases";
import { btnPrimary, btnSecondary, card, container } from "@/lib/ui";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const releases = await getPublishedReleases();
  const latest = getLatestRelease(releases);
  const gallery = getScreenshots();
  const heroShot = getScreenshot("home");

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-32 h-[28rem] w-[28rem] rounded-full bg-brand/15 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-40 top-40 h-80 w-80 rounded-full bg-success/10 blur-3xl"
        />
        <div
          className={`${container} relative grid items-center gap-14 py-16 sm:py-24 lg:grid-cols-2 lg:gap-10`}
        >
          <div className="animate-fade-up">
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-semibold text-brand">
              <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden />
              {hero.eyebrow}
            </p>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              {hero.title}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
              {hero.subtitle}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/download" className={btnPrimary}>
                <Download className="h-4 w-4" aria-hidden />
                Download Spendly
              </Link>
              <Link href="/features" className={btnSecondary}>
                View features
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <p className="mt-4 text-sm text-muted">{hero.note}</p>
          </div>

          <div className="relative animate-fade-up">
            <div
              aria-hidden
              className="absolute inset-x-10 top-10 bottom-10 rounded-[3rem] bg-brand-soft"
            />
            <div className="relative px-4 py-6 sm:px-10">
              <PhoneFrame
                screenshot={heroShot}
                priority
                sizes="(max-width: 640px) 70vw, 300px"
                className="max-w-[290px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Spendly */}
      <section className="border-y border-border bg-surface/60 py-16 sm:py-20">
        <div className={container}>
          <SectionHeading
            eyebrow="Why Spendly"
            title="A calmer way to manage your money"
            description="No clutter. No bank connection. Just the tools you need to record spending, plan budgets, and see progress."
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => (
              <li key={benefit.title} className={card}>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <CheckCircle2 className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-4 text-base font-semibold text-foreground">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {benefit.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Features grid */}
      <section id="features" className="py-16 sm:py-24">
        <div className={container}>
          <SectionHeading
            eyebrow="Features"
            title="Everything you need to track your money"
            description="From daily entries to repeating budgets, savings goals, and clear reports."
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <li
                key={feature.title}
                className="rounded-2xl border border-border bg-surface p-6 transition hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-[0_16px_40px_-28px_rgba(49,87,234,0.5)]"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <FeatureIcon name={feature.icon} />
                </span>
                <h3 className="mt-4 text-base font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {feature.description}
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-10 text-center">
            <Link
              href="/features"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
            >
              See every feature in detail
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* Detailed feature sections */}
      <section className="border-y border-border bg-surface/60 py-16 sm:py-24">
        <div className={`${container} space-y-20 sm:space-y-28`}>
          {homeDetails.map((section, index) => {
            const shot = getScreenshot(section.screenshot);
            const reversed = index % 2 === 1;
            return (
              <div
                key={section.id}
                id={section.id}
                className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
              >
                <div
                  className={`rounded-[2.5rem] bg-gradient-to-b from-brand-soft to-transparent px-6 py-8 sm:px-10 ${
                    reversed ? "lg:order-2" : ""
                  }`}
                >
                  <PhoneFrame
                    screenshot={shot}
                    sizes="(max-width: 1024px) 60vw, 280px"
                  />
                </div>
                <div className={reversed ? "lg:order-1" : ""}>
                  <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                    {section.title}
                  </h2>
                  <p className="mt-3.5 text-base leading-relaxed text-muted">
                    {section.body}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3 text-sm leading-relaxed text-foreground">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-success"
                          aria-hidden
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Screenshots gallery */}
      <section id="screenshots" className="py-16 sm:py-24">
        <div className={container}>
          <SectionHeading
            eyebrow="Screenshots"
            title="A look inside Spendly"
            description="Tap any screenshot to see it larger."
          />
          <div className="mt-12">
            <ScreenshotGallery items={gallery} />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-y border-border bg-surface/60 py-16 sm:py-24">
        <div className={container}>
          <SectionHeading
            eyebrow="How it works"
            title="Start in four simple steps"
          />
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {howItWorks.map((item) => (
              <li key={item.step} className={card}>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-soft font-mono text-sm font-semibold text-brand">
                  {item.step}
                </span>
                <h3 className="mt-4 text-base font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Privacy and security */}
      <section id="privacy" className="py-16 sm:py-24">
        <div className={container}>
          <div className="grid gap-10 rounded-3xl border border-border bg-surface p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
            <div>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-success/15 text-success">
                <ShieldCheck className="h-5.5 w-5.5" aria-hidden />
              </span>
              <h2 className="mt-5 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Your money data stays yours
              </h2>
              <p className="mt-3.5 text-base leading-relaxed text-muted">
                Spendly is built to be private and simple. Here is exactly how it
                handles your data.
              </p>
              <Link
                href="/privacy"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
              >
                Read the privacy policy
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <ul className="space-y-3.5">
              {privacyPoints.map((point) => (
                <li key={point} className="flex gap-3 text-sm leading-relaxed text-foreground">
                  <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-success" aria-hidden />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Latest release */}
      <section id="download" className="border-t border-border bg-surface/60 py-16 sm:py-24">
        <div className={container}>
          <SectionHeading
            eyebrow="Download"
            title="Latest release"
            description="Get the newest published version of Spendly."
          />
          <div className="mx-auto mt-12 max-w-3xl">
            {latest ? (
              <>
                <ReleaseCard release={latest} />
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <Link href="/download" className={btnSecondary}>
                    All downloads
                  </Link>
                  <Link href="/changelog" className={btnSecondary}>
                    View changelog
                  </Link>
                </div>
              </>
            ) : (
              <div className="rounded-3xl border border-dashed border-border bg-surface p-10 text-center">
                <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                  <Download className="h-5.5 w-5.5" aria-hidden />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-foreground">
                  The first release is on its way
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
                  No published version is available yet. Check the Download page
                  soon for the Android APK and release notes.
                </p>
                <Link href="/download" className={`${btnSecondary} mt-6`}>
                  Go to Download page
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 sm:py-24">
        <div className={container}>
          <SectionHeading
            eyebrow="FAQ"
            title="Common questions"
            description="Still need help? Visit the Support page or email us."
          />
          <div className="mx-auto mt-12 max-w-3xl space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-border bg-surface px-5 py-4 open:border-brand/30"
              >
                <summary className="flex items-center justify-between gap-4 text-left text-sm font-semibold text-foreground sm:text-base">
                  {faq.question}
                  <Plus
                    className="h-4.5 w-4.5 shrink-0 text-brand transition group-open:rotate-45"
                    aria-hidden
                  />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted">{faq.answer}</p>
              </details>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href={`mailto:${siteConfig.contactEmail}`}
              className="text-sm font-semibold text-brand hover:underline"
            >
              Email {siteConfig.contactEmail}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
