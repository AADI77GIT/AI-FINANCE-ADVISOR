import { NextResponse } from "next/server";
import { demoTransactions } from "@/lib/sample-data";

export function GET() {
  return NextResponse.json({ transactions: demoTransactions });
}

export async function POST(request: Request) {
  const body = await request.json();
  return NextResponse.json({ transaction: { id: crypto.randomUUID(), ...body }, mode: "demo" }, { status: 201 });
}
