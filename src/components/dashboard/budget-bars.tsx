import { getCategoryMeta } from "@/lib/categories";
import { formatCurrency, formatPercent } from "@/lib/format";
import type { CategoryKey } from "@/types";

export function BudgetBars({
  rows,
}: {
  rows: { category: CategoryKey; spent: number; limit: number; percent: number }[];
}) {
  return (
    <div className="space-y-5">
      {rows.map((row) => {
        const meta = getCategoryMeta(row.category);
        const Icon = meta.icon;
        const statusColor = row.percent >= 100 ? "bg-[#FF8F88]" : row.percent >= 80 ? "bg-yellow-300" : "bg-green-400";
        return (
          <div
            key={row.category}
            className={`rounded-3xl p-4 shadow-soft transition hover:scale-[1.01] ${
              row.percent >= 80 ? "bg-softly-peach/70" : "bg-white"
            }`}
          >
            <div className="mb-2 flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-softly-coral/25 text-softly-text">
                  <Icon size={16} />
                </span>
                <span className="truncate text-sm font-semibold text-softly-text">{meta.label}</span>
              </div>
              <span className="text-xs font-semibold text-softly-muted">
                {formatCurrency(row.spent)} / {formatCurrency(row.limit)}
              </span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-stone-100" aria-label={`${meta.label} ${formatPercent(row.percent)}`}>
              <div className={`h-full rounded-full transition-all duration-700 ${statusColor}`} style={{ width: `${Math.min(row.percent, 100)}%` }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
