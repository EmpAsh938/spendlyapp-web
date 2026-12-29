export const brandAssets = {
  logo: "/brand/logo.png",
  logoDark: "/brand/logo-dark.png",
  appIcon: "/brand/app-icon.png",
  ogImage: "/brand/og-image.png",
} as const;

export type ScreenshotKey =
  | "home"
  | "budgets"
  | "activity"
  | "statistics"
  | "savings-goals"
  | "debts"
  | "recurring"
  | "templates"
  | "profile";

export interface Screenshot {
  key: ScreenshotKey;
  src: string;
  alt: string;
  caption: string;
  description: string;
  order: number;
}

/**
 * Screenshot list. Change order, captions, or paths here.
 * Files go in public/screenshots/<key>.png.
 * If a file is missing, the site shows a clean styled placeholder.
 */
export const screenshots: Screenshot[] = [
  {
    key: "home",
    src: "/screenshots/home.png",
    alt: "Spendly home screen with account balances and recent transactions",
    caption: "Home overview",
    description: "See balances, recent activity, and this month's spending at a glance.",
    order: 1,
  },
  {
    key: "budgets",
    src: "/screenshots/budgets.png",
    alt: "Spendly budgets screen with limits, spending, and remaining amounts",
    caption: "Budgets",
    description: "Track each budget limit, spending, and the amount you have left.",
    order: 2,
  },
  {
    key: "activity",
    src: "/screenshots/activity.png",
    alt: "Spendly activity screen with search and filters",
    caption: "Activity",
    description: "Search and filter every transaction by account, category, amount, and date.",
    order: 3,
  },
  {
    key: "statistics",
    src: "/screenshots/statistics.png",
    alt: "Spendly statistics screen with cashflow chart and category breakdown",
    caption: "Statistics",
    description: "See cashflow, income, expenses, and top categories in clear charts.",
    order: 4,
  },
  {
    key: "savings-goals",
    src: "/screenshots/savings-goals.png",
    alt: "Spendly savings goals screen with target amounts and progress",
    caption: "Savings goals",
    description: "Set a target, add savings, and follow your progress.",
    order: 5,
  },
  {
    key: "debts",
    src: "/screenshots/debts.png",
    alt: "Spendly debts and loans screen",
    caption: "Debts and loans",
    description: "Track money to pay and money to receive, with partial payments and settlement.",
    order: 6,
  },
  {
    key: "recurring",
    src: "/screenshots/recurring.png",
    alt: "Spendly recurring entries screen",
    caption: "Recurring entries",
    description: "Rent, salary, and subscriptions post on time. Pause or resume any time.",
    order: 7,
  },
  {
    key: "templates",
    src: "/screenshots/templates.png",
    alt: "Spendly transaction templates screen",
    caption: "Templates",
    description: "Save common entries and add them in one tap.",
    order: 8,
  },
  {
    key: "profile",
    src: "/screenshots/profile.png",
    alt: "Spendly profile and settings screen",
    caption: "Profile and settings",
    description: "Manage currency, theme, security, sync, and bank SMS import.",
    order: 9,
  },
];

export function getScreenshots(): Screenshot[] {
  return [...screenshots].sort((a, b) => a.order - b.order);
}

export function getScreenshot(key: ScreenshotKey): Screenshot {
  const found = screenshots.find((item) => item.key === key);
  if (!found) {
    throw new Error(`Unknown screenshot key: ${key}`);
  }
  return found;
}
