"use client";

import useSWR from "swr";

async function fetchSlug(url: string): Promise<string | null> {
  const response = await fetch(url);
  if (!response.ok) return null;
  const data: unknown = await response.json();
  const slug = (data as { slug?: unknown } | null)?.slug;
  return typeof slug === "string" && slug ? slug : null;
}

// Returns the readable path segment for the restaurant link (the name-based
// slug). Falls back to the numeric id until the slug is loaded or when the
// slug column does not exist yet, so the old links keep working.
export function useRestaurantLinkKey(restaurantId: number | string): string {
  const { data } = useSWR(
    `/api/restaurant-slug?id=${encodeURIComponent(String(restaurantId))}`,
    fetchSlug,
    { revalidateOnFocus: false }
  );
  return data ?? String(restaurantId);
}
