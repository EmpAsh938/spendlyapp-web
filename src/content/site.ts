import type { ScreenshotKey } from "@/config/assets";

export const siteConfig = {
  name: "Spendly",
  tagline: "Personal expense manager",
  description:
    "Spendly is a personal expense manager for income, expenses, account balances, budgets, savings goals, and debts. Available for Android.",
  contactEmail: "support@spendly.app",
  nav: [
    { href: "/features", label: "Features" },
    { href: "/#screenshots", label: "Screenshots" },
    { href: "/download", label: "Download" },
    { href: "/changelog", label: "Changelog" },
    { href: "/support", label: "Support" },
  ],
  footerLinks: [
    { href: "/features", label: "Features" },
    { href: "/download", label: "Download" },
    { href: "/changelog", label: "Changelog" },
    { href: "/support", label: "Support" },
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms" },
  ],
};

export const hero = {
  eyebrow: "Personal expense manager",
  title: "Know where your money goes.",
  subtitle:
    "Track income, expenses, and account balances in one calm place. Set budgets that repeat every cycle, see clear charts, and save for what matters.",
  note: "Android APK available · Cloud sync with Spendly login",
};

export interface Benefit {
  title: string;
  description: string;
}

export const benefits: Benefit[] = [
  {
    title: "All your money in one place",
    description:
      "Cash, bank, wallet, and card accounts together. Add expenses, income, and transfers in seconds.",
  },
  {
    title: "Budgets that fit real life",
    description:
      "Weekly, fortnightly, or monthly limits that repeat until you stop them. Roll over unused money or move it to another goal.",
  },
  {
    title: "Clear answers, not just numbers",
    description:
      "See cashflow, spending trends, top categories, and how much budget you have left.",
  },
  {
    title: "Private by design",
    description:
      "Your data stays on your device until you turn on sync. Lock the app with biometrics when you want extra privacy.",
  },
];

export type FeatureIconName =
  | "accounts"
  | "transactions"
  | "budgets"
  | "rollover"
  | "transfer"
  | "alerts"
  | "activity"
  | "statistics"
  | "recurring"
  | "goals"
  | "templates"
  | "debts"
  | "sms"
  | "export"
  | "security"
  | "appearance";

export interface Feature {
  icon: FeatureIconName;
  title: string;
  description: string;
}

export const features: Feature[] = [
  {
    icon: "accounts",
    title: "Multiple accounts",
    description:
      "Add cash, bank, wallet, and card accounts. Pick a default account for faster entry.",
  },
  {
    icon: "transactions",
    title: "Expense, income, and transfers",
    description:
      "Record every movement. Add a category, account, note, tags, date, and an optional reminder.",
  },
  {
    icon: "budgets",
    title: "Weekly, fortnightly, and monthly budgets",
    description:
      "Set a limit and period. Only transactions you assign to a budget count toward it. Debts stay out.",
  },
  {
    icon: "rollover",
    title: "Recurring budget cycles",
    description:
      "Budgets continue into each new cycle until you stop them. Each cycle keeps its own history.",
  },
  {
    icon: "transfer",
    title: "Budget transfer",
    description:
      "Move unused budget amount to an account or add it to another budget limit for that cycle.",
  },
  {
    icon: "alerts",
    title: "Budget alerts",
    description:
      "Get an alert at your chosen percentage and a separate alert when spending goes over the limit.",
  },
  {
    icon: "activity",
    title: "Activity search and filters",
    description:
      "Find any transaction by account, category, amount, and date range.",
  },
  {
    icon: "statistics",
    title: "Statistics",
    description:
      "Check cashflow, income, expense, net, budget used, top categories, weekly trend, and category mix.",
  },
  {
    icon: "recurring",
    title: "Recurring entries",
    description:
      "Rent, salary, and subscriptions post automatically. Pause and resume any time.",
  },
  {
    icon: "goals",
    title: "Savings goals",
    description:
      "Set a target amount, saved amount, and target date. Follow progress as you save.",
  },
  {
    icon: "templates",
    title: "Templates and duplicate",
    description:
      "Save common transactions and fill them in with one tap. Or duplicate an existing entry.",
  },
  {
    icon: "debts",
    title: "Debts and loans",
    description:
      "Track money to pay and money to receive. Record partial payments and settle a debt when done.",
  },
  {
    icon: "sms",
    title: "Bank SMS import",
    description:
      "Android only. With SMS permission, Spendly turns matching bank and wallet messages into transactions.",
  },
  {
    icon: "export",
    title: "CSV and PDF export",
    description: "Export your transactions as a CSV file or a PDF report.",
  },
  {
    icon: "security",
    title: "Cloud sync and biometric lock",
    description:
      "Sign in to sync with Supabase. Turn on biometric lock for extra privacy. Logout when you need to.",
  },
  {
    icon: "appearance",
    title: "Light and dark theme, multi-currency",
    description:
      "Choose light or dark appearance. Use multiple currencies with a preferred currency.",
  },
];

