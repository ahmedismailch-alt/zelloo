"use client";

import { useState } from "react";
import useSWR from "swr";
import { supabase } from "../../lib/supabase";

type ReferralStats = {
  unavailable?: boolean;
  code?: string;
  link?: string;
  signedUp?: number;
  paid?: number;
  freeMonths?: number;
  maxMonths?: number;
  monthlyPriceChf?: number;
};

async function fetchStats(): Promise<ReferralStats> {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session) throw new Error("Nicht angemeldet.");

  const res = await fetch("/api/referral/stats", {
    headers: { Authorization: `Bearer ${session.access_token}` },
  });
  if (!res.ok) throw new Error("Empfehlungen konnten nicht geladen werden.");
  return res.json();
}

export function ReferralCard() {
  const { data, error } = useSWR("referral-stats", fetchStats, {
    revalidateOnFocus: false,
  });
  const [copied, setCopied] = useState(false);

  if (error || data?.unavailable) return null;

  async function handleCopy() {
    if (!data?.link) return;
    try {
      await navigator.clipboard.writeText(data.link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable; the link stays visible for manual copying.
    }
  }

  const price = data?.monthlyPriceChf ?? 39;
  const shareText = data?.link
    ? `Ich nutze Zelloo für Bestellungen in meinem Betrieb, ohne Kommission. Registriere dich über meinen Link: ${data.link}`
    : "";

  return (
    <section className="bg-white border rounded-2xl p-4 flex flex-col gap-3 mt-4">
      <h2 className="text-base font-bold">Restaurant empfehlen</h2>
      <p className="text-xs text-gray-500">
        Für jeden Betrieb, der sich über Ihren Link registriert und sein erstes
        Abo bezahlt, schenken wir Ihnen einen Monat (CHF {price}) auf Ihre
        nächste Rechnung. Bis zu {data?.maxMonths ?? 12} Gratismonate.
      </p>

      {!data ? (
        <p className="text-gray-500 text-sm">Wird geladen...</p>
      ) : (
        <>
          <div className="rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm break-all">
            {data.link}
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="flex-1 min-h-12 rounded-xl border border-gray-300 bg-white font-black text-base"
            >
              {copied ? "Kopiert!" : "Link kopieren"}
            </button>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-h-12 rounded-xl bg-orange-500 text-white font-black text-base flex items-center justify-center"
            >
              Per WhatsApp senden
            </a>
          </div>

          <dl className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl bg-gray-50 border p-3">
              <dd className="text-xl font-black">{data.signedUp ?? 0}</dd>
              <dt className="text-xs text-gray-500">Registriert</dt>
            </div>
            <div className="rounded-xl bg-gray-50 border p-3">
              <dd className="text-xl font-black">{data.paid ?? 0}</dd>
              <dt className="text-xs text-gray-500">Bezahlt</dt>
            </div>
            <div className="rounded-xl bg-gray-50 border p-3">
              <dd className="text-xl font-black">{data.freeMonths ?? 0}</dd>
              <dt className="text-xs text-gray-500">Gratismonate</dt>
            </div>
          </dl>

          <p className="text-xs text-gray-500">
            Der neue Betrieb muss sich über diesen Link registrieren, sonst
            können wir die Empfehlung nicht zuordnen.
          </p>
        </>
      )}
    </section>
  );
}
