import { subDays, format, parseISO } from "date-fns";
import type { Budget, CategoryKey, FinancialContext, Transaction } from "@/types";

export function getExpenseTransactions(transactions: Transaction[]) {
  return transactions.filter((transaction) => transaction.type === "expense");
}

export function getTotalSpent(transactions: Transaction[]) {
  return getExpenseTransactions(transactions).reduce((sum, transaction) => sum + transaction.amount, 0);
}

export function getTotalIncome(transactions: Transaction[]) {
  return transactions
    .filter((transaction) => transaction.type === "income")
    .reduce((sum, transaction) => sum + transaction.amount, 0);
}

export function getCategoryTotals(transactions: Transaction[]) {
  return getExpenseTransactions(transactions).reduce<Partial<Record<CategoryKey, number>>>((totals, transaction) => {
    totals[transaction.category] = (totals[transaction.category] ?? 0) + transaction.amount;
    return totals;
  }, {});
}

export function getBudgetRows(transactions: Transaction[], budget: Budget) {
  const totals = getCategoryTotals(transactions);
  return Object.entries(budget.limits)
    .map(([category, limit]) => {
      const spent = totals[category as CategoryKey] ?? 0;
      const percent = limit ? Math.min((spent / limit) * 100, 140) : 0;
      return { category: category as CategoryKey, limit: limit ?? 0, spent, percent };
    })
    .sort((a, b) => b.percent - a.percent);
}

export function getSevenDayTrend(transactions: Transaction[]) {
  const today = new Date("2026-05-20T00:00:00.000Z");
  return Array.from({ length: 7 }).map((_, index) => {
    const day = subDays(today, 6 - index);
    const key = format(day, "yyyy-MM-dd");
    const total = getExpenseTransactions(transactions)
      .filter((transaction) => format(parseISO(transaction.date), "yyyy-MM-dd") === key)
      .reduce((sum, transaction) => sum + transaction.amount, 0);
    return { day: format(day, "EEE"), total };
  });
}

export function buildFinancialSummary(context: FinancialContext) {
  const spent = getTotalSpent(context.transactions);
  const income = getTotalIncome(context.transactions) || context.monthlyIncome;
  const remaining = income - spent;
  const budgetRows = getBudgetRows(context.transactions, context.budget);
  const overBudget = budgetRows.filter((row) => row.percent >= 100);
  const nearBudget = budgetRows.filter((row) => row.percent >= 80 && row.percent < 100);

  return {
    spent,
    income,
    remaining,
    savingsRate: income > 0 ? (remaining / income) * 100 : 0,
    budgetRows,
    overBudget,
    nearBudget,
  };
}
