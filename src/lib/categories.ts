import {
  Banknote,
  Car,
  Clapperboard,
  CreditCard,
  GraduationCap,
  Heart,
  MoreHorizontal,
  Plane,
  Repeat,
  ShoppingBag,
  TrendingUp,
  UtensilsCrossed,
  Zap,
} from "lucide-react";
import type { CategoryKey, CategoryMeta } from "@/types";

export const categories: CategoryMeta[] = [
  { key: "food_dining", label: "Food & Dining", icon: UtensilsCrossed },
  { key: "transport", label: "Transport", icon: Car },
  { key: "shopping", label: "Shopping", icon: ShoppingBag },
  { key: "entertainment", label: "Entertainment", icon: Clapperboard },
  { key: "health", label: "Health", icon: Heart },
  { key: "utilities", label: "Utilities", icon: Zap },
  { key: "education", label: "Education", icon: GraduationCap },
  { key: "travel", label: "Travel", icon: Plane },
  { key: "subscriptions", label: "Subscriptions", icon: Repeat },
  { key: "emi_loans", label: "EMI / Loans", icon: CreditCard },
  { key: "investment", label: "Investment", icon: TrendingUp },
  { key: "income", label: "Income", icon: Banknote },
  { key: "other", label: "Other", icon: MoreHorizontal },
];

export function getCategoryMeta(key: CategoryKey) {
  return categories.find((category) => category.key === key) ?? categories[categories.length - 1];
}
