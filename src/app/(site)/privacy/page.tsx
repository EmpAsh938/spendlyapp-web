import type { Metadata } from "next";
import { LegalScreen } from "@/components/site/legal-content";
import { pageIntro } from "@/content/site";
import { privacySections } from "@/content/legal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: pageIntro.privacy.description,
};

export default function PrivacyPage() {
  return (
    <LegalScreen
      title={pageIntro.privacy.title}
      description={pageIntro.privacy.description}
      sections={privacySections}
    />
  );
}
