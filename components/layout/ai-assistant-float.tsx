"use client";

import { FormEvent, useState } from "react";
import { Bot, Loader2, Send, Sparkles, X } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface ChatMessage {
  role: "assistant" | "user";
  content: string;
  source?: "openai" | "fallback";
}

const starterMessages = [
  "Kapadokya qrup turu var?",
  "Şarm tur paketləri necədir?",
  "Dubay vizası haqqında məlumat ver",
  "Bakıdan İstanbula aviabilet"
];

export function AiAssistantFloat() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Salam! Mən Trywell AI köməkçisiyəm. Tur paketləri, qrup turları, aviabilet və viza haqqında sualını yaz."
    }
  ]);

  async function sendMessage(message: string) {
    const trimmedMessage = message.trim();

    if (!trimmedMessage || isLoading) {
      return;
    }

    setInput("");
    setIsLoading(true);
    setMessages((current) => [...current, { role: "user", content: trimmedMessage }]);

    try {
      const response = await fetch("/api/ai-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmedMessage })
      });
      const data = (await response.json()) as { reply?: string; source?: "openai" | "fallback" };

      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: data.reply ?? "Hazırda cavab yarada bilmədim. Zəhmət olmasa sualı yenidən yaz.",
          source: data.source
        }
      ]);
    } catch {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: "Bağlantıda problem yarandı. Bir az sonra yenidən yoxla."
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage(input);
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {isOpen ? (
        <div className="mb-4 w-[min(380px,calc(100vw-2.5rem))] overflow-hidden rounded-[2rem] border border-white/80 bg-white shadow-[0_24px_80px_rgba(8,26,56,0.2)]">
          <div className="bg-gradient-to-br from-navy via-brand-900 to-brand-600 p-5 text-white">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold">
                  <Sparkles className="h-3.5 w-3.5" />
                  Trywell AI
                </div>
                <h2 className="mt-3 font-display text-2xl font-bold">Səyahət köməkçisi</h2>
                <p className="mt-1 text-sm text-white/75">Turlar, qrup turları, aviabilet və viza</p>
              </div>
              <button
                aria-label="AI chat pəncərəsini bağla"
                className="rounded-full bg-white/10 p-2 transition hover:bg-white/20"
                onClick={() => setIsOpen(false)}
                type="button"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="max-h-[360px] space-y-3 overflow-y-auto bg-sand p-4">
            {messages.map((message, index) => (
              <div
                className={cn(
                  "rounded-3xl px-4 py-3 text-sm leading-6",
                  message.role === "assistant"
                    ? "mr-8 bg-white text-slate-700 shadow-sm"
                    : "ml-8 bg-brand-500 text-white"
                )}
                key={`${message.role}-${index}`}
              >
                {message.content.split("\n").map((line, lineIndex) => (
                  <p key={`${line}-${lineIndex}`}>{line}</p>
                ))}
                {message.role === "assistant" && message.source ? (
                  <span className="mt-2 inline-flex rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                    {message.source === "openai" ? "OpenAI" : "Trywell data"}
                  </span>
                ) : null}
              </div>
            ))}
            {isLoading ? (
              <div className="mr-8 inline-flex items-center gap-2 rounded-3xl bg-white px-4 py-3 text-sm text-slate-500 shadow-sm">
                <Loader2 className="h-4 w-4 animate-spin" />
                Cavab hazırlanır...
              </div>
            ) : null}
          </div>

          <div className="border-t border-slate-100 bg-white p-4">
            <div className="mb-3 flex gap-2 overflow-x-auto pb-1">
              {starterMessages.map((message) => (
                <button
                  className="shrink-0 rounded-full bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700 transition hover:bg-brand-100"
                  key={message}
                  onClick={() => sendMessage(message)}
                  type="button"
                >
                  {message}
                </button>
              ))}
            </div>
            <form className="flex gap-2" onSubmit={handleSubmit}>
              <input
                className="min-w-0 flex-1 rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-brand-400 focus:bg-white"
                onChange={(event) => setInput(event.target.value)}
                placeholder="Sualını yaz..."
                value={input}
              />
              <button
                className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-500 text-white transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-60"
                disabled={isLoading}
                type="submit"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      ) : null}

      <button
        className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-brand-950"
        onClick={() => setIsOpen((current) => !current)}
        type="button"
      >
        <Bot className="h-4 w-4" />
        Trywell AI
      </button>
    </div>
  );
}
