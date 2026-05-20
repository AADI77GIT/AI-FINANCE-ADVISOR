import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

export function KpiCard({
  label,
  value,
  helper,
  icon: Icon,
}: {
  label: string;
  value: string;
  helper: string;
  icon: LucideIcon;
}) {
  return (
    <Card className="p-5">
      <div className="mb-5 flex items-center justify-between">
        <p className="text-sm font-medium text-softly-muted">{label}</p>
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-softly-coral/25 text-softly-text">
          <Icon size={18} />
        </span>
      </div>
      <p className="font-sans text-3xl font-bold tracking-tight text-softly-text">{value}</p>
      <p className="mt-2 text-xs text-softly-muted">{helper}</p>
    </Card>
  );
}
