"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

type Candidate = {
  id: number | string;
  name: string;
  recipient: string;
  lang: string;
  step: string;
};

type Overview = {
  enabled: boolean;
  count?: number;
  candidates?: Candidate[];
  setupRequired?: boolean;
  sql?: string;
};

const STEPS = ["menu", "qr", "hours", "location"] as const;
const LANGS = ["de", "fr", "it", "en", "ar", "tr"] as const;

async function authHeaders(): Promise<Record<string, string>> {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export function SetupRemindersPanel() {
  const [overview, setOverview] = useState<Overview | null>(null);
  const [step, setStep] = useState<(typeof STEPS)[number]>("menu");
  const [lang, setLang] = useState<(typeof LANGS)[number]>("de");
  const [previewHtml, setPreviewHtml] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    let cancelled = false;
    async function load() {
      const response = await fetch("/api/admin/setup-reminders", {
        headers: await authHeaders(),
      });
      const body = await response.json();
      if (!cancelled && response.ok) setOverview(body);
    }
    void load().catch(console.error);
    return () => {
      cancelled = true;
    };
  }, []);

  async function post(send: boolean) {
    setStatus("");
    const response = await fetch("/api/admin/setup-reminders", {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(await authHeaders()) },
      body: JSON.stringify({ step, lang, send }),
    });
    const body = await response.json();
    if (!response.ok) {
      setStatus(body?.error || "Fehler");
      return;
    }
    if (send) setStatus(`Test gesendet an ${body.to}`);
    else setPreviewHtml(body.html);
  }

  return (
    <section
      aria-labelledby="setup-reminders-heading"
      className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 mb-6"
    >
      <h2 id="setup-reminders-heading" className="text-base font-black text-white">
        Setup-Erinnerungen
      </h2>
      <p className="text-xs text-zinc-400 mt-1">
        Status:{" "}
        <strong className={overview?.enabled ? "text-green-400" : "text-zinc-200"}>
          {overview?.enabled ? "aktiv" : "ausgeschaltet"}
        </strong>
        {overview?.count !== undefined && (
          <> · {overview.count} Restaurant(s) würden jetzt eine E-Mail bekommen</>
        )}
      </p>

      {overview?.setupRequired && (
        <p className="text-xs text-amber-400 mt-2">
          Spalten fehlen noch. Bitte zuerst das SQL in Supabase ausführen.
        </p>
      )}

      {overview?.candidates && overview.candidates.length > 0 && (
        <ul className="mt-3 flex flex-col gap-1.5">
          {overview.candidates.map((c) => (
            <li
              key={c.id}
              className="text-xs text-zinc-300 bg-zinc-800 rounded-lg px-3 py-2 break-all"
            >
              <span className="font-semibold text-white">{c.name || "Ohne Namen"}</span> ·{" "}
              {c.recipient} · {c.lang} · Schritt: {c.step}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        <label className="sr-only" htmlFor="reminder-step">
          Schritt
        </label>
        <select
          id="reminder-step"
          value={step}
          onChange={(e) => setStep(e.target.value as (typeof STEPS)[number])}
          className="bg-zinc-800 text-white text-base rounded-lg px-3 py-2 min-h-11"
        >
          {STEPS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <label className="sr-only" htmlFor="reminder-lang">
          Sprache
        </label>
        <select
          id="reminder-lang"
          value={lang}
          onChange={(e) => setLang(e.target.value as (typeof LANGS)[number])}
          className="bg-zinc-800 text-white text-base rounded-lg px-3 py-2 min-h-11"
        >
          {LANGS.map((l) => (
            <option key={l} value={l}>
              {l}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => void post(false)}
          className="bg-zinc-700 text-white text-sm font-semibold rounded-lg px-4 min-h-11"
        >
          Vorschau
        </button>
        <button
          type="button"
          onClick={() => void post(true)}
          className="bg-orange-500 text-white text-sm font-semibold rounded-lg px-4 min-h-11"
        >
          Test an mich senden
        </button>
      </div>

      {status && <p className="text-xs text-zinc-300 mt-2">{status}</p>}

      {previewHtml && (
        <iframe
          title="E-Mail-Vorschau"
          sandbox=""
          srcDoc={previewHtml}
          className="mt-3 w-full h-[560px] rounded-xl bg-white"
        />
      )}
    </section>
  );
}