export interface DetailSection {
  id: string;
  screenshot: ScreenshotKey;
  title: string;
  body: string;
  bullets: string[];
}

/** Detailed sections used on the landing page. */
export const homeDetails: DetailSection[] = [
  {
    id: "budgets",
    screenshot: "budgets",
    title: "Budgets that keep up with each cycle",
    body: "Create a budget for a week, two weeks, or a month. Spendly watches the limit and shows what is left. Each new cycle starts clean, and old cycles stay in history.",
    bullets: [
      "Only transactions you assign to a budget count toward that budget.",
      "Debt entries never count toward a budget.",
      "Unused amount can roll over into the next cycle.",
      "Move unused budget to an account or to another budget limit.",
      "Alerts at your chosen percentage, plus a separate alert when you go over.",
    ],
  },
  {
    id: "activity",
    screenshot: "activity",
    title: "Find any transaction in seconds",
    body: "Every expense, income, and account transfer lives in one activity list. Search or filter when you need the exact entry.",
    bullets: [
      "Filter by account, category, amount, and date range.",
      "Add notes and tags to remember why you spent.",
      "Set an optional reminder for a transaction.",
      "Fix or delete a transaction in a few taps.",
    ],
  },
  {
    id: "statistics",
    screenshot: "statistics",
    title: "See the full picture of your money",
    body: "Statistics turn your entries into clear charts. See what came in, what went out, and where most of it went.",
    bullets: [
      "Cashflow chart with income, expense, and net.",
      "Budget used and top spending categories.",
      "Weekly spending trend and category mix.",
    ],
  },
  {
    id: "goals",
    screenshot: "savings-goals",
    title: "Save for what matters",
    body: "Set a savings goal with a target amount and a target date. Add to it over time and watch the progress bar move.",
    bullets: [
      "Choose a goal name, target amount, and target date.",
      "Add saved amount as you put money aside.",
      "See progress for every goal in one list.",
    ],
  },
];

