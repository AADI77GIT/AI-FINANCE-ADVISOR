import type { LucideIcon } from "lucide-react";

export type TransactionType = "expense" | "income";

export type CategoryKey =
  | "food_dining"
  | "transport"
  | "shopping"
  | "entertainment"
  | "health"
  | "utilities"
  | "education"
  | "travel"
  | "subscriptions"
  | "emi_loans"
  | "investment"
  | "income"
  | "other";

export type CategoryMeta = {
  key: CategoryKey;
  label: string;
  icon: LucideIcon;
};

export type Transaction = {
  id: string;
  amount: number;
  type: TransactionType;
  category: CategoryKey;
  subcategory?: string;
  description?: string;
  date: string;
  isRecurring: boolean;
  tags?: string[];
  importedFrom?: "csv" | "manual" | "bank_api";
  createdAt: string;
  updatedAt: string;
};

export type Budget = {
  yearMonth: string;
  limits: Partial<Record<CategoryKey, number>>;
  totalLimit?: number;
};

export type SavingsGoal = {
  id: string;
  title: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: string;
  category?: CategoryKey;
  status: "active" | "achieved" | "abandoned";
};

export type FinancialContext = {
  monthlyIncome: number;
  currency: string;
  transactions: Transaction[];
  budget: Budget;
  goals: SavingsGoal[];
};
