"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { HELP_LINKS, type HelpLink } from "@/lib/help-knowledge";

type Message = {
  role: "user" | "assistant";
  content: string;
  known?: boolean;
  link?: HelpLink;
  reported?: "sending" | "sent" | "error";
};

const STARTER_QUESTIONS = [
  "Wie lade ich meine Speisekarte hoch?",
  "Wie erstelle ich QR-Codes für die Tische?",
  "Ich bekomme keine Bestellungen.",
];

async function getToken() {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  return session?.access_token ?? null;
}

function SparkIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
      <path
        d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.5A8 8 0 1 1 21 12Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M9.5 10.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 16.5v.01" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function HelpAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [limitReached, setLimitReached] = useState(false);
  const [failedQuestion, setFailedQuestion] = useState<string | null>(null);
  const [failedReport, setFailedReport] = useState<"sending" | "sent" | "error" | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages, loading, open]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  async function send(text: string) {
    const question = text.trim();
    if (!question || loading) return;

    const next: Message[] = [...messages, { role: "user", content: question }];
    setMessages(next);
    setInput("");
    setError(null);
    setFailedQuestion(null);
    setFailedReport(null);
    setLoading(true);

    try {
      const token = await getToken();
      if (!token) {
        setError("Bitte melden Sie sich erneut an.");
        return;
      }

      const res = await fetch("/api/help-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          messages: next.map(({ role, content }) => ({ role, content })),
        }),
      });
      const data = await res.json().catch(() => null);

      if (res.status === 429) {
        setLimitReached(true);
        setError(data?.error ?? "Tageslimit erreicht.");
        return;
      }
      if (!res.ok || !data?.answer) {
        setError(data?.error ?? "Der Hilfe-Assistent ist gerade nicht erreichbar.");
        if (data?.unavailable || res.status >= 500) setFailedQuestion(question);
        return;
      }

      setMessages((current) => [
        ...current,
        { role: "assistant", content: data.answer, known: data.known !== false, link: data.link },
      ]);
    } catch {
      setError("Der Hilfe-Assistent ist gerade nicht erreichbar.");
      setFailedQuestion(question);
    } finally {
      setLoading(false);
    }
  }

  async function reportFailedQuestion() {
    if (!failedQuestion) return;
    setFailedReport("sending");
    try {
      const token = await getToken();
      if (!token) throw new Error("no session");
      const res = await fetch("/api/restaurant-messages", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ report: `[Hilfe-Assistent] ${failedQuestion}` }),
      });
      if (!res.ok) throw new Error("report failed");
      setFailedReport("sent");
    } catch {
      setFailedReport("error");
    }
  }

  async function reportToZelloo(index: number) {
    const question = [...messages.slice(0, index)].reverse().find((m) => m.role === "user");
    if (!question) return;

    setMessages((current) =>
      current.map((m, i) => (i === index ? { ...m, reported: "sending" } : m))
    );

    try {
      const token = await getToken();
      if (!token) throw new Error("no session");
      const res = await fetch("/api/restaurant-messages", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ report: `[Hilfe-Assistent] ${question.content}` }),
      });
      if (!res.ok) throw new Error("report failed");
      setMessages((current) =>
        current.map((m, i) => (i === index ? { ...m, reported: "sent" } : m))
      );
    } catch {
      setMessages((current) =>
        current.map((m, i) => (i === index ? { ...m, reported: "error" } : m))
      );
    }
  }

  return (
    <div className="print:hidden">
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Zelloo Hilfe-Assistent öffnen"
          className="fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] right-4 z-50 flex min-h-12 items-center gap-2 rounded-full bg-orange-600 px-4 text-sm font-bold text-white shadow-lg active:bg-orange-700 md:bottom-6 md:right-6"
        >
          <SparkIcon />
          Hilfe
        </button>
      )}

      {open && (
        <div
          role="dialog"
          aria-label="Zelloo Hilfe-Assistent"
          className="fixed inset-x-0 bottom-0 top-10 z-[60] flex flex-col overflow-hidden rounded-t-2xl border border-black/10 bg-white shadow-2xl md:inset-x-auto md:bottom-6 md:right-6 md:top-auto md:h-[36rem] md:max-h-[calc(100dvh-3rem)] md:w-[24rem] md:rounded-2xl"
        >
          <div className="flex items-center justify-between gap-3 border-b border-black/10 px-4 py-3">
            <div className="min-w-0">
              <p className="truncate text-base font-bold text-black">Zelloo Hilfe-Assistent</p>
              <p className="text-xs text-gray-500">Fragen zu Ihrem Zelloo-Konto</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Schliessen"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-gray-600 active:bg-gray-100"
            >
              <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-4" aria-live="polite">
            {messages.length === 0 && (
              <div className="flex flex-col gap-3">
                <p className="text-sm leading-relaxed text-gray-700">
                  Hallo! Ich erkläre Ihnen, wie Zelloo funktioniert. Fragen Sie in Ihrer Sprache, zum Beispiel:
                </p>
                <div className="flex flex-col gap-2">
                  {STARTER_QUESTIONS.map((question) => (
                    <button
                      key={question}
                      type="button"
                      onClick={() => void send(question)}
                      className="min-h-11 rounded-xl border border-orange-200 bg-orange-50 px-3 py-2 text-left text-sm font-semibold text-orange-800 active:bg-orange-100"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-col gap-3">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex flex-col gap-2 ${message.role === "user" ? "items-end" : "items-start"}`}
                >
                  <div
                    dir="auto"
                    className={`max-w-[90%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-[15px] leading-relaxed ${
                      message.role === "user"
                        ? "bg-orange-600 text-white"
                        : "bg-gray-100 text-black"
                    }`}
                  >
                    {message.content}
                  </div>

                  {message.role === "assistant" && message.link && message.link !== "none" && (
                    <Link
                      href={message.link}
                      onClick={() => setOpen(false)}
                      className="flex min-h-11 items-center rounded-xl border border-black/10 px-3 text-sm font-semibold text-orange-700 active:bg-gray-50"
                    >
                      Öffnen: {HELP_LINKS[message.link]}
                    </Link>
                  )}

                  {message.role === "assistant" && message.known === false && (
                    <div className="flex flex-col items-start gap-1">
                      {message.reported === "sent" ? (
                        <p className="text-sm font-semibold text-green-700">
                          Gesendet. Das Zelloo-Team meldet sich bei Ihnen.
                        </p>
                      ) : (
                        <button
                          type="button"
                          disabled={message.reported === "sending"}
                          onClick={() => void reportToZelloo(index)}
                          className="min-h-11 rounded-xl bg-black px-4 text-sm font-bold text-white active:bg-gray-800 disabled:opacity-60"
                        >
                          {message.reported === "sending" ? "Wird gesendet..." : "An Zelloo melden"}
                        </button>
                      )}
                      {message.reported === "error" && (
                        <p className="text-sm text-red-700">
                          Senden fehlgeschlagen. Bitte versuchen Sie es erneut.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              ))}

              {loading && (
                <div className="self-start rounded-2xl bg-gray-100 px-3.5 py-2.5 text-sm text-gray-600">
                  Wird geschrieben...
                </div>
              )}
              {error && (
                <div className="flex flex-col items-start gap-2">
                  <p role="alert" className="text-sm font-semibold text-red-700">
                    {error}
                  </p>
                  {failedQuestion && (
                    <>
                      {failedReport === "sent" ? (
                        <p className="text-sm font-semibold text-green-700">
                          Gesendet. Das Zelloo-Team meldet sich bei Ihnen.
                        </p>
                      ) : (
                        <button
                          type="button"
                          disabled={failedReport === "sending"}
                          onClick={() => void reportFailedQuestion()}
                          className="min-h-11 rounded-xl bg-black px-4 text-sm font-bold text-white active:bg-gray-800 disabled:opacity-60"
                        >
                          {failedReport === "sending" ? "Wird gesendet..." : "An Zelloo melden"}
                        </button>
                      )}
                      {failedReport === "error" && (
                        <p className="text-sm text-red-700">
                          Senden fehlgeschlagen. Bitte versuchen Sie es erneut.
                        </p>
                      )}
                    </>
                  )}
                </div>
              )}
              <div ref={endRef} />
            </div>
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              void send(input);
            }}
            className="flex items-end gap-2 border-t border-black/10 bg-white p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]"
          >
            <label htmlFor="help-assistant-input" className="sr-only">
              Ihre Frage
            </label>
            <textarea
              id="help-assistant-input"
              dir="auto"
              rows={1}
              value={input}
              maxLength={1000}
              disabled={limitReached}
              placeholder="Ihre Frage..."
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  if (event.nativeEvent.isComposing || event.keyCode === 229) return;
                  event.preventDefault();
                  void send(input);
                }
              }}
              className="max-h-32 min-h-11 flex-1 resize-none rounded-xl border border-black/15 bg-white px-3 py-2.5 text-base text-black placeholder:text-gray-400 focus:border-orange-500 focus:outline-none disabled:bg-gray-100"
            />
            <button
              type="submit"
              disabled={loading || limitReached || !input.trim()}
              className="min-h-11 shrink-0 rounded-xl bg-orange-600 px-4 text-sm font-bold text-white active:bg-orange-700 disabled:opacity-50"
            >
              Senden
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
