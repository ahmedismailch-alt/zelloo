"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import { formatAverage, summarize } from "../../lib/ratings";

type RatedOrder = {
  rating: number;
  created_at: string;
  rating_comment: string | null;
};

const MAX_RATED_ORDERS = 500;
const MAX_COMMENTS = 10;

const dateFormat = new Intl.DateTimeFormat("de-CH", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  timeZone: "Europe/Zurich",
});

function Stars({ value }: { value: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${value} von 5 Sternen`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          viewBox="0 0 24 24"
          className={`size-4 ${star <= value ? "fill-orange-500" : "fill-gray-200"}`}
          aria-hidden="true"
        >
          <path d="M12 2.5l2.9 6.17 6.6.68-4.95 4.6 1.3 6.55L12 17.3l-5.85 3.2 1.3-6.55-4.95-4.6 6.6-.68L12 2.5z" />
        </svg>
      ))}
    </span>
  );
}

export function RatingsCard({ restaurantId }: { restaurantId: number | string }) {
  const [orders, setOrders] = useState<RatedOrder[] | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const withComment = await supabase
        .from("orders")
        .select("rating, created_at, rating_comment")
        .eq("restaurant_id", restaurantId)
        .not("rating", "is", null)
        .neq("status", "cancelled")
        .order("created_at", { ascending: false })
        .limit(MAX_RATED_ORDERS);

      if (!withComment.error) {
        if (!cancelled) setOrders((withComment.data || []) as RatedOrder[]);
        return;
      }

      // The comment column is optional until the migration has been run.
      const starsOnly = await supabase
        .from("orders")
        .select("rating, created_at")
        .eq("restaurant_id", restaurantId)
        .not("rating", "is", null)
        .neq("status", "cancelled")
        .order("created_at", { ascending: false })
        .limit(MAX_RATED_ORDERS);

      if (cancelled) return;
      if (starsOnly.error) {
        console.error(starsOnly.error);
        setOrders([]);
        return;
      }
      setOrders(
        ((starsOnly.data || []) as { rating: number; created_at: string }[]).map((row) => ({
          ...row,
          rating_comment: null,
        }))
      );
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, [restaurantId]);

  if (orders === null) return null;

  const summary = summarize(orders.map((order) => order.rating));
  const comments = orders
    .filter((order) => order.rating_comment?.trim())
    .slice(0, MAX_COMMENTS);

  return (
    <section className="bg-white border rounded-2xl p-5 mt-4 print:hidden">
      <h2 className="text-lg font-black">Bewertungen</h2>

      {!summary ? (
        <p className="text-sm text-gray-500 mt-2 leading-relaxed text-pretty">
          Noch keine Bewertungen. Kunden bewerten ihre Bestellung nach dem Abholen.
        </p>
      ) : (
        <>
          <div className="flex items-end gap-3 mt-2">
            <p className="text-4xl font-black">{formatAverage(summary.average)}</p>
            <div className="flex flex-col gap-1 pb-1">
              <Stars value={Math.round(summary.average)} />
              <p className="text-xs text-gray-500">{summary.count} Bewertungen</p>
            </div>
          </div>

          <ul className="mt-4 flex flex-col gap-2">
            {[5, 4, 3, 2, 1].map((star) => {
              const count = orders.filter((order) => order.rating === star).length;
              const share = Math.round((count / summary.count) * 100);
              return (
                <li key={star} className="flex items-center gap-3 text-sm">
                  <span className="w-12 shrink-0 font-semibold">{star} Sterne</span>
                  <span className="flex-1 h-2.5 rounded-full bg-gray-100 overflow-hidden">
                    <span
                      className="block h-full rounded-full bg-orange-500"
                      style={{ width: `${share}%` }}
                    />
                  </span>
                  <span className="w-8 shrink-0 text-right text-gray-500">{count}</span>
                </li>
              );
            })}
          </ul>

          {comments.length > 0 && (
            <div className="mt-5">
              <h3 className="text-sm font-black">Kommentare (nur für Sie sichtbar)</h3>
              <ul className="mt-2 flex flex-col">
                {comments.map((order, index) => (
                  <li key={`${order.created_at}-${index}`} className="py-3 border-b last:border-b-0">
                    <div className="flex items-center justify-between gap-3">
                      <Stars value={order.rating} />
                      <time dateTime={order.created_at} className="text-xs text-gray-500">
                        {dateFormat.format(new Date(order.created_at))}
                      </time>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed break-words">{order.rating_comment}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </>
      )}
    </section>
  );
}
