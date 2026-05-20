import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { SpendTrend } from "@/components/charts/spend-trend";
import { getCategoryTotals, getSevenDayTrend } from "@/lib/finance";
import { getCategoryMeta } from "@/lib/categories";
import { formatCurrency } from "@/lib/format";
import { demoTransactions } from "@/lib/sample-data";
import type { CategoryKey } from "@/types";
import { Reveal } from "@/components/ui/reveal";

export default function AnalyticsPage() {
  const trend = getSevenDayTrend(demoTransactions);
  const totals = Object.entries(getCategoryTotals(demoTransactions)).sort((a, b) => b[1] - a[1]);

  return (
    <div className="px-5 py-8 md:px-8 lg:px-10">
      <PageHeader eyebrow="Analytics" title="Spending Intelligence" description="The first analytics view highlights trends and category concentration for AI grounding." />
      <Reveal className="grid gap-4 xl:grid-cols-[1.2fr_.8fr]">
        <Card className="p-5">
          <h2 className="text-lg font-bold text-softly-text">Weekly Trend</h2>
          <div className="soft-dot-grid rounded-3xl">
            <SpendTrend data={trend} />
          </div>
        </Card>
        <Card className="p-5">
          <h2 className="mb-5 text-lg font-bold text-softly-text">Category Breakdown</h2>
          <div className="space-y-4">
            {totals.map(([category, amount]) => {
              const meta = getCategoryMeta(category as CategoryKey);
              const Icon = meta.icon;
              const max = Math.max(...totals.map(([, value]) => value));
              return (
                <div key={category} className="rounded-3xl bg-white p-3 shadow-soft">
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-softly-coral/25 text-softly-text">
                      <Icon size={15} />
                    </span>
                    <span className="text-sm font-semibold text-softly-text">{meta.label}</span>
                    </div>
                    <span className="text-sm font-bold text-softly-text">{formatCurrency(amount)}</span>
                  </div>
                  <div className="h-2 rounded-full bg-stone-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-softly-coral to-[#FFD7D4]"
                      style={{ width: `${max > 0 ? (amount / max) * 100 : 0}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </Reveal>
    </div>
  );
}
