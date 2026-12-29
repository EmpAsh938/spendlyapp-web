import { SectionHeading } from "@/components/site/section-heading";
import type { LegalSection } from "@/content/legal";
import { legalUpdated } from "@/content/legal";
import { container } from "@/lib/ui";

export function LegalScreen({
  title,
  description,
  sections,
}: {
  title: string;
  description: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <section className="border-b border-border bg-surface/60 py-14 sm:py-20">
        <div className={container}>
          <SectionHeading eyebrow="Legal" title={title} description={description} />
          <p className="mt-4 text-center text-sm text-muted">
            Last updated: {legalUpdated}
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className={`${container} max-w-3xl space-y-9`}>
          {sections.map((section) => (
            <article key={section.heading}>
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-3">
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-sm leading-relaxed text-muted sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
              {section.bullets ? (
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
