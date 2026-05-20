import Link from "next/link";
import { ArrowRight, Bot, ShieldCheck, Sparkles, WalletCards } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PrismaticBurst } from "@/components/ui/prismatic-burst";
import { Reveal } from "@/components/ui/reveal";

const features = [
  {
    icon: Bot,
    title: "Data-backed chat",
    text: "Ask where your money is going and get answers grounded in spending history.",
  },
  {
    icon: WalletCards,
    title: "Budget control",
    text: "Track category limits, warning zones, and monthly cashflow in one place.",
  },
  {
    icon: ShieldCheck,
    title: "Privacy-first path",
    text: "Built for Firebase rules, user-owned data, and secure server-side AI calls.",
  },
];

export default function LandingPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#1A1A1B] px-5 py-6 md:px-10">
      <div className="absolute inset-0 z-0">
        <PrismaticBurst
          animationType="rotate3d"
          intensity={1.8}
          speed={0.4}
          distort={1.2}
          paused={false}
          offset={{ x: 0, y: 0 }}
          hoverDampness={0.25}
          rayCount={32}
          mixBlendMode="lighten"
          colors={['#ff007a', '#4d3dff', '#ffffff', '#00d2ff']}
        />
      </div>

      <nav className="glass-nav fixed left-1/2 top-5 z-40 flex w-[min(920px,calc(100%-2rem))] -translate-x-1/2 items-center justify-between rounded-full px-5 py-3 shadow-soft">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold text-softly-text">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-softly-coral to-softly-violet">
            <span className="h-2 w-2 rounded-full bg-white" />
          </span>
          FinBot
        </Link>
        <Button variant="secondary">
          <Link href="/dashboard" className="flex items-center gap-2">
            Open App <ArrowRight size={16} />
          </Link>
        </Button>
      </nav>

      <section className="relative z-10 mx-auto grid min-h-screen max-w-7xl items-center gap-10 py-28 lg:grid-cols-[1.05fr_.95fr]">
        <Reveal className="text-center lg:text-left">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/70 shadow-soft backdrop-blur-md">
            <Sparkles size={14} className="text-softly-cyan" />
            AI Personal Finance Advisor
          </p>
          <h1 className="text-6xl font-medium leading-[0.95] tracking-tight text-white md:text-8xl">
            Know your money.{" "}
            <span className="bg-gradient-to-r from-softly-coral via-softly-violet to-softly-cyan bg-clip-text font-reenie text-[1.25em] font-normal text-transparent">
              smarter.
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-softly-muted lg:mx-0">
            A premium finance workspace with manual spending entry, category budgets, savings goals, analytics, and a
            conversational advisor powered by real data.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <Button>
              <Link href="/dashboard" className="flex items-center gap-2">
                Get Started Free <ArrowRight size={17} />
              </Link>
            </Button>
            <Button variant="ghost">
              <Link href="/chat">Ask FinBot</Link>
            </Button>
          </div>
        </Reveal>

        <Reveal className="space-y-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card key={feature.title} className="rounded-3xl p-5">
                <div className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-softly-coral/30 to-softly-violet/30 text-softly-text">
                    <Icon size={20} />
                  </span>
                  <div>
                    <h2 className="font-semibold text-softly-text">{feature.title}</h2>
                    <p className="mt-2 text-sm leading-6 text-softly-muted">{feature.text}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </Reveal>
      </section>
    </main>
  );
}
