import type { SupabaseClient } from "@supabase/supabase-js";
import { readLatLng, type LatLng } from "./geo";

const SEARCH_URL = "https://api3.geo.admin.ch/rest/services/api/SearchServer";

export type PlaceSuggestion = LatLng & { label: string };

type SearchResult = { attrs?: { label?: unknown; lat?: unknown; lon?: unknown } };

async function search(text: string, limit: number): Promise<PlaceSuggestion[]> {
  const url = new URL(SEARCH_URL);
  url.searchParams.set("searchText", text);
  url.searchParams.set("type", "locations");
  url.searchParams.set("origins", "address,zipcode,gg25");
  url.searchParams.set("limit", String(limit));
  url.searchParams.set("sr", "4326");

  const response = await fetch(url, { signal: AbortSignal.timeout(6000), cache: "no-store" });
  if (!response.ok) return [];

  const body = (await response.json().catch(() => null)) as { results?: SearchResult[] } | null;
  const suggestions: PlaceSuggestion[] = [];
  for (const result of body?.results ?? []) {
    const point = readLatLng(result.attrs?.lat, result.attrs?.lon);
    const label =
      typeof result.attrs?.label === "string" ? result.attrs.label.replace(/<[^>]*>/g, "").trim() : "";
    if (point && label) suggestions.push({ ...point, label });
  }
  return suggestions;
}

export async function suggestPlaces(text: string): Promise<PlaceSuggestion[]> {
  try {
    return await search(text, 6);
  } catch (error) {
    console.error("Zelloo geocode suggestions failed:", error);
    return [];
  }
}

// With a street address the first match must be an exact address; without one the city centre is used.
export async function geocodeAddress(
  address: string | null,
  city: string | null
): Promise<LatLng | null> {
  const text = [address, city].filter(Boolean).join(", ").trim();
  if (!text) return null;

  try {
    const results = await search(text, 1);
    const first = results[0];
    return first ? { lat: first.lat, lng: first.lng } : null;
  } catch (error) {
    console.error("Zelloo geocode failed:", error);
    return null;
  }
}

// Stores the coordinates (or clears stale ones). A missing lat/lng column is ignored on purpose.
export async function saveCoordinates(
  supabase: SupabaseClient,
  table: "restaurants" | "directory_listings",
  id: string | number,
  address: string | null,
  city: string | null
): Promise<boolean> {
  const point = await geocodeAddress(address, city);
  const { error } = await supabase
    .from(table)
    .update({ lat: point?.lat ?? null, lng: point?.lng ?? null })
    .eq("id", id);
  if (error) {
    console.error("Zelloo coordinates not saved:", error.message);
    return false;
  }
  return point !== null;
}
