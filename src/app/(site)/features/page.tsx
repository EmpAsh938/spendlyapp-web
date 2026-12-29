import type { Metadata } from "next";
import { ArrowRight, Check, Download } from "lucide-react";
import Link from "next/link";
import { FeatureIcon } from "@/components/site/feature-icon";
import { PhoneFrame } from "@/components/site/phone-frame";
import { SectionHeading } from "@/components/site/section-heading";
import { getScreenshot } from "@/config/assets";
import { featureDetails, features, pageIntro } from "@/content/site";
import { btnPrimary, container } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Features",
  description: pageIntro.features.description,
};

export default function FeaturesPage() {
  return (
    <>
      <section className="border-b border-border bg-surface/60 py-14 sm:py-20">
        <div className={container}>
          <SectionHeading
            eyebrow="Features"
            title={pageIntro.features.title}
            description={pageIntro.features.description}
          />
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className={container}>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <li
                key={feature.title}
                className="rounded-2xl border border-border bg-surface p-5"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand-soft text-brand">
                  <FeatureIcon name={feature.icon} className="h-4.5 w-4.5" />
                </span>
                <h3 className="mt-3.5 text-sm font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {feature.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-border bg-surface/60 py-16 sm:py-24">
        <div className={`${container} space-y-20 sm:space-y-28`}>
          {featureDetails.map((section, index) => {
            const shot = getScreenshot(section.screenshot);
            const reversed = index % 2 === 1;
            return (
              <article
                key={section.id}
                id={section.id}
                className="grid scroll-mt-24 items-center gap-10 lg:grid-cols-2 lg:gap-16"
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
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                    {section.title}
                  </h2>
                  <p className="mt-3.5 text-base leading-relaxed text-muted">
                    {section.body}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex gap-3 text-sm leading-relaxed text-foreground"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-success"
                          aria-hidden
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className={`${container} text-center`}>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Try Spendly today
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-muted">
            Download the latest Android version and start tracking in minutes.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/download" className={btnPrimary}>
              <Download className="h-4 w-4" aria-hidden />
              Download
            </Link>
            <Link
              href="/support"
              className="inline-flex items-center gap-1.5 rounded-full px-5 py-3 text-sm font-semibold text-brand hover:underline"
            >
              Get support
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
