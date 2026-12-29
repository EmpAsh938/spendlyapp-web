import {
  ArrowLeftRight,
  ArrowRightLeft,
  BarChart3,
  Bell,
  Copy,
  FileDown,
  Globe,
  HandCoins,
  MessageSquareText,
  PiggyBank,
  Repeat,
  Search,
  ShieldCheck,
  Target,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import type { FeatureIconName } from "@/content/site";

const icons: Record<FeatureIconName, LucideIcon> = {
  accounts: Wallet,
  transactions: ArrowLeftRight,
  budgets: Target,
  rollover: Repeat,
  transfer: ArrowRightLeft,
  alerts: Bell,
  activity: Search,
  statistics: BarChart3,
  recurring: Repeat,
  goals: PiggyBank,
  templates: Copy,
  debts: HandCoins,
  sms: MessageSquareText,
  export: FileDown,
  security: ShieldCheck,
  appearance: Globe,
};

export function FeatureIcon({
  name,
  className = "h-5 w-5",
}: {
  name: FeatureIconName;
  className?: string;
}) {
  const Icon = icons[name] ?? Target;
  return <Icon className={className} aria-hidden />;
}
