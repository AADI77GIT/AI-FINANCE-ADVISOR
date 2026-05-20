"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Bot,
  CreditCard,
  Goal,
  Home,
  Menu,
  Plus,
  Settings,
  WalletCards,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PrismaticBackground } from "@/components/ui/prismatic-background";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: Home },
  { href: "/chat", label: "Chat", icon: Bot },
  { href: "/transactions", label: "Transactions", icon: CreditCard },
  { href: "/budget", label: "Budget", icon: WalletCards },
  { href: "/goals", label: "Goals", icon: Goal },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#1A1A1B] lg:grid lg:grid-cols-[240px_1fr]">
      <PrismaticBackground variant="app" />

      <aside className="glass-nav fixed inset-y-0 left-0 z-20 hidden border-r border-white/10 px-4 py-6 lg:block">
        <Link href="/dashboard" className="mb-8 flex items-center gap-3 px-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-softly-coral to-softly-violet">
            <span className="h-2.5 w-2.5 rounded-full bg-white" />
          </span>
          <span>
            <span className="block text-lg font-bold text-softly-text">FinBot</span>
            <span className="block text-xs text-softly-muted">Finance Advisor</span>
          </span>
        </Link>
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-md px-3 py-3 text-sm transition ${
                  isActive
                    ? "rounded-full bg-gradient-to-r from-softly-coral/90 to-softly-violet/80 text-white"
                    : "text-softly-muted hover:rounded-full hover:bg-white/10 hover:text-softly-text"
                }`}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <Button className="mt-8 w-full">
          <Link href="/transactions/new" className="flex items-center gap-2">
            <Plus size={17} />
            Add Expense
          </Link>
        </Button>
      </aside>

      <header className="glass-nav sticky top-0 z-10 flex items-center justify-between border-b border-white/10 px-4 py-3 lg:hidden">
        <Link href="/dashboard" className="flex items-center gap-2 text-xl font-bold">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-softly-coral to-softly-violet">
            <span className="h-2 w-2 rounded-full bg-white" />
          </span>
          FinBot
        </Link>
        <Menu className="text-softly-muted" size={22} />
      </header>

      <main className="relative z-0 pb-24 lg:col-start-2 lg:pb-0">{children}</main>

      <nav className="glass-nav fixed bottom-0 left-0 right-0 z-30 grid grid-cols-5 border-t border-white/10 px-2 py-2 lg:hidden">
        {navItems.slice(0, 5).map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-1 rounded-md px-2 py-2 text-[11px] ${
                isActive
                  ? "bg-gradient-to-r from-softly-coral/80 to-softly-violet/70 text-white"
                  : "text-softly-muted"
              }`}
            >
              <Icon size={19} />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
