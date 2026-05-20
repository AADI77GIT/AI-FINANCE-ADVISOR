import { Goal } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { formatCurrency, formatPercent } from "@/lib/format";
import { demoGoals } from "@/lib/sample-data";
import { Reveal } from "@/components/ui/reveal";

export default function GoalsPage() {
  return (
    <div className="px-5 py-8 md:px-8 lg:px-10">
      <PageHeader eyebrow="Goals" title="Savings Goals" description="Goal cards show progress and give the AI a concrete target to optimize toward." />
      <Reveal className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {demoGoals.map((goal) => {
          const percent = Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);
          return (
            <Card key={goal.id} className="p-5">
              <div className="mb-6 flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-softly-coral/25 text-softly-text">
                  <Goal size={20} />
                </span>
                <span className="rounded-full border border-green-400/30 px-3 py-1 text-xs text-green-300">{goal.status}</span>
              </div>
              <h2 className="text-xl font-bold text-softly-text">{goal.title}</h2>
              <p className="mt-2 text-sm italic text-softly-muted">Target date: {goal.targetDate}</p>
              <div className="mt-6 grid place-items-center">
                <div
                  className="grid h-36 w-36 place-items-center rounded-full"
                  style={{ background: `conic-gradient(#FFB7B2 ${percent * 3.6}deg, #EFEDF4 0deg)` }}
                >
                  <div className="grid h-28 w-28 place-items-center rounded-full bg-white text-2xl font-bold text-softly-text">
                    {formatPercent(percent)}
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-end justify-between">
                <p className="text-lg font-bold text-softly-text">{formatCurrency(goal.currentAmount)}</p>
                <p className="text-sm text-softly-muted">of {formatCurrency(goal.targetAmount)}</p>
              </div>
            </Card>
          );
        })}
      </Reveal>
    </div>
  );
}
