import type { Metadata } from "next";
import { Outfit, Reenie_Beanie } from "next/font/google";
import { GrainOverlay } from "@/components/ui/grain-overlay";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });
const reenieBeanie = Reenie_Beanie({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-reenie",
});

export const metadata: Metadata = {
  title: "FinBot | AI Personal Finance Advisor",
  description: "A conversational finance coach for budgets, spending, and savings goals.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${outfit.variable} ${reenieBeanie.variable}`}>
      <body className="bg-softly-background font-sans text-softly-text antialiased">
        {children}
        <GrainOverlay />
      </body>
    </html>
  );
}
