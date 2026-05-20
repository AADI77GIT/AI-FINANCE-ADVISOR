import { PageHeader } from "@/components/page-header";
import { BudgetBars } from "@/components/dashboard/budget-bars";
import { Card } from "@/components/ui/card";
import { getBudgetRows } from "@/lib/finance";
import { formatCurrency } from "@/lib/format";
import { demoBudget, demoTransactions } from "@/lib/sample-data";
import { Reveal } from "@/components/ui/reveal";

export default function BudgetPage() {
  const rows = getBudgetRows(demoTransactions, demoBudget);

  return (
    <div className="px-5 py-8 md:px-8 lg:px-10">
      <PageHeader eyebrow="Budget" title="Monthly Planner" description="Category caps match the Firestore budget model from the backend schema." />
      <Reveal className="grid gap-4 lg:grid-cols-[1fr_360px]">
        <Card className="p-5">
          <h2 className="mb-5 text-lg font-bold text-softly-text">May 2026 Limits</h2>
          <BudgetBars rows={rows} />
        </Card>
        <Card className="p-5">
          <p className="text-sm font-semibold text-softly-coral">Total monthly cap</p>
          <p className="mt-3 text-4xl font-bold tracking-tight text-softly-text">{formatCurrency(demoBudget.totalLimit ?? 0)}</p>
          <p className="mt-4 text-sm leading-6 text-softly-muted">
            Next build step: wire this form to Firestore at <span className="font-mono text-softly-coral">users/{`{uid}`}/budgets/{`{yearMonth}`}</span>.
          </p>
        </Card>
      </Reveal>
    </div>
  );
}
