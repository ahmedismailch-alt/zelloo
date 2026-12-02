import { getSupabaseAdmin } from "./supabase-server";

// A single rating must not define a new restaurant's public reputation.
export const MIN_PUBLIC_RATINGS = 5;

const PAGE_SIZE = 1000;
const MAX_PAGES = 20;

export type RatingSummary = {
  average: number;
  count: number;
};

type RatingRow = { restaurant_id: number | string; rating: number | null };

function validRating(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= 1 && value <= 5;
}

export function summarize(ratings: number[]): RatingSummary | null {
  if (ratings.length === 0) return null;
  const sum = ratings.reduce((total, value) => total + value, 0);
  return { average: Math.round((sum / ratings.length) * 10) / 10, count: ratings.length };
}

// The public average is only shown once enough ratings exist.
export function publicAverage(summary: RatingSummary | null | undefined): number | null {
  if (!summary || summary.count < MIN_PUBLIC_RATINGS) return null;
  return summary.average;
}

export function formatAverage(average: number) {
  return average.toFixed(1);
}

// Cancelled orders never count. Any failure (for example a missing column) just means no ratings.
export async function loadRatingSummaries(): Promise<Map<string, RatingSummary>> {
  const grouped = new Map<string, number[]>();

  try {
    for (let page = 0; page < MAX_PAGES; page += 1) {
      const from = page * PAGE_SIZE;
      const { data, error } = await getSupabaseAdmin()
        .from("orders")
        .select("restaurant_id, rating")
        .not("rating", "is", null)
        .neq("status", "cancelled")
        .order("id", { ascending: true })
        .range(from, from + PAGE_SIZE - 1);
      if (error || !data) break;

      for (const row of data as RatingRow[]) {
        if (!validRating(row.rating)) continue;
        const key = String(row.restaurant_id);
        const list = grouped.get(key);
        if (list) list.push(row.rating);
        else grouped.set(key, [row.rating]);
      }

      if (data.length < PAGE_SIZE) break;
    }
  } catch (error) {
    console.error("Zelloo ratings unavailable:", error);
  }

  const summaries = new Map<string, RatingSummary>();
  for (const [key, list] of grouped) {
    const summary = summarize(list);
    if (summary) summaries.set(key, summary);
  }
  return summaries;
}

export async function loadRatingSummary(restaurantId: string): Promise<RatingSummary | null> {
  try {
    const ratings: number[] = [];
    for (let page = 0; page < MAX_PAGES; page += 1) {
      const from = page * PAGE_SIZE;
      const { data, error } = await getSupabaseAdmin()
        .from("orders")
        .select("rating")
        .eq("restaurant_id", restaurantId)
        .not("rating", "is", null)
        .neq("status", "cancelled")
        .order("id", { ascending: true })
        .range(from, from + PAGE_SIZE - 1);
      if (error || !data) break;

      for (const row of data as { rating: number | null }[]) {
        if (validRating(row.rating)) ratings.push(row.rating);
      }

      if (data.length < PAGE_SIZE) break;
    }
    return summarize(ratings);
  } catch (error) {
    console.error("Zelloo rating summary unavailable:", error);
    return null;
  }
}
