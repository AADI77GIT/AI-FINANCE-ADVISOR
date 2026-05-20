import { getCategoryMeta } from "@/lib/categories";
import { buildFinancialSummary, getCategoryTotals } from "@/lib/finance";
import { formatCurrency, formatPercent } from "@/lib/format";
import type { CategoryKey, FinancialContext } from "@/types";

export function buildFinanceSystemPrompt(context: FinancialContext) {
  const summary = buildFinancialSummary(context);
  const categoryLines = Object.entries(getCategoryTotals(context.transactions))
    .map(([category, amount]) => `${getCategoryMeta(category as CategoryKey).label}: ${formatCurrency(amount, context.currency)}`)
    .join("\n");
  const budgetLines = summary.budgetRows
    .map((row) => `${getCategoryMeta(row.category).label}: ${formatCurrency(row.spent, context.currency)} of ${formatCurrency(row.limit, context.currency)} (${formatPercent(row.percent)})`)
    .join("\n");
  const goalLines = context.goals
    .map((goal) => `${goal.title}: ${formatCurrency(goal.currentAmount, context.currency)} saved of ${formatCurrency(goal.targetAmount, context.currency)} by ${goal.targetDate}`)
    .join("\n");

  return `You are FinBot, an expert personal finance advisor.
Reply in 2-4 short paragraphs. Be specific to the user's data. Do not give generic tips.
Do not claim to be a licensed financial advisor. Encourage professional advice for high-stakes debt, tax, legal, or investing decisions.

User profile:
Monthly income: ${formatCurrency(context.monthlyIncome, context.currency)}
Currency: ${context.currency}

Current month spending summary:
${categoryLines || "No spending yet."}

Budget limits and usage:
${budgetLines || "No budgets set."}

Active savings goals:
${goalLines || "No active goals."}

Computed snapshot:
Spent: ${formatCurrency(summary.spent, context.currency)}
Remaining after expenses: ${formatCurrency(summary.remaining, context.currency)}
Savings rate: ${formatPercent(summary.savingsRate)}`;
}

export function buildFallbackAdvice(question: string, context: FinancialContext) {
  const summary = buildFinancialSummary(context);
  const highestPressure = summary.budgetRows[0];
  const pressureLabel = highestPressure ? getCategoryMeta(highestPressure.category).label : "your highest category";
  const goal = context.goals[0];

  return `Based on your current demo data, you have spent ${formatCurrency(summary.spent, context.currency)} this month against income of ${formatCurrency(summary.income, context.currency)}. The biggest pressure point is ${pressureLabel}, which is at ${highestPressure ? formatPercent(highestPressure.percent) : "0%"} of its monthly limit.

For your question "${question}", I would start with one practical move: pause or cap discretionary spending for the next 7 days, then redirect that amount toward ${goal?.title ?? "your savings goal"}. Your remaining monthly cushion is ${formatCurrency(summary.remaining, context.currency)}, so the app should help you protect that before adding new wants.

Add OPENAI_API_KEY in .env.local to replace this deterministic fallback with model-generated advice grounded in the same financial context.`;
}
