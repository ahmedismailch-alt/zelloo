"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

type SourceRow = {
  source: string;
  visits: number;
  startVisits: number;
  demoClicks: number;
  signupStarts: number;
  signups: number;
  trialStarted: number;
  menuCreated: number;
  qrOpened: number;
  paying: number;
};

type Funnel = {
  visits: number;
  demoClicks: number;
  signupStarts: number;
  signups: number;
  trialStarted: number;
  menuCreated: number;
  qrOpened: number;
  paying: number;
};

type Traffic = {
  stats: {
    visitsToday: number;
    visitsWeek: number;
    visitsMonth: number;
    startVisitsToday: number;
    startVisitsWeek: number;
    startVisitsMonth: number;
    signupsToday: number;
    signupsWeek: number;
    signupsMonth: number;
    payingMonth: number;
  };
  funnel: Funnel;
  funnelSetupRequired: boolean;
  qrUnavailable: boolean;
  sources: SourceRow[];
};

const FUNNEL_SQL = `create table if not exists funnel_events (
  id bigint generated always as identity primary key,
  event text not null check (event in ('demo_click', 'signup_start')),
  source text,
  campaign text,
  created_at timestamptz not null default now()
);
alter table funnel_events enable row level security;
create index if not exists funnel_events_event_created_idx
  on funnel_events (event, created_at desc);`;

const SETUP_SQL = `create table if not exists page_views (
  id bigint generated always as identity primary key,
  path text not null,
  source text,
  campaign text,
  created_at timestamptz not null default now()
);
alter table page_views enable row level security;
create index if not exists page_views_created_idx
  on page_views (created_at desc);`;

function rate(part: number, total: number) {
  if (total <= 0) return "–";
  return `${((part / total) * 100).toFixed(part / total < 0.1 ? 1 : 0)} %`;
}

