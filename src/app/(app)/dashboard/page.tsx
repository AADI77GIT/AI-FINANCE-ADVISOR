import Link from "next/link";
import { Bot, IndianRupee, PiggyBank, Wallet } from "lucide-react";
import { BudgetBars } from "@/components/dashboard/budget-bars";
import { DashboardHero } from "@/components/dashboard/dashboard-hero";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SpendTrend } from "@/components/charts/spend-trend";
import { Reveal } from "@/components/ui/reveal";
import { buildFinancialSummary, getSevenDayTrend } from "@/lib/finance";
import { formatCurrency, formatPercent } from "@/lib/format";
import { demoFinancialContext } from "@/lib/sample-data";

export default function DashboardPage() {
  const summary = buildFinancialSummary(demoFinancialContext);
  const trend = getSevenDayTrend(demoFinancialContext.transactions);

  return (
    <div className="px-5 py-8 md:px-8 lg:px-10">
      <Reveal>
        <DashboardHero />
      </Reveal>

      <Reveal className="grid gap-4 md:grid-cols-3">
        <KpiCard label="Spent this month" value={formatCurrency(summary.spent)} helper="Manual entries for May" icon={IndianRupee} />
        <KpiCard label="Budget left" value={formatCurrency((demoFinancialContext.budget.totalLimit ?? 0) - summary.spent)} helper="Against total monthly cap" icon={Wallet} />
        <KpiCard label="Savings rate" value={formatPercent(summary.savingsRate)} helper="Income minus expenses" icon={PiggyBank} />
      </Reveal>

      <Reveal className="mt-4 grid gap-4 xl:grid-cols-[1.1fr_.9fr]">
        <Card className="p-5">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-softly-text">Budget Pressure</h2>
              <p className="text-sm text-softly-muted">Warning starts at 80% of category limit.</p>
            </div>
          </div>
          <BudgetBars rows={summary.budgetRows} />
        </Card>

        <Card className="p-5">
          <h2 className="text-lg font-semibold text-softly-text">7-Day Spend Trend</h2>
          <p className="mb-3 text-sm text-softly-muted">Daily expense totals from the demo ledger.</p>
          <div className="soft-dot-grid rounded-3xl">
            <SpendTrend data={trend} />
          </div>
        </Card>
      </Reveal>

      <Reveal>
        <Card className="mt-4 p-5">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-softly-coral/30 to-softly-violet/30 text-softly-text">
                <Bot size={22} />
              </span>
              <div>
                <h2 className="text-lg font-semibold text-softly-text">FinBot Nudge</h2>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-softly-muted">
                  EMI and shopping are your heaviest categories. If you cap impulse shopping at {formatCurrency(2500)} for
                  the rest of the month, your Europe Trip goal gets a cleaner path.
                </p>
              </div>
            </div>
            <Button variant="secondary">
              <Link href="/chat">Ask FinBot</Link>
            </Button>
          </div>
        </Card>
      </Reveal>
    </div>
  );
}
