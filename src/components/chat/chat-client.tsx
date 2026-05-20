"use client";

import { FormEvent, useMemo, useState } from "react";
import { Bot, Send, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { demoFinancialContext } from "@/lib/sample-data";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const suggestedPrompts = [
  "Where am I overspending?",
  "Can I afford a Europe trip?",
  "How do I cut subscriptions?",
  "What should my dining budget be?",
];

export function ChatClient() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hi, I’m FinBot. I can read the demo budget and transactions, then give specific money advice. Ask me where the pressure is this month.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const canSend = useMemo(() => input.trim().length > 0 && !isLoading, [input, isLoading]);

  async function send(text: string) {
    const prompt = text.trim();
    if (!prompt) return;

    setMessages((current) => [...current, { role: "user", content: prompt }]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, { role: "user", content: prompt }],
          financialContext: demoFinancialContext,
        }),
      });
      const data = (await response.json()) as { reply?: string };
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: data.reply ?? "I could not generate a response yet. Check your API setup and try again.",
        },
      ]);
    } catch {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: "The chat route is not reachable right now. Start the dev server and try again.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (canSend) void send(input);
  }

  return (
    <Card className="flex min-h-[72vh] flex-col overflow-hidden">
      <div className="flex-1 space-y-4 overflow-y-auto p-4 md:p-6">
        {messages.map((message, index) => {
          const isUser = message.role === "user";
          const Icon = isUser ? UserRound : Bot;
          return (
            <div key={`${message.role}-${index}`} className={`flex gap-3 ${isUser ? "justify-end" : "justify-start"}`}>
              {!isUser ? (
                <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-softly-coral/25 text-softly-text">
                  <Icon size={17} />
                </span>
              ) : null}
              <div
                className={`max-w-[780px] rounded-3xl px-5 py-3 text-sm leading-6 ${
                  isUser
                    ? "bg-gradient-to-r from-softly-coral to-softly-violet text-white"
                    : "border border-white/10 bg-white/5 text-softly-text shadow-soft"
                }`}
              >
                {message.content}
              </div>
            </div>
          );
        })}
        {isLoading ? <p className="text-sm text-softly-muted">FinBot is thinking...</p> : null}
      </div>

      <div className="border-t border-white/10 p-4">
        {messages.length === 1 ? (
          <div className="mb-3 flex gap-2 overflow-x-auto pb-1">
            {suggestedPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => void send(prompt)}
                className="focus-ring shrink-0 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-softly-muted transition hover:border-softly-coral/50 hover:bg-softly-coral/20 hover:text-white"
              >
                {prompt}
              </button>
            ))}
          </div>
        ) : null}
        <form onSubmit={onSubmit} className="flex gap-3">
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            className="focus-ring min-h-11 flex-1 rounded-full border border-white/10 bg-white/5 px-4 text-sm text-softly-text placeholder:text-white/35"
            placeholder="Ask FinBot about your spending..."
          />
          <Button type="submit" disabled={!canSend} className="px-4">
            <Send size={17} />
            <span className="sr-only">Send</span>
          </Button>
        </form>
      </div>
    </Card>
  );
}
