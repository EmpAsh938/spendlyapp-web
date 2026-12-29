export interface LegalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export const legalUpdated = "December 2026";

export const privacySections: LegalSection[] = [
  {
    heading: "Overview",
    paragraphs: [
      "Spendly is a personal expense manager. This policy explains what data the app and this website handle, and what choices you have.",
      "Spendly does not connect to your bank account and cannot move your money.",
    ],
  },
  {
    heading: "Data stored on your device",
    paragraphs: [
      "The accounts, transactions, budgets, templates, recurring entries, savings goals, debts, and settings you create in the app are stored on your device. They stay there until you choose to sync them or delete them.",
    ],
  },
  {
    heading: "Cloud sync",
    paragraphs: [
      "When you sign in, Spendly syncs your data to Supabase so you can use it on more than one device. Your data is linked to your account and protected by database access rules.",
      "You can sign out at any time to stop cloud sync on that device.",
    ],
  },
  {
    heading: "Bank SMS import",
    paragraphs: [
      "Bank SMS import is available on Android only and needs SMS permission. When you turn it on in Profile, Spendly reads bank and wallet messages on your device and turns matching messages into transactions.",
      "You can turn Bank SMS import off at any time in Profile settings.",
    ],
  },
  {
    heading: "Notifications",
    paragraphs: [
      "Spendly sends local notifications for budget alerts and transaction reminders. You can turn notifications off in your phone settings.",
    ],
  },
  {
    heading: "Export",
    paragraphs: [
      "You can export your transactions as CSV or PDF. The exported file is shared only where you choose to save or send it.",
    ],
  },
  {
    heading: "This website",
    paragraphs: [
      "This website explains Spendly and offers app downloads. When you visit it, standard server logs may record your IP address, browser type, and pages visited for security and reliability.",
      "Download counts are stored per release so we can see how many times a version was downloaded. We do not use advertising trackers on this site.",
    ],
  },
  {
    heading: "Children",
    paragraphs: [
      "Spendly is not directed to children. If you believe a child has created an account, contact us and we will help.",
    ],
  },
  {
    heading: "Changes",
    paragraphs: [
      "We may update this policy when the app changes. The date at the top shows the latest update.",
    ],
  },
  {
    heading: "Contact",
    paragraphs: [
      "For privacy questions, email us at support@spendly.app.",
    ],
  },
];

export const termsSections: LegalSection[] = [
  {
    heading: "Acceptance",
    paragraphs: [
      "By using Spendly or this website, you agree to these terms. If you do not agree, please do not use the app or the site.",
    ],
  },
  {
    heading: "Use of the app",
    paragraphs: [
      "Spendly is a personal expense manager for your own records. You are responsible for the accuracy of the data you enter and for keeping your device and account secure.",
    ],
  },
  {
    heading: "Accounts and sync",
    paragraphs: [
      "Some features need a Spendly account, such as cloud sync. Keep your login details private. Tell us if you think someone else has access to your account.",
    ],
  },
  {
    heading: "Downloads",
    paragraphs: [
      "App files and links on the Download page are for installing and using Spendly. Do not change, redistribute, or resell the app files without permission.",
      "A release may be removed or replaced when it is no longer current.",
    ],
  },
  {
    heading: "No financial advice",
    paragraphs: [
      "Spendly helps you record and review your money. It does not provide financial, tax, or legal advice. Charts, budgets, and alerts are based only on the data you enter.",
    ],
  },
  {
    heading: "Bank SMS import",
    paragraphs: [
      "Bank SMS import is Android only and needs SMS permission. It only turns matching bank and wallet messages into transactions. Check imported transactions for accuracy before you rely on them.",
    ],
  },
  {
    heading: "Availability",
    paragraphs: [
      "We work to keep the app and this website available, but we do not promise they will always be free of errors or interruptions. Features may change or be removed over time.",
    ],
  },
  {
    heading: "Third-party services",
    paragraphs: [
      "Cloud sync uses Supabase. App file downloads are stored with Supabase Storage. Your use of those services is also covered by their own terms.",
    ],
  },
  {
    heading: "Limitation of liability",
    paragraphs: [
      "To the extent allowed by law, Spendly is provided as it is. We are not liable for losses that come from inaccurate entries, lost data, or your use of the app or website.",
    ],
  },
  {
    heading: "Changes",
    paragraphs: [
      "We may update these terms when needed. The date at the top shows the latest update. Continued use after an update means you accept the new terms.",
    ],
  },
  {
    heading: "Contact",
    paragraphs: [
      "For questions about these terms, email us at support@spendly.app.",
    ],
  },
];
