import type { Metadata } from "next";
import { Mail, Plus } from "lucide-react";
import Link from "next/link";
import { SectionHeading } from "@/components/site/section-heading";
import { faqs, pageIntro, siteConfig, supportContent } from "@/content/site";
import { btnPrimary, card, container } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Support",
  description: pageIntro.support.description,
};

export default function SupportPage() {
  return (
    <>
      <section className="border-b border-border bg-surface/60 py-14 sm:py-20">
        <div className={container}>
          <SectionHeading
            eyebrow="Support"
            title={pageIntro.support.title}
            description={supportContent.intro}
          />
          <div className="mt-8 flex justify-center">
            <a href={`mailto:${siteConfig.contactEmail}`} className={btnPrimary}>
              <Mail className="h-4 w-4" aria-hidden />
              Email {siteConfig.contactEmail}
            </a>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className={`${container} grid gap-8 lg:grid-cols-[1.2fr_0.8fr]`}>
          <div className="space-y-5">
            {supportContent.topics.map((topic) => (
              <article key={topic.title} className={card}>
                <h2 className="text-lg font-semibold text-foreground">
                  {topic.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{topic.body}</p>
              </article>
            ))}
          </div>

          <aside className="space-y-6">
            <div className={card}>
              <h2 className="text-lg font-semibold text-foreground">
                Before you write
              </h2>
              <p className="mt-2 text-sm text-muted">
                Add these details so we can help you faster:
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">
                {supportContent.beforeYouWrite.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className={card}>
              <h2 className="text-lg font-semibold text-foreground">Helpful links</h2>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <Link href="/download" className="font-medium text-brand hover:underline">
                    Download the latest version
                  </Link>
                </li>
                <li>
                  <Link href="/features" className="font-medium text-brand hover:underline">
                    Read about every feature
                  </Link>
                </li>
                <li>
                  <Link href="/changelog" className="font-medium text-brand hover:underline">
                    See what changed
                  </Link>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-border bg-surface/60 py-14 sm:py-20">
        <div className={`${container} max-w-3xl`}>
          <SectionHeading eyebrow="FAQ" title="Common questions" />
          <div className="mt-10 space-y-3">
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
        </div>
      </section>
    </>
  );
}