export function TrafficPanel() {
  const [traffic, setTraffic] = useState<Traffic | null>(null);
  const [setupRequired, setSetupRequired] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const { data } = await supabase.auth.getSession();
        const token = data.session?.access_token;
        const response = await fetch("/api/admin/traffic", {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });
        const body = await response.json();
        if (cancelled) return;
        if (!response.ok) throw new Error(body?.error || "Fehler");
        if (body.setupRequired) setSetupRequired(true);
        else setTraffic(body);
      } catch (err) {
        console.error(err);
        if (!cancelled) setError("Besucherdaten konnten nicht geladen werden.");
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section
      aria-labelledby="traffic-heading"
      className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden mb-6"
    >
      <div className="p-4 border-b border-zinc-800">
        <h2 id="traffic-heading" className="font-bold">
          Besucher und Werbung
        </h2>
        <p className="text-xs text-gray-400 mt-1">
          Besuche der Startseite und der Werbeseite (/start), Anmeldungen und
          zahlende Kunden pro Werbequelle (letzte 30 Tage). Ohne Cookies,
          ohne IP-Adresse. Früher erfasste Besuche zählen als Startseite.
        </p>
      </div>

      {error && (
        <p role="alert" className="p-4 text-sm text-red-400">
          {error}
        </p>
      )}

      {setupRequired && (
        <div className="p-4 flex flex-col gap-2">
          <p className="text-sm text-gray-300">
            Einmalig nötig: Diesen SQL-Code im Supabase SQL Editor ausführen.
          </p>
          <pre className="bg-black border border-zinc-800 rounded-xl p-3 text-xs text-gray-300 overflow-x-auto whitespace-pre-wrap">
            {SETUP_SQL}
          </pre>
        </div>
      )}

      {traffic && (
        <div className="flex flex-col">
          <div className="grid grid-cols-3 gap-3 p-4">
            <Stat label="Besuche heute" value={traffic.stats.visitsToday} />
            <Stat label="Besuche 7 Tage" value={traffic.stats.visitsWeek} />
            <Stat label="Besuche 30 Tage" value={traffic.stats.visitsMonth} />
            <Stat label="Werbeseite heute" value={traffic.stats.startVisitsToday} />
            <Stat label="Werbeseite 7 Tage" value={traffic.stats.startVisitsWeek} />
            <Stat label="Werbeseite 30 Tage" value={traffic.stats.startVisitsMonth} />
            <Stat label="Anmeldungen heute" value={traffic.stats.signupsToday} />
            <Stat label="Anmeldungen 7 Tage" value={traffic.stats.signupsWeek} />
            <Stat label="Anmeldungen 30 Tage" value={traffic.stats.signupsMonth} />
          </div>

          <div className="px-4 pb-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-400">
            <span>
              Besuch zu Anmeldung:{" "}
              <strong className="text-white">
                {rate(traffic.stats.signupsMonth, traffic.stats.visitsMonth)}
              </strong>
            </span>
            <span>
              Anmeldung zu Zahlung:{" "}
              <strong className="text-white">
                {rate(traffic.stats.payingMonth, traffic.stats.signupsMonth)}
              </strong>
            </span>
          </div>

          <FunnelSteps traffic={traffic} />

          <div className="px-4 py-3 border-t border-zinc-800">
            <h3 className="font-semibold text-sm">Nach Quelle</h3>
          </div>

          {traffic.sources.length === 0 ? (
            <p className="px-4 pb-4 text-sm text-gray-400">
              Noch keine Besuche erfasst.
            </p>
          ) : (
            <ul className="divide-y divide-zinc-800 border-t border-zinc-800">
              {traffic.sources.map((s) => (
                <li key={s.source} className="p-4 flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold text-sm min-w-0 break-words">
                      {s.source === "direct" ? "Direkt / unbekannt" : s.source}
                    </p>
                    <p className="text-xs text-gray-400 shrink-0">
                      {rate(s.signups, s.visits)} Anmeldequote
                    </p>
                  </div>
                  <dl className="grid grid-cols-2 gap-2 text-center sm:grid-cols-4">
                    <Cell label="Besuche" value={s.visits} />
                    <Cell label="davon /start" value={s.startVisits} />
                    <Cell label="Demo geklickt" value={s.demoClicks} />
                    <Cell label="Anmeldung gestartet" value={s.signupStarts} />
                    <Cell label="Anmeldungen" value={s.signups} />
                    <Cell label="Menü erstellt" value={s.menuCreated} />
                    <Cell label="QR-Seite geöffnet" value={s.qrOpened} />
                    <Cell label="Zahlend" value={s.paying} highlight={s.paying > 0} />
                  </dl>
                </li>
              ))}
            </ul>
          )}

          <div className="p-4 border-t border-zinc-800 flex flex-col gap-1">
            <p className="text-xs font-semibold text-gray-300">
              Links für Werbung
            </p>
            <p className="text-xs text-gray-400 break-all">
              zelloo.ch/?utm_source=instagram&amp;utm_campaign=launch
            </p>
            <p className="text-xs text-gray-400 break-all">
              zelloo.ch/?utm_source=google&amp;utm_campaign=launch
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

function FunnelSteps({ traffic }: { traffic: Traffic }) {
  const { funnel } = traffic;
  const steps: { label: string; value: number; hint?: string; missing?: boolean }[] = [
    { label: "Besuche", value: funnel.visits },
    {
      label: "Demo geklickt",
      value: funnel.demoClicks,
      hint: "Nicht Teil der Reihenfolge, ein Besuch kann die Demo ansehen",
      missing: traffic.funnelSetupRequired,
    },
    {
      label: "Anmeldung gestartet",
      value: funnel.signupStarts,
      missing: traffic.funnelSetupRequired,
    },
    { label: "Anmeldung abgeschlossen", value: funnel.signups },
    {
      label: "Testphase gestartet",
      value: funnel.trialStarted,
      hint: "E-Mail bestätigt und Dashboard geöffnet",
    },
    { label: "Menü erstellt", value: funnel.menuCreated },
    {
      label: "QR-Seite geöffnet",
      value: funnel.qrOpened,
      hint: "Erste Öffnung der QR-Seite, nicht gedruckt",
      missing: traffic.qrUnavailable,
    },
    { label: "Bezahltes Abo", value: funnel.paying },
  ];

  return (
    <div className="border-t border-zinc-800">
      <div className="px-4 py-3">
        <h3 className="font-semibold text-sm">Weg vom Besuch zum Abo</h3>
        <p className="text-xs text-gray-400 mt-1">
          Alle Schritte nach der Anmeldung zählen nur Personen, die sich in den
          letzten 30 Tagen angemeldet haben. Anteil = Schritt im Vergleich zum
          vorherigen.
        </p>
      </div>

      <ol className="divide-y divide-zinc-800 border-t border-zinc-800">
        {steps.map((step, index) => {
          const previous = index > 0 ? steps[index - 1] : null;
          return (
            <li
              key={step.label}
              className="px-4 py-3 flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <p className="text-sm font-semibold break-words">{step.label}</p>
                {step.missing ? (
                  <p className="text-xs text-orange-400">SQL nötig, siehe unten</p>
                ) : step.hint ? (
                  <p className="text-xs text-gray-500">{step.hint}</p>
                ) : null}
              </div>
              <div className="text-right shrink-0">
                <p className="text-lg font-black text-white">
                  {step.missing ? "–" : step.value}
                </p>
                {previous && !step.missing && !previous.missing && index !== 1 && (
                  <p className="text-xs text-gray-400">
                    {rate(step.value, previous.value)}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      {traffic.funnelSetupRequired && (
        <div className="p-4 flex flex-col gap-2 border-t border-zinc-800">
          <p className="text-sm text-gray-300">
            Für Demo-Klicks und Anmeldestarts einmalig im Supabase SQL Editor
            ausführen:
          </p>
          <pre className="bg-black border border-zinc-800 rounded-xl p-3 text-xs text-gray-300 overflow-x-auto whitespace-pre-wrap">
            {FUNNEL_SQL}
          </pre>
        </div>
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="bg-black border border-zinc-800 rounded-xl p-3">
      <p className="text-gray-400 text-xs leading-tight">{label}</p>
      <p className="text-2xl font-black mt-1 text-white">{value}</p>
    </div>
  );
}

function Cell({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: number;
  highlight?: boolean;
}) {
  return (
    <div className="bg-black border border-zinc-800 rounded-xl py-2">
      <dt className="text-gray-400 text-xs">{label}</dt>
      <dd
        className={`text-lg font-black ${
          highlight ? "text-orange-500" : "text-white"
        }`}
      >
        {value}
      </dd>
    </div>
  );
}