/** Full feature guide for the Features page. */
export const featureDetails: DetailSection[] = [
  {
    id: "accounts",
    screenshot: "home",
    title: "Accounts",
    body: "Keep cash, bank, wallet, and card accounts side by side. Choose one account as your default so new entries are faster.",
    bullets: [
      "Add as many accounts as you need.",
      "Set the opening balance and currency for each account.",
      "Transfers between accounts update both balances.",
    ],
  },
  {
    id: "transactions",
    screenshot: "home",
    title: "Transactions",
    body: "Add an expense, income, or a transfer. Attach the details that help you remember it later.",
    bullets: [
      "Pick an account, category, date, and amount.",
      "Add a note, tags, and an optional reminder.",
      "The budget picker lists all budgets. None is the default on a new expense.",
    ],
  },
  {
    id: "budgets",
    screenshot: "budgets",
    title: "Budgets, cycles, and history",
    body: "Set weekly, fortnightly, or monthly limits. Budgets keep running every cycle until you stop them, and each cycle stores its own spending history.",
    bullets: [
      "Only transactions assigned to a budget count toward its limit.",
      "Debt entries stay out of budgets.",
      "Budget cards show spending, limit, percentage, and remaining amount, or how much you went over.",
      "Stop a budget when you no longer need it. Resume it later if you want.",
      "View each past cycle separately in budget history.",
    ],
  },
  {
    id: "rollover-transfer",
    screenshot: "budgets",
    title: "Rollover and budget transfer",
    body: "Money you did not spend can work for you in the next cycle or somewhere else.",
    bullets: [
      "Turn on rollover to carry unused amount into the next cycle.",
      "Transfer unused amount to an account and raise its balance.",
      "Transfer unused amount to another budget and raise its limit for that cycle only.",
    ],
  },
  {
    id: "alerts",
    screenshot: "budgets",
    title: "Budget alerts",
    body: "Spendly warns you before the limit is gone and again when it is crossed. Equal spending is not marked as exceeded.",
    bullets: [
      "Choose the percentage that triggers the first alert.",
      "Get a separate alert when spending is above the limit.",
      "Alerts reset when a new cycle starts.",
      "The notification inbox lists only required alerts, such as warnings, errors, and pushes.",
    ],
  },
  {
    id: "activity",
    screenshot: "activity",
    title: "Activity search and filters",
    body: "The Activity screen is your full transaction list, with tools to narrow it down.",
    bullets: [
      "Search by text, category, or account.",
      "Filter by account, category, amount, and date range.",
      "See each entry's account, category, tags, and budget.",
    ],
  },
  {
    id: "statistics",
    screenshot: "statistics",
    title: "Statistics",
    body: "Understand your month with charts that use your real transactions.",
    bullets: [
      "Cashflow chart for income, expense, and net.",
      "Budget used and top categories.",
      "Weekly trend and category mix.",
    ],
  },
  {
    id: "recurring",
    screenshot: "recurring",
    title: "Recurring entries",
    body: "Add rent, salary, subscriptions, and other regular entries once. Spendly posts them when they are due.",
    bullets: [
      "Choose the amount, account, category, and repeat schedule.",
      "Assign a budget or Overall when the entry needs one.",
      "Pause an entry and resume it later.",
    ],
  },
  {
    id: "goals",
    screenshot: "savings-goals",
    title: "Savings goals",
    body: "Plan for things you want to buy or build. Each goal keeps its target, saved amount, and target date.",
    bullets: [
      "Create a goal with a name and target amount.",
      "Add money to the goal and see progress.",
      "Set a target date to stay on track.",
    ],
  },
  {
    id: "templates",
    screenshot: "templates",
    title: "Templates and duplicate",
    body: "Do not type the same entry again. Save a template for common transactions, or duplicate one you already made.",
    bullets: [
      "Save a template with amount, category, account, and budget.",
      "Use a template to fill the form in one tap.",
      "Duplicate an existing transaction and change only what is different.",
    ],
  },
  {
    id: "debts",
    screenshot: "debts",
    title: "Debts and loans",
    body: "Track money you owe and money others owe you. Record partial payments until the debt is settled.",
    bullets: [
      "Add a debt with the other person, amount, and due date.",
      "Record partial payments as you pay or receive money.",
      "Settle the debt when the balance reaches zero.",
      "Debts stay out of budgets.",
    ],
  },
  {
    id: "sms",
    screenshot: "profile",
    title: "Bank SMS import and notifications",
    body: "On Android, Spendly can turn matching bank and wallet SMS messages into transactions. You control the switch in Profile.",
    bullets: [
      "Android only. Requires SMS permission.",
      "Turn Bank SMS import on or off in Profile settings.",
      "Spendly does not connect to your bank account or move your money.",
      "Budget alerts and reminders appear in the notification inbox.",
    ],
  },
  {
    id: "settings",
    screenshot: "profile",
    title: "Security, sync, currency, and export",
    body: "Make Spendly fit how you use it.",
    bullets: [
      "Turn on biometric lock and logout when you need to.",
      "Sign in to sync your data to the cloud with Supabase.",
      "Use multiple currencies and choose a preferred currency.",
      "Switch between light and dark theme.",
      "Export transactions as CSV or PDF.",
    ],
  },
];

export const howItWorks = [
  {
    step: "01",
    title: "Add your accounts",
    description: "Add cash, bank, wallet, or card accounts and pick a default.",
  },
  {
    step: "02",
    title: "Add income and expenses",
    description:
      "Record each entry in seconds. Use templates for the ones you repeat.",
  },
  {
    step: "03",
    title: "Set your budgets",
    description:
      "Pick a period, a limit, and the entries you want to track. Turn on rollover if you like.",
  },
  {
    step: "04",
    title: "Track and adjust",
    description:
      "Follow your progress, get alerts, and move unused budget to a goal or another budget.",
  },
];

