"use client";

import { useState, type ReactNode } from "react";
import type { OrderLang } from "@/lib/order-i18n";
import {
  BILL_METHODS,
  MAX_FEEDBACK_COMMENT,
  SERVICE_REASONS,
  TABLE_ACTION_STRINGS,
  type CallKind,
  type TableActionSettings,
} from "@/lib/table-actions";

const SENT_LOCK_MS = 60 * 1000;

type Panel = "service" | "bill" | "feedback" | null;
type Status = "idle" | "sending" | "sent" | "error";

type Props = {
  restaurantId: string;
  table: string;
  lang: OrderLang;
  actions: TableActionSettings;
  googleReviewUrl: string | null;
  googleLabel: string;
};

function BellIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </svg>
  );
}

function ReceiptIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 2v20l3-2 2 2 3-2 3 2 2-2 3 2V2l-3 2-2-2-3 2-3-2-2 2z" />
      <path d="M8 9h8M8 13h8" />
    </svg>
  );
}

function SmileIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M8 14s1.5 2 4 2 4-2 4-2" />
      <path d="M9 9h.01M15 9h.01" />
    </svg>
  );
}

export function TableActions({
  restaurantId,
  table,
  lang,
  actions,
  googleReviewUrl,
  googleLabel,
}: Props) {
  const s = TABLE_ACTION_STRINGS[lang];
  const [panel, setPanel] = useState<Panel>(null);
  const [status, setStatus] = useState<Record<CallKind | "feedback", Status>>({
    service: "idle",
    bill: "idle",
    feedback: "idle",
  });
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [ratingMissing, setRatingMissing] = useState(false);

  function setKindStatus(kind: CallKind | "feedback", value: Status) {
    setStatus((current) => ({ ...current, [kind]: value }));
  }

  async function sendCall(kind: CallKind, detail: string) {
    if (status[kind] === "sending" || status[kind] === "sent") return;
    setKindStatus(kind, "sending");
    try {
      const response = await fetch("/api/waiter-call", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ restaurantId, table, kind, detail }),
      });
      if (!response.ok) throw new Error("Call failed");
      setKindStatus(kind, "sent");
      window.setTimeout(() => setKindStatus(kind, "idle"), SENT_LOCK_MS);
    } catch (error) {
      console.error(error);
      setKindStatus(kind, "error");
    }
  }

  async function sendFeedback() {
    if (status.feedback === "sending" || status.feedback === "sent") return;
    if (rating < 1) {
      setRatingMissing(true);
      return;
    }
    setKindStatus("feedback", "sending");
    try {
      const response = await fetch("/api/table-feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ restaurantId, table, rating, comment }),
      });
      if (!response.ok) throw new Error("Feedback failed");
      setKindStatus("feedback", "sent");
    } catch (error) {
      console.error(error);
      setKindStatus("feedback", "error");
    }
  }

  function toggle(next: Exclude<Panel, null>) {
    setPanel((current) => (current === next ? null : next));
  }

  const buttons: { id: Exclude<Panel, null>; label: string; icon: ReactNode; on: boolean }[] = [
    { id: "service", label: s.service, icon: <BellIcon />, on: actions.service },
    { id: "bill", label: s.bill, icon: <ReceiptIcon />, on: actions.bill },
    { id: "feedback", label: s.feedback, icon: <SmileIcon />, on: actions.feedback },
  ];
  const visible = buttons.filter((button) => button.on);
  if (visible.length === 0) return null;

  return (
    <section
      aria-labelledby="table-actions-title"
      className="rounded-2xl border border-gray-200 bg-white p-4 text-black"
    >
      <h2 id="table-actions-title" className="text-sm font-black text-gray-500">
        {s.heading}
      </h2>

      <div
        className="mt-3 grid gap-2"
        style={{ gridTemplateColumns: `repeat(${visible.length}, minmax(0, 1fr))` }}
      >
        {visible.map((button) => {
          const active = panel === button.id;
          const done = status[button.id] === "sent";
          return (
            <button
              key={button.id}
              type="button"
              onClick={() => toggle(button.id)}
              aria-expanded={active}
              aria-controls={`table-panel-${button.id}`}
              className={`flex min-h-20 flex-col items-center justify-center gap-1.5 rounded-xl px-1.5 py-2 text-center text-sm font-black leading-tight transition-colors ${
                active
                  ? "bg-orange-500 text-white"
                  : done
                    ? "border border-green-600 bg-green-50 text-green-800"
                    : "border border-orange-500 bg-white text-orange-600"
              }`}
            >
              {button.icon}
              <span className="text-balance">{button.label}</span>
            </button>
          );
        })}
      </div>

      {panel === "service" && actions.service && (
        <div id="table-panel-service" className="mt-4">
          <p className="text-base font-black">{s.serviceTitle}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {SERVICE_REASONS.map((reason) => (
              <button
                key={reason}
                type="button"
                onClick={() => void sendCall("service", reason)}
                disabled={status.service === "sending" || status.service === "sent"}
                className="min-h-11 rounded-full border border-orange-500 px-5 text-sm font-black text-orange-600 disabled:opacity-50"
              >
                {s.reasons[reason]}
              </button>
            ))}
          </div>
          <CallStatus status={status.service} sent={s.sentCall} error={s.error} />
        </div>
      )}

      {panel === "bill" && actions.bill && (
        <div id="table-panel-bill" className="mt-4">
          <p className="text-base font-black">{s.billTitle}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {BILL_METHODS.map((method) => (
              <button
                key={method}
                type="button"
                onClick={() => void sendCall("bill", method)}
                disabled={status.bill === "sending" || status.bill === "sent"}
                className="min-h-11 rounded-full border border-orange-500 px-5 text-sm font-black text-orange-600 disabled:opacity-50"
              >
                {s.methods[method]}
              </button>
            ))}
          </div>
          <CallStatus status={status.bill} sent={s.sentCall} error={s.error} />
        </div>
      )}

      {panel === "feedback" && actions.feedback && (
        <div id="table-panel-feedback" className="mt-4">
          {status.feedback === "sent" ? (
            <div className="flex flex-col items-start gap-3">
              <p role="status" className="text-base font-black text-green-800">
                {s.sentFeedback}
              </p>
              {googleReviewUrl && (
                <a
                  href={googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center rounded-full border border-orange-500 px-5 text-sm font-black text-orange-600"
                >
                  {googleLabel}
                </a>
              )}
            </div>
          ) : (
            <>
              <p className="text-base font-black">{s.feedbackTitle}</p>
              <div className="mt-3 flex gap-1" role="radiogroup" aria-label={s.feedbackTitle}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    role="radio"
                    aria-checked={rating === star}
                    aria-label={s.star(star)}
                    onClick={() => {
                      setRating(star);
                      setRatingMissing(false);
                    }}
                    className="flex size-11 items-center justify-center"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className={`size-9 ${star <= rating ? "fill-orange-500" : "fill-gray-200"}`}
                      aria-hidden="true"
                    >
                      <path d="M12 2.5l2.9 6.17 6.6.68-4.95 4.6 1.3 6.55L12 17.3l-5.85 3.2 1.3-6.55-4.95-4.6 6.6-.68L12 2.5z" />
                    </svg>
                  </button>
                ))}
              </div>
              <label className="mt-3 flex flex-col gap-1.5">
                <span className="text-sm font-semibold text-gray-700">{s.commentLabel}</span>
                <textarea
                  value={comment}
                  onChange={(event) => setComment(event.target.value.slice(0, MAX_FEEDBACK_COMMENT))}
                  placeholder={s.commentPlaceholder}
                  rows={3}
                  maxLength={MAX_FEEDBACK_COMMENT}
                  dir="auto"
                  className="rounded-xl border border-gray-300 bg-white px-4 py-3 text-base text-black"
                />
              </label>
              {ratingMissing && (
                <p role="alert" className="mt-2 text-sm font-semibold text-red-700">
                  {s.pickRating}
                </p>
              )}
              <button
                type="button"
                onClick={() => void sendFeedback()}
                disabled={status.feedback === "sending"}
                className="mt-3 min-h-12 w-full rounded-xl bg-orange-500 text-base font-black text-white disabled:opacity-60"
              >
                {status.feedback === "sending" ? s.sending : s.send}
              </button>
              {status.feedback === "error" && (
                <p role="alert" className="mt-2 text-sm font-semibold text-red-700">
                  {s.error}
                </p>
              )}
            </>
          )}
        </div>
      )}
    </section>
  );
}

function CallStatus({
  status,
  sent,
  error,
}: {
  status: Status;
  sent: string;
  error: string;
}) {
  if (status === "sent") {
    return (
      <p role="status" className="mt-3 text-sm font-semibold text-green-800">
        {sent}
      </p>
    );
  }
  if (status === "error") {
    return (
      <p role="alert" className="mt-3 text-sm font-semibold text-red-700">
        {error}
      </p>
    );
  }
  return null;
}
