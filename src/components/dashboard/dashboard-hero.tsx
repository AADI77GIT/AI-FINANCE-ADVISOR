"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PrismaticBurst } from "@/components/ui/prismatic-burst";
import { PRISMATIC_PALETTE } from "@/lib/prismatic-theme";

export function DashboardHero() {
  return (
    <section className="prismatic-hero-panel relative mb-8 min-h-[220px] overflow-hidden p-6 md:p-8">
      <div className="absolute inset-0 z-0">
        <PrismaticBurst
          animationType="rotate3d"
          intensity={1.8}
          speed={0.4}
          distort={1.2}
          rayCount={32}
          mixBlendMode="lighten"
          colors={[...PRISMATIC_PALETTE]}
        />
      </div>
      <div className="absolute inset-0 z-[1] bg-[#1A1A1B]/35" />
      <div className="relative z-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-softly-cyan">Dashboard</p>
          <h1 className="max-w-3xl text-4xl font-medium tracking-tight text-white md:text-6xl">
            Your Money Command Center
          </h1>
          <p className="mt-3 max-w-2xl text-[15px] leading-6 text-white/60">
            A live overview of this month&apos;s spend, category pressure, and the next action FinBot recommends.
          </p>
        </div>
        <Button>
          <Link href="/transactions/new" className="flex items-center gap-2">
            Add Transaction
          </Link>
        </Button>
      </div>
    </section>
  );
}
