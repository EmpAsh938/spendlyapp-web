import type { Metadata } from "next";
import { LegalScreen } from "@/components/site/legal-content";
import { pageIntro } from "@/content/site";
import { termsSections } from "@/content/legal";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: pageIntro.terms.description,
};

export default function TermsPage() {
  return (
    <LegalScreen
      title={pageIntro.terms.title}
      description={pageIntro.terms.description}
      sections={termsSections}
    />
  );
}
