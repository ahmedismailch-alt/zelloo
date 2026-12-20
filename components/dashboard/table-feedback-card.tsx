"use client";

import useSWR from "swr";
import { supabase } from "@/lib/supabase";
import { formatAverage, summarize } from "@/lib/ratings";

type TableFeedback = {
  id: string;
  table: string;
  rating: number;
  comment: string | null;
  createdAt: string;
};

const dateFormat = new Intl.DateTimeFormat("de-CH", {
  day: "2-digit",
  month: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Europe/Zurich",
});

async function fetchFeedback(): Promise<TableFeedback[]> {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session?.access_token) return [];

  const response = await fetch("/api/table-feedback", {
    headers: { Authorization: `Bearer ${session.access_token}` },
    cache: "no-store",
  });
  if (!response.ok) throw new Error("Table feedback unavailable");

  const result = (await response.json()) as { feedback?: TableFeedback[] };
  return result.feedback ?? [];
}

export function TableFeedbackCard({ restaurantId }: { restaurantId: number | string }) {
  const { data } = useSWR(["table-feedback", restaurantId], fetchFeedback);

  if (!data) return null;

  const summary = summarize(data.map((item) => item.rating));
  const comments = data.filter((item) => item.comment?.trim()).slice(0, 10);

  return (
    <section className="bg-white border rounded-2xl p-5 mt-4 print:hidden">
      <h2 className="text-lg font-black">Zufriedenheit am Tisch</h2>

      {!summary ? (
        <p className="text-sm text-gray-500 mt-2 leading-relaxed text-pretty">
          Noch kein Feedback. Gäste bewerten direkt am Tisch über den QR-Code.
        </p>
      ) : (
        <>
          <p className="text-sm text-gray-500 mt-2">
            Ø {formatAverage(summary.average)} von 5 · {summary.count} Rückmeldungen
          </p>

          {comments.length > 0 && (
            <ul className="mt-3 flex flex-col">
              {comments.map((item) => (
                <li key={item.id} className="py-3 border-b last:border-b-0">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-bold">
                      Tisch {item.table} · {item.rating}/5
                    </p>
                    <time dateTime={item.createdAt} className="text-xs text-gray-500">
                      {dateFormat.format(new Date(item.createdAt))}
                    </time>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed break-words">{item.comment}</p>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </section>
  );
}
