import { NextResponse } from "next/server";
import { buildFallbackAdvice, buildFinanceSystemPrompt } from "@/lib/openai/prompt-builder";
import { demoFinancialContext } from "@/lib/sample-data";
import type { FinancialContext } from "@/types";

type ChatMessage = {
  role: "user" | "assistant" | "system";
  content: string;
};

type ChatRequest = {
  messages?: ChatMessage[];
  financialContext?: FinancialContext;
};

export async function POST(request: Request) {
  const body = (await request.json()) as ChatRequest;
  const messages = body.messages ?? [];
  const financialContext = body.financialContext ?? demoFinancialContext;
  const latestQuestion = [...messages].reverse().find((message) => message.role === "user")?.content ?? "Where am I overspending?";

  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json({ reply: buildFallbackAdvice(latestQuestion, financialContext), mode: "fallback" });
  }

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL ?? "gpt-4o",
      temperature: 0.4,
      max_tokens: 600,
      messages: [
        { role: "system", content: buildFinanceSystemPrompt(financialContext) },
        ...messages.slice(-10).map((message) => ({ role: message.role, content: message.content })),
      ],
    }),
  });

  if (!response.ok) {
    return NextResponse.json(
      { reply: buildFallbackAdvice(latestQuestion, financialContext), mode: "fallback", error: "OpenAI request failed" },
      { status: 200 },
    );
  }

  const data = (await response.json()) as { choices?: { message?: { content?: string } }[] };
  return NextResponse.json({ reply: data.choices?.[0]?.message?.content ?? buildFallbackAdvice(latestQuestion, financialContext), mode: "openai" });
}
