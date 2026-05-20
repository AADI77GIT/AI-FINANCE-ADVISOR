"use client";

import { useState } from "react";
import { Save } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { categories } from "@/lib/categories";
import type { CategoryKey } from "@/types";
import { Reveal } from "@/components/ui/reveal";

export default function NewTransactionPage() {
  const [category, setCategory] = useState<CategoryKey>("food_dining");

  return (
    <div className="px-5 py-8 md:px-8 lg:px-10">
      <PageHeader eyebrow="Quick Add" title="Add Transaction" description="A focused first version of the primary action from the app flow document." />
      <Reveal>
      <Card className="mx-auto max-w-2xl p-6">
        <form className="space-y-5">
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-softly-muted">Amount</span>
            <input type="number" min="0" className="focus-ring w-full rounded-full border border-stone-200 bg-white px-5 py-4 text-3xl font-bold text-softly-text" placeholder="0" />
          </label>
          <div>
            <p className="mb-3 text-sm font-semibold text-softly-muted">Category</p>
            <div className="flex flex-wrap gap-2">
              {categories.filter((item) => item.key !== "income").map((item) => {
                const Icon = item.icon;
                const active = category === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setCategory(item.key)}
                    className={`focus-ring flex items-center gap-2 rounded-full border px-3 py-2 text-sm transition ${
                      active ? "border-softly-coral bg-softly-coral/70 text-softly-text" : "border-stone-200 bg-white text-softly-muted hover:text-softly-text"
                    }`}
                  >
                    <Icon size={15} />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-softly-muted">Date</span>
              <input type="date" defaultValue="2026-05-20" className="focus-ring w-full rounded-full border border-stone-200 bg-white px-4 py-3 text-softly-text" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-softly-muted">Note</span>
              <input className="focus-ring w-full rounded-full border border-stone-200 bg-white px-4 py-3 text-softly-text" placeholder="Merchant or note" />
            </label>
          </div>
          <Button type="button" className="w-full">
            <Save size={17} /> Save Demo Transaction
          </Button>
        </form>
      </Card>
      </Reveal>
    </div>
  );
}