export const privacyPoints = [
  "Spendly does not connect to your bank account and cannot move your money.",
  "Your data stays on your device until you sign in to sync.",
  "Cloud sync uses Supabase and your own Spendly login.",
  "Bank SMS import is Android only. It needs SMS permission and only turns matching bank and wallet messages into transactions.",
  "Lock the app with biometrics and export your data as CSV or PDF.",
  "Sign out at any time to stop cloud sync on that device.",
];

export const faqs = [
  {
    question: "Which platforms can I use Spendly on?",
    answer:
      "The Android APK is available to download now. iOS and other platform links will be added on the Download page when they are ready.",
  },
  {
    question: "Does Spendly connect to my bank?",
    answer:
      "No. Spendly does not connect to bank accounts. On Android, you can turn on Bank SMS import. It needs SMS permission and only turns matching bank and wallet messages into transactions.",
  },
  {
    question: "How do budgets count spending?",
    answer:
      "Only transactions you assign to a budget count toward that budget. Debt entries stay out of budgets. A transaction belongs to at most one budget.",
  },
  {
    question: "What happens when a budget cycle ends?",
    answer:
      "Recurring budgets start a new cycle automatically until you stop them. Each cycle keeps its own history. You can carry unused amount into the next cycle with rollover, or transfer it to an account or another budget.",
  },
  {
    question: "When do I get a budget alert?",
    answer:
      "Spendly alerts you when spending reaches the percentage you chose. A separate alert appears when spending is above the limit. Equal spending is not marked as exceeded. Alerts reset each cycle.",
  },
  {
    question: "Is my data synced to the cloud?",
    answer:
      "Yes, when you sign in. Spendly uses Supabase for cloud sync. If you do not sign in, your data stays on your device.",
  },
  {
    question: "Can I export my data?",
    answer: "Yes. You can export transactions as a CSV file or a PDF report.",
  },
  {
    question: "Can I use Spendly in dark mode and with more than one currency?",
    answer:
      "Yes. Spendly has a light and a dark theme. It supports multiple currencies with a preferred currency.",
  },
];

export const supportContent = {
  intro:
    "Need help with Spendly? Check the common questions below, or send us an email. We read every message.",
  beforeYouWrite: [
    "Your phone model and Android version.",
    "The Spendly version from the Download page or the app settings.",
    "The steps that caused the problem, and what you expected to happen.",
  ],
  topics: [
    {
      title: "Account and cloud sync",
      body: "If your data does not appear on a new phone, check that you signed in with the same account. Sign out and sign in again on a stable connection. Your local data stays on the device until sync finishes.",
    },
    {
      title: "Bank SMS import",
      body: "Bank SMS import is Android only and needs SMS permission. Turn the switch on in Profile. If a bank message is not imported, check that the sender and message match your bank or wallet format. Spendly does not connect to your bank account.",
    },
    {
      title: "Budgets and alerts",
      body: "A budget counts only the transactions you assign to it. Debts never count. If an alert feels late, check the alert percentage in the budget editor. Alerts reset when a new cycle starts.",
    },
    {
      title: "Downloads and updates",
      body: "Get the newest version from the Download page. If the file will not install, check that your phone allows installs from this source and that your Android version meets the minimum shown on the Download page.",
    },
  ],
};

export const pageIntro = {
  features: {
    title: "Every feature in Spendly",
    description:
      "From daily expenses to repeating budgets and savings goals. Here is what Spendly does and how each part works.",
  },
  download: {
    title: "Download Spendly",
    description:
      "Get the latest published version. Check the release notes, file size, and minimum OS version before you install.",
  },
  changelog: {
    title: "Changelog",
    description: "Every published Spendly release, newest first.",
  },
  support: {
    title: "Support",
    description: "Questions, problems, or feedback. We are here to help.",
  },
  privacy: {
    title: "Privacy Policy",
    description: "How Spendly handles your data in the app and on this website.",
  },
  terms: {
    title: "Terms of Use",
    description: "The rules for using Spendly and this website.",
  },
};
