import { NextResponse } from "next/server";
import { buildFinancialSummary } from "@/lib/finance";
import { demoFinancialContext } from "@/lib/sample-data";

export function GET() {
  return NextResponse.json(buildFinancialSummary(demoFinancialContext));
}
