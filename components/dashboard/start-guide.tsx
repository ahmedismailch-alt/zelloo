"use client";

import Link from "next/link";
import { useState } from "react";
import { supabase } from "../../lib/supabase";

type Props = {
  restaurantId: number | string;
  menuItemsCount: number;
  realOrdersCount: number;
  onTestOrderSent: () => void;
};

export function StartGuide({
  restaurantId,
  menuItemsCount,
  realOrdersCount,
  onTestOrderSent,
}: Props) {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (realOrdersCount > 0) return null;

  const orderLink = `${window.location.origin}/r/${encodeURIComponent(String(restaurantId))}`;

  async function sendTestOrder() {
    setSending(true);
    setError(null);
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      const response = await fetch("/api/orders/test", {
        method: "POST",
        headers: { Authorization: `Bearer ${session?.access_token ?? ""}` },
      });
      const result = (await response.json().catch(() => null)) as {
        error?: string;
      } | null;
      if (!response.ok) {
        setError(result?.error || "Testbestellung konnte nicht gesendet werden.");
        return;
      }
      setSent(true);
      onTestOrderSent();
    } catch {
      setError("Testbestellung konnte nicht gesendet werden.");
    } finally {
      setSending(false);
    }
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(orderLink);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  if (menuItemsCount === 0) {
    return (
      <section className="mb-6 rounded-2xl bg-black p-5 text-white">
        <p className="text-xs font-bold uppercase tracking-wide text-orange-400">
          Schritt 1 von 3
        </p>
        <h2 className="mt-1 text-xl font-black text-balance">
          Menü in 1 Minute: Foto hochladen
        </h2>
        <p className="mt-2 text-sm text-gray-300 text-pretty">
          Fotografieren Sie Ihre Speisekarte. Die KI liest Gerichte und Preise
          für Sie aus. Sie prüfen nur noch kurz.
        </p>
        <Link
          href="/menu"
          className="mt-4 flex min-h-12 items-center justify-center rounded-xl bg-orange-500 px-4 text-base font-black text-white"
        >
          Speisekarte erstellen
        </Link>
      </section>
    );
  }

  return (
    <section className="mb-6 rounded-2xl bg-black p-5 text-white">
      <p className="text-xs font-bold uppercase tracking-wide text-orange-400">
        Schritt 2 von 3
      </p>
      <h2 className="mt-1 text-xl font-black text-balance">
        Probieren Sie Ihre erste Bestellung aus
      </h2>
      <p className="mt-2 text-sm text-gray-300 text-pretty">
        Senden Sie sich eine Testbestellung. Sie hören die Glocke, sehen die
        Bestellung hier und können sie bearbeiten. Die Testbestellung zählt
        nicht in Ihren Zahlen.
      </p>

      <button
        type="button"
        onClick={() => void sendTestOrder()}
        disabled={sending}
        className="mt-4 flex min-h-12 w-full items-center justify-center rounded-xl bg-orange-500 px-4 text-base font-black text-white disabled:opacity-60"
      >
        {sending ? "Wird gesendet..." : sent ? "Nochmal senden" : "Testbestellung senden"}
      </button>

      {error && (
        <p role="alert" className="mt-2 text-sm font-semibold text-red-300">
          {error}
        </p>
      )}

      {sent && (
        <div className="mt-4 rounded-xl bg-white/10 p-3 text-sm text-pretty">
          <p className="font-bold">Bestellung unterwegs.</p>
          <p className="mt-1 text-gray-300">
            Tipp: Fügen Sie Zelloo zum Home-Bildschirm hinzu, damit Sie keine
            Bestellung verpassen. iPhone: Teilen, dann &quot;Zum
            Home-Bildschirm&quot;. Android: Menü, dann &quot;App
            installieren&quot;.
          </p>
        </div>
      )}

      <div className="mt-5 border-t border-white/15 pt-4">
        <p className="text-xs font-bold uppercase tracking-wide text-gray-400">
          Schritt 3 von 3 · Gäste bestellen lassen
        </p>
        <p className="mt-1 break-all text-sm font-semibold">{orderLink}</p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => void copyLink()}
            className="min-h-11 rounded-xl border border-white/30 px-3 text-sm font-bold"
          >
            {copied ? "Kopiert" : "Link kopieren"}
          </button>
          <Link
            href="/dashboard/tables"
            className="flex min-h-11 items-center justify-center rounded-xl border border-white/30 px-3 text-sm font-bold"
          >
            QR-Codes
          </Link>
        </div>
      </div>
    </section>
  );
}
