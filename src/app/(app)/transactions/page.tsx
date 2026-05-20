import Link from "next/link";
import { Plus, Search } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getCategoryMeta } from "@/lib/categories";
import { formatCurrency } from "@/lib/format";
import { demoTransactions } from "@/lib/sample-data";
import { Reveal } from "@/components/ui/reveal";

export default function TransactionsPage() {
  return (
    <div className="px-5 py-8 md:px-8 lg:px-10">
      <PageHeader
        eyebrow="Transactions"
        title="Spending Ledger"
        description="The v1 flow keeps manual entries fast, searchable, and structured for AI context."
        action={
          <Button>
            <Link href="/transactions/new" className="flex items-center gap-2">
              <Plus size={17} /> Add
            </Link>
          </Button>
        }
      />
      <Reveal>
      <Card className="p-4">
        <div className="mb-4 flex flex-wrap gap-2">
          {["All", "Expenses", "Income", "Recurring"].map((chip, index) => (
            <span key={chip} className={`rounded-full px-4 py-2 text-xs font-semibold ${index % 2 === 0 ? "bg-softly-sage" : "bg-softly-lavender"}`}>
              {chip}
            </span>
          ))}
        </div>
        <div className="mb-4 flex items-center gap-3 rounded-full border border-stone-200 bg-white px-4 py-3 shadow-soft">
          <Search size={18} className="text-softly-muted" />
          <input className="w-full bg-transparent text-sm text-softly-text outline-none placeholder:text-stone-400" placeholder="Search merchant, note, category" />
        </div>
        <div className="space-y-3">
          {demoTransactions.map((transaction) => {
            const meta = getCategoryMeta(transaction.category);
            const Icon = meta.icon;
            return (
              <div key={transaction.id} className="grid gap-3 rounded-2xl bg-white p-4 shadow-soft transition hover:scale-[1.01] hover:shadow-soft-deep md:grid-cols-[1fr_auto_auto] md:items-center">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-softly-coral/25 text-softly-text">
                    <Icon size={18} />
                  </span>
                  <div>
                    <p className="font-bold text-softly-text">{transaction.description ?? meta.label}</p>
                    <p className="text-xs text-softly-muted">{meta.label} · {transaction.date}</p>
                  </div>
                </div>
                <span className="text-sm text-softly-muted">{transaction.isRecurring ? "Recurring" : "One-time"}</span>
                <span className={`text-lg font-bold ${transaction.type === "income" ? "text-green-500" : "text-softly-coral"}`}>
                  {transaction.type === "income" ? "+" : "-"}{formatCurrency(transaction.amount)}
                </span>
              </div>
            );
          })}
        </div>
      </Card>
      </Reveal>
    </div>
  );
}
