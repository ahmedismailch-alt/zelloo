"use client";

import { useState } from "react";
import type { OrderStrings } from "@/lib/order-i18n";

const SENT_LOCK_MS = 60 * 1000;

type Props = {
  restaurantId: string;
  table: string;
  t: OrderStrings;
};

export function WaiterCallButton({ restaurantId, table, t }: Props) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  async function callWaiter() {
    if (status === "sending" || status === "sent") return;
    setStatus("sending");

    try {
      const response = await fetch("/api/waiter-call", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ restaurantId, table }),
      });
      if (!response.ok) throw new Error("Waiter call failed");

      setStatus("sent");
      window.setTimeout(() => setStatus("idle"), SENT_LOCK_MS);
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  }

  return (
    <div className="mt-3 flex flex-col items-start gap-2">
      <button
        type="button"
        onClick={() => void callWaiter()}
        disabled={status === "sending" || status === "sent"}
        className="min-h-11 rounded-full border border-orange-500 px-5 text-sm font-black text-orange-500 disabled:opacity-50"
      >
        {t.waiterCallButton}
      </button>
      {status === "sent" && (
        <p role="status" className="text-sm font-semibold text-orange-400">
          {t.waiterCallSent}
        </p>
      )}
      {status === "error" && (
        <p role="alert" className="text-sm font-semibold text-red-400">
          {t.waiterCallError}
        </p>
      )}
    </div>
  );
}
