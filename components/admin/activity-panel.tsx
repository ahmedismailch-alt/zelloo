"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

type Question = {
  id: number | string;
  restaurantName: string;
  question: string;
  known: boolean | null;
  createdAt: string;
};

type Demo = { id: number | string; detail: string; createdAt: string };

type Activity = {
  stats: {
    demoToday: number;
    demoWeek: number;
    questionsWeek: number;
    unansweredWeek: number;
  };
  questions: Question[];
  demos: Demo[];
};

const SETUP_SQL = `create table if not exists activity_events (
  id bigint generated always as identity primary key,
  type text not null,
  detail text,
  restaurant_id bigint references restaurants(id) on delete set null,
  known boolean,
  created_at timestamptz not null default now()
);
alter table activity_events enable row level security;
create index if not exists activity_events_type_created_idx
  on activity_events (type, created_at desc);`;

const DEMO_LABEL: Record<string, string> = {
  restaurant: "Restaurant-Demo",
  cafe: "Café-Demo",
  chooser: "Demo-Auswahl",
};

function formatDateTime(value: string) {
  return new Intl.DateTimeFormat("de-CH", {
    timeZone: "Europe/Zurich",
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

export function ActivityPanel() {
  const [activity, setActivity] = useState<Activity | null>(null);
  const [setupRequired, setSetupRequired] = useState(false);
  const [error, setError] = useState("");
  const [onlyUnanswered, setOnlyUnanswered] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const { data } = await supabase.auth.getSession();
        const token = data.session?.access_token;
        const response = await fetch("/api/admin/activity", {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });
        const body = await response.json();
        if (cancelled) return;
        if (!response.ok) throw new Error(body?.error || "Fehler");
        if (body.setupRequired) setSetupRequired(true);
        else setActivity(body);
      } catch (err) {
        console.error(err);
        if (!cancelled) setError("Aktivität konnte nicht geladen werden.");
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  const questions = (activity?.questions ?? []).filter(
    (q) => !onlyUnanswered || q.known === false
  );

  return (
    <section
      aria-labelledby="activity-heading"
      className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden mb-6"
    >
      <div className="p-4 border-b border-zinc-800">
        <h2 id="activity-heading" className="font-bold">
          Aktivität
        </h2>
        <p className="text-xs text-gray-400 mt-1">
          Demo-Besuche und Fragen an den Hilfe-Assistenten.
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

      {activity && (
        <div className="flex flex-col">
          <div className="grid grid-cols-2 gap-3 p-4">
            <Stat label="Demo heute" value={activity.stats.demoToday} />
            <Stat label="Demo 7 Tage" value={activity.stats.demoWeek} />
            <Stat label="Fragen 7 Tage" value={activity.stats.questionsWeek} />
            <Stat
              label="Unbeantwortet 7 Tage"
              value={activity.stats.unansweredWeek}
              highlight={activity.stats.unansweredWeek > 0}
            />
          </div>

          <div className="px-4 pb-2 flex items-center justify-between gap-2">
            <h3 className="font-semibold text-sm">Fragen an Zelloo</h3>
            <button
              type="button"
              onClick={() => setOnlyUnanswered((value) => !value)}
              aria-pressed={onlyUnanswered}
              className={`min-h-11 rounded-full px-3 text-xs font-semibold border ${
                onlyUnanswered
                  ? "bg-orange-500 text-black border-orange-500"
                  : "border-zinc-700 text-gray-300"
              }`}
            >
              Nur unbeantwortete
            </button>
          </div>

          {questions.length === 0 ? (
            <p className="px-4 pb-4 text-sm text-gray-400">
              Noch keine Fragen.
            </p>
          ) : (
            <ul className="divide-y divide-zinc-800 border-t border-zinc-800">
              {questions.map((q) => (
                <li key={q.id} className="p-4 flex flex-col gap-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold text-sm min-w-0 break-words">
                      {q.restaurantName}
                    </p>
                    <p className="text-xs text-gray-500 shrink-0">
                      {formatDateTime(q.createdAt)}
                    </p>
                  </div>
                  <p className="text-sm text-gray-300 whitespace-pre-wrap break-words">
                    {q.question}
                  </p>
                  {q.known === false && (
                    <p className="text-xs font-semibold text-orange-500">
                      Assistent wusste es nicht
                    </p>
                  )}
                </li>
              ))}
            </ul>
          )}

          <div className="px-4 py-3 border-t border-zinc-800">
            <h3 className="font-semibold text-sm">Letzte Demo-Besuche</h3>
          </div>
          {activity.demos.length === 0 ? (
            <p className="px-4 pb-4 text-sm text-gray-400">
              Noch keine Demo-Besuche.
            </p>
          ) : (
            <ul className="divide-y divide-zinc-800 border-t border-zinc-800">
              {activity.demos.map((demo) => (
                <li
                  key={demo.id}
                  className="px-4 py-3 flex items-center justify-between gap-2 text-sm"
                >
                  <span className="text-gray-300">
                    {DEMO_LABEL[demo.detail] ?? demo.detail}
                  </span>
                  <span className="text-xs text-gray-500">
                    {formatDateTime(demo.createdAt)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  );
}

function Stat({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: number;
  highlight?: boolean;
}) {
  return (
    <div className="bg-black border border-zinc-800 rounded-xl p-3">
      <p className="text-gray-400 text-xs">{label}</p>
      <p
        className={`text-2xl font-black mt-1 ${
          highlight ? "text-orange-500" : "text-white"
        }`}
      >
        {value}
      </p>
    </div>
  );
}
